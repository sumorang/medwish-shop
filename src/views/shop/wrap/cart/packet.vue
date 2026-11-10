<template>
  <div class="cartpacket-box" v-loading="loading">
    <div class="cart-del-btn">
      <span @click="fnAddPocket()" style="margin-right: 15px;">New pocket</span>
    </div>
    <div class="packet-el" v-for="(item, index) in cartAllObj?.cartAllList || []" :key="item.pocketId">
      Cart{{ parseFloat(index + '') + 1 }}-({{ item?.checkboxListPocket?.length || 0 }})
      <div class="pocket-del-btn">
        <span
          @click.stop="() => { if(!item.isActive) fnPocketDefault(item) }"
          style="position: relative;height: 24px;display: inline-flex;vertical-align: top;align-items: center;"
        >
          <div style="position: absolute;z-index: 3;top: 0;left: 0;width: 100%;height: 100%;cursor: pointer;"></div>
          <el-switch v-model="item.isActive" disabled size="small" style="--el-switch-on-color: #008016; --el-switch-off-color: #dcdfe6" />
        </span>
        <span @click.stop="fnPocketDel(item)" style="height: 24px;display: inline-flex;vertical-align: top;align-items: center;">
          <el-icon><Delete /></el-icon>
        </span>
      </div>
    </div>
    <div style="margin-top: 15px;display: flex;justify-content: center;align-items: center;">
      <el-button class="btn-el" @click.stop="fnConfirm" style="min-width: 50%;" color="#008016" size="large">Confirm</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast, Dialog } from "vant";
import { useI18n } from 'vue-i18n';
import { getShoppingCartList, listpocketDefault, listpocketDel, listpocketAdd, listpocketRebuy } from '@/api/shop/common';
import useUserStore from '@/store/modules/user';
import useDialogStore from '@/store/modules/dialog';
const userStore = useUserStore();
const dialogStore = useDialogStore();
const { t } = useI18n();
const route = useRoute();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

const loading = ref(false);
const cartAllObj = reactive({
  cartAllList: [] as any[],
  cartAllIdList: [] as any[],
});
const fnGetShoppingCartList = () => {
  // loading局部
  loading.value = true;
  getShoppingCartList().then(async res => {
    loading.value = false;
    // 处理数据
    let cartAllArr = [] as any;
    res?.data?.pocketsWithItems?.forEach((itemI: any) => {
      let itemIArr = [] as any;
      (itemI?.items || [])?.forEach((itemJ: any) => {
        itemIArr = [ ...itemIArr, ...itemJ?.shopCartItem || [] ]
      });
      cartAllArr.push({
        shopCartItem: itemIArr || [],
        ...itemI?.pocket || {},
      })
    });
    //
    if(cartAllArr && Array.isArray(cartAllArr)) {
      cartAllArr?.forEach(item => {
        if(item?.shopCartItem && Array.isArray(item?.shopCartItem)) {
          item?.shopCartItem.forEach(itemTwo => {
            if(itemTwo?.productSelectionIds && itemTwo?.productSelectionKeyVOList && Array.isArray(itemTwo?.productSelectionKeyVOList)) {
              itemTwo?.productSelectionKeyVOList.forEach(itemThree => {
                let selectionValue = '' as any;
                if(itemThree?.productSelectionVoList && Array.isArray(itemThree?.productSelectionVoList)) {
                  itemThree?.productSelectionVoList.forEach(itemFour => {
                    if(itemFour?.id && itemTwo?.productSelectionIds.indexOf(itemFour?.id) !== -1) {
                      selectionValue = { ...itemFour };
                    }
                  })
                }
                // 选配
                itemThree.selectionValue = selectionValue || undefined;
                itemThree.selectionValueStr = (selectionValue?.selectionValue || '') + '' + (selectionValue?.selectionPrice ? `(${ instance?.appContext.config.globalProperties.fnComCurrency(selectionValue?.selectionPrice).divide(100).format() })` : '');
              });
            }
          });
        }
      });
    }
    cartAllArr = cartAllArr || [];
    // 选中初始值赋值
    if(cartAllArr && cartAllArr.length > 0) {
      let arrAll = [] as any, checkAll = [] as any;
      for(var i = 0; i < cartAllArr?.length; i++) {
        let item = cartAllArr[i] || {} as any;
        if(item && item.shopCartItem && item.shopCartItem.length > 0) {
          let arrAllPocket = [] as any, checkAllPocket = [] as any;
          let shopCartItemArr = item?.shopCartItem || [] as any;
          for(var j = 0; j < shopCartItemArr?.length; j++) {
            let itemTwo = shopCartItemArr[j] || {} as any;
            if(itemTwo.id) {
              arrAllPocket.push(itemTwo.id);
              arrAll.push(itemTwo.id);
            }
            if(itemTwo.isChecked === 'Y' && itemTwo.id) {
              checkAllPocket.push(itemTwo.id);
              checkAll.push(itemTwo.id);
            }
          }
          item.cartAllIdListPocket = arrAllPocket;
          item.checkboxListPocket = checkAllPocket;
          item.checkboxListOldPocket = JSON.parse(JSON.stringify(checkAllPocket));
          item.checkedAllPocket = false;
          item.checkedFlagPocket = false;
          await handlePocketCheckChange(item?.checkboxListPocket, item, true);
        }
      }
      cartAllObj.cartAllIdList = arrAll;
      cartAllObj.cartAllList = [ ...cartAllArr || [] ];
    }
  }).catch(() => {
    loading.value = false;
  })
}
fnGetShoppingCartList();
const handlePocketCheckChange = (val: any, item: any, start: any = false) => {
  let oldVal = JSON.parse(JSON.stringify(item.checkboxListOldPocket || [])) || [];
  // debugger;
  let idVal, isChecked;
  if(val.length > oldVal.length) { // 选中
    idVal = [...val].filter(x => [...oldVal].every(y => y != x));
    isChecked = 'Y';
  } else { // 选出
    idVal = [...oldVal].filter(x => [...val].every(y => y != x));
    isChecked = 'N';
  }
  if(start) { // 兜底
    idVal = [ ...val ];
    isChecked = 'Y';
  }
  item.checkboxListOldPocket = val; // 更新oldVal
  // 推断局部全选
  if(val.length === item?.cartAllIdListPocket?.length) {
    item.checkedAllPocket = true;
  } else if(val.length === 0) {
    item.checkedFlagPocket = false;
    item.checkedAllPocket = false;
  } else {
    item.checkedFlagPocket = true;
    item.checkedAllPocket = false;
  }
}
// 设置默认口袋
const fnPocketDefault = async (item: any) => {
  if(item?.pocketId) {
    await Dialog.confirm({
      className: 'com-logout-dialog z-index-9999',
      title: 'Shopping Cart',
      message: 'Set as Active Pocket ',
      confirmButtonText: proxy?.$commonTitObj?.common?.confirmText || '',
      cancelButtonText: proxy?.$commonTitObj?.common?.cancelText || '',
    }).then(async () => {
      await listpocketDefault({ pocketId: item?.pocketId });
      proxy?.$modal.msgSuccess(proxy?.$commonTitObj?.common?.successOperationText || '');
      fnGetShoppingCartList();
    });
  } else {
    proxy?.$modal.msgWarning('The data is incorrect. Please contact us.');
  }
}
// 口袋删除
const fnPocketDel = async (item: any) => {
  if(item?.pocketId) {
    await Dialog.confirm({
      className: 'com-logout-dialog z-index-9999',
      title: 'Shopping Cart',
      message: 'Are you sure you want to delete?',
      confirmButtonText: proxy?.$commonTitObj?.common?.confirmText || '',
      cancelButtonText: proxy?.$commonTitObj?.common?.cancelText || '',
    }).then(async () => {
      await listpocketDel(item?.pocketId);
      proxy?.$modal.msgSuccess(proxy?.$commonTitObj?.common?.successOperationText || '');
      fnGetShoppingCartList();
      userStore.fnCartCount(); // 记录购物车数量
    });
  } else {
    proxy?.$modal.msgWarning('The data is incorrect. Please contact us.');
  }
}
// 口袋新增
const fnAddPocket = () => {
  Toast.loading({
    className: 'hierarchy',
    duration: 0,
    forbidClick: true,
  });
  listpocketAdd().then(res => {
    Toast.clear();
    proxy?.$modal.msgSuccess(proxy?.$commonTitObj?.common?.successOperationText || '');
    fnGetShoppingCartList();
  }).catch(() => {
    Toast.clear();
  })
}
// 确认
const fnConfirm = () => {
  if(!dialogStore?.dialogPares?.id) return;
  Toast.loading({
    className: 'hierarchy',
    duration: 0,
    forbidClick: true,
  });
  listpocketRebuy({ orderId: dialogStore?.dialogPares?.id }).then(res => {
    Toast.clear();
    proxy?.$modal.msgSuccess(proxy?.$commonTitObj?.common?.successOperationText || '');
    dialogStore?.closeDialog();
    router?.push({ path: '/cart' });
  }).catch(() => {
    Toast.clear();
  })
}
</script>

<style lang="scss" scoped>
.packet-el {
  box-sizing: border-box;
  padding: 15px 15px;
  background-color: #ebeef5;
  display: flex;
  justify-content: space-between;
}
.cart-del-btn {
  cursor: pointer;
  font-size: 12px;
  line-height: 20px;
  color: var(--theme-green);
}
.com-dialog-pull {
  .cartpacket-box {
    padding: 10px 15px 0;
  }
  .btn-el {
    width: 100%;
  }
}
</style>
