<template>
  <div class="cart cart-wrap">
    <NavBarView :title="$t('cart.titleNavStr')" :searchFlag="true"></NavBarView>
    <div class="article">
      <div class="common-title">
        {{ $t('cart.titeleStr') }}
        <div style="float: right;font-size: 0.3rem;font-weight: normal;color: #008016;cursor: pointer;">
          <span @click="fnAddPocket()" style="margin-right: 15px;">New pocket</span>
          <span @click="router.push('/share')" style="margin-right: 15px;">Share</span>
        </div>
      </div>
      <div class="shopping" v-if="cartAllObj?.cartAllList && cartAllObj?.cartAllList.length > 0">
        <el-collapse v-model="pocketCollapse" class="pocket-collapse">
          <el-collapse-item
            :class="item?.isActive ? 'pocket-item-active' : ''"
            :name="item?.pocketId"
            v-for="(item, index) in cartAllObj?.cartAllList || []"
            :key="item.pocketId"
          >
            <template #title>
              <div style="width: 100%;display: flex;justify-content: space-between;align-items: center;box-sizing: border-box;padding-right: 10px;">
                <!-- 口袋标题 -->
                <div class="pocket-title-box" style="display: flex;">
                  <van-checkbox
                    style="margin-right: 8px;"
                    v-model="item.checkedAllPocket"
                    @click="item.checkedFlagPocket = false"
                    @change="(val) => handleGlobalCheck(val, item)"
                  />
                  Cart{{ parseFloat(index + '') + 1 }}
                </div>
                <div class="pocket-del-btn">
                  <span
                    @click.stop="() => { if(!item.isActive) fnPocketDefault(item) }"
                    style="height: 24px;display: inline-flex;vertical-align: top;align-items: center;"
                  >
                    <el-switch v-model="item.isActive" disabled size="small" style="--el-switch-on-color: #008016; --el-switch-off-color: #dcdfe6" />
                    <!-- <i v-if="item?.isActive" class="icon-shop icon-shop-qizi1"></i>
                    <i v-else class="icon-shop icon-shop-qizi"></i> -->
                  </span>
                  <span @click.stop="fnPocketDel(item)" style="height: 24px;display: inline-flex;vertical-align: top;align-items: center;">
                    <el-icon><Delete /></el-icon>
                  </span>
                </div>
              </div>
            </template>
            <!-- 口袋内容 -->
            <div style="padding-top: 12px;">
              <van-checkbox-group
                v-model="item.checkboxListPocket"
                :ref="(el) => setShopCheckboxRef(el, item.pocketId)"
                @change="(val) => handlePocketCheckChange(val, item)"
              >
                <div>
                  <van-swipe-cell class="cart-contain-del-box" v-for="(itemTwo, indexTwo) in item?.shopCartItem" :key="itemTwo.id">
                    <div class="shopping-item-box">
                      <div class="shopping-item">
                        <van-checkbox :name="itemTwo.id" />
                        <div class="shopping-li" @click="fnProductDetailClick(itemTwo)">
                          <div class="img">
                            <imageCom
                              :src="itemTwo?.productMainImgUrl"
                              :resizeFlag="[ 160 ]"
                              :srcList="[]"
                              fit="contain"
                              :lazy="true"
                              :watermarkFlag="true"
                            />
                          </div>
                          <div class="info">
                            <div class="main-title">{{ itemTwo.productName }}</div>
                            <div class="text-uniline sub-title">{{ itemTwo.productModel }}</div>
                            <div class="text-uniline price notranslate">
                              {{ itemTwo.priceFee ? proxy?.fnComCurrency(itemTwo.priceFee).divide(100).format() : '0' }}
                            </div>
                            <div class="text-uniline save">
                              {{ $t("common.saveFooterStr") }}:
                              <span class="notranslate">
                                {{ itemTwo.savePriceFee ? proxy?.fnComCurrency(itemTwo.savePriceFee).divide(100).format() : '0' }}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div class="shopping-box">
                          <van-stepper
                            v-model="itemTwo.count"
                            integer
                            :min="itemTwo?.leastNum || 1"
                            :max="countMax"
                            @focus="() => fnStepClick(itemTwo)"
                            :before-change="(val) => fnStepChangeBefore(itemTwo, val)"
                          />
                        </div>
                      </div>
                      <!-- 选配 -->
                      <div
                        class="space-between-two-box space-between-box"
                        v-if="itemTwo?.productSelectionKeyVOList && itemTwo?.productSelectionKeyVOList.length > 0"
                      >
                        <div
                          class="space-between-two-item"
                          v-for="(itemThree, indexThree) in itemTwo?.productSelectionKeyVOList || []"
                          :key="indexThree"
                        >
                          <van-field
                            v-model="itemThree.selectionValueStr"
                            :formatter="(val) => val || 'Without'"
                            right-icon="arrow"
                            readonly
                            name="id"
                            :label="itemThree?.selectionKey"
                            placeholder=" "
                            :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.selectHint || '' }]"
                            @click="showSelectionObj = { ...itemTwo, indexesTwo: indexTwo, indexesThree: indexThree, columnsList: itemThree?.productSelectionVoList || [] }; showSelectionKey++; showSelectionPicker = true"
                          />
                        </div>
                      </div>
                    </div>
                    <template #right>
                      <van-button
                        square
                        :text="$t('cart.delStr')"
                        type="danger"
                        class="delete-button"
                        style="height: 100%;"
                        @click.stop="fnCartDel(itemTwo.id)"
                      />
                    </template>
                  </van-swipe-cell>
                </div>
              </van-checkbox-group>
            </div>
          </el-collapse-item>
        </el-collapse>
      </div>
      <div class="shopping-no-box" v-else>
        <img src="@/assets/images/cart_icon_empty@2x.png" />
        <p>{{ $t('common.nolistText') }}</p>
      </div>
    </div>
  </div>
  <div class="footer">
    <div class="footer-left">
      <van-checkbox v-model="checkedAll" @click="handleAllClick">{{ $t('cart.allFooterStr') }}</van-checkbox>
    </div>
    <div class="footer-right">
      <div class="price-box">
        <div class="text-uniline">
          <span>{{ $t('common.totalFooterStr') }}:</span>
          <span class="price notranslate">{{ moneyAll ? proxy?.fnComCurrency(moneyAll).divide(100).format() : '0' }}</span>
        </div>
        <div class="text-uniline save">
          {{ $t('common.saveFooterStr') }}:
          <span class="notranslate">{{ moneySaveAll ? proxy?.fnComCurrency(moneySaveAll).divide(100).format() : '0' }}</span>
        </div>
      </div>
      <div class="pay-btn" @click="fnSubmit">{{ $t('common.checkOutStr') }}</div>
    </div>
  </div>
  <van-popup v-model:show="showSelectionPicker" :key="showSelectionKey" position="bottom">
    <!-- :columns-field-names="{ text: 'selectionValue'  }" -->
    <van-picker
      :confirm-button-text="proxy?.$commonTitObj?.common?.confirmText || ''"
      :cancel-button-text="proxy?.$commonTitObj?.common?.cancelText || ''"
      :columns="[ { selectionValue: 'Without' }, ...(showSelectionObj?.columnsList || []) ]"
      @confirm="onSelectionConfirm"
      @cancel="showSelectionPicker = false"
    >
      <template #option="option">
        {{ option?.selectionValue }}
        {{ (userStore?.token && option?.selectionPrice) ? `(${ proxy?.fnComCurrency(option?.selectionPrice).divide(100).format() })` : '' }}
      </template>
    </van-picker>
  </van-popup>

  <!-- 修改购物车数量 - 弹框 -->
  <el-dialog
    :key="stepKey"
    :close-on-click-modal="false"
    :title="dialogStep.title"
    v-model="dialogStep.visible"
    width="96vw"
    class="com-dialog-box com-dialog-title"
    append-to-body
  >
    <div style="display: flex;justify-content: center;align-items: center;padding-bottom: 10px;">
      <van-stepper integer v-model="stepObj.count" :min="stepObj?.leastNum || 1" :max="countMax" />
    </div>
    <div class="pay-btn" @click="fnStepSub">Confirm</div>
  </el-dialog>
</template>

<script setup lang="ts">
import { Toast, Dialog } from "vant";
import { useI18n } from 'vue-i18n';
const { t } = useI18n();
import { getCurrentInstance } from 'vue';
import { trackCartAddClick } from '@/utils/track';
import { getShoppingCartList, changeShoppingCart, checkShoppingCart, deleteShoppingCart } from '@/api/shop/common';
import { listpocketAdd, listpocketDefault, listpocketDel } from '@/api/shop/common';
import NavBarView from "@/views/common/wrap/navBar.vue";
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
import useUserStore from '@/store/modules/user';
const userStore = useUserStore();
import { useProductDetailClick } from '@/composables/useProductDetailPageturns';
const { fnProductDetailClick } = useProductDetailClick();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
//
const shopCheckboxRefs = ref<Record<string, any>>({});
const setShopCheckboxRef = (el: any, pocketId: string) => {
  if (el) {
    shopCheckboxRefs.value[pocketId] = el;
  }
};
// 选配
const showSelectionPicker = ref(false);
const showSelectionKey = ref(0 as number);
const showSelectionObj = ref({} as any);
const onSelectionConfirm = (itemFour, indexFour) => {
  let itemTwoNew = { ...showSelectionObj.value };
  itemTwoNew.productSelectionKeyVOList[itemTwoNew.indexesThree].selectionValue = itemFour || {};
  showSelectionPicker.value = false;
  fnStepChangeBefore(itemTwoNew, itemTwoNew.count);
}
// 所有购物车list信息
const countMax = ref(9999999);
const cartAllObj = reactive({
  cartAllList: [] as any[],
  cartAllIdList: [] as any[],
});
const pocketCollapse = ref([] as any);
const fnGetShoppingCartList = () => {
  getShoppingCartList().then(async res => {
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
                itemThree.selectionValue = selectionValue;
                itemThree.selectionValueStr = (selectionValue?.selectionValue || '') + '' + (selectionValue?.selectionPrice ? `(${ instance?.appContext.config.globalProperties.fnComCurrency(selectionValue?.selectionPrice).divide(100).format() })` : '');
              });
            }
          });
        }
      });
    }
    cartAllArr = cartAllArr || [];
    // 选中初始值赋值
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
      pocketCollapse.value = cartAllObj.cartAllList.map(item => item?.pocketId || '');
    }
  })
}
fnGetShoppingCartList();
// 修改购物车信息
const fnStepChangeBefore = async (itemTwo: any, value: number) => {
  if(!itemTwo?.id) return false;
  if(!itemTwo?.productId) return false;
  if(!itemTwo.count) return false;
  if(Number(itemTwo.count) > Number(countMax.value)) return false; // 不得超过countMax最大值
  Toast.loading({
    className: 'hierarchy',
    duration: 0,
    forbidClick: true,
  });
  let returnVal = false;
  let productSelectionIds = [] as any;
  if(itemTwo?.productSelectionKeyVOList && Array.isArray(itemTwo?.productSelectionKeyVOList)) {
    itemTwo?.productSelectionKeyVOList.forEach((item: any) => {
      if(item?.selectionValue && item?.selectionValue?.id) {
        productSelectionIds.push(item?.selectionValue?.id);
      }
    });
  }
  trackCartAddClick(itemTwo?.productId, '', value, productSelectionIds.join(",") || '', itemTwo?.id); // 埋点 - 加入购物车
  await changeShoppingCart({
    productId: itemTwo?.productId,
    count: value,
    shopCartItemId: itemTwo?.id,
    productSelectionIds: productSelectionIds.join(",") || ''
  }).then(() => {
    Toast.clear();
    returnVal = true;
    // 选中状态情况要获取信息
    if(itemTwo?.id && checkboxList.value.indexOf(itemTwo?.id) !== -1) {
      fnCheckShoppingCart([itemTwo.id], "Y");
    }
    fnGetShoppingCartList();
    userStore.fnCartCount(); // 记录购物车数量
  }).catch(() => {
    Toast.clear();
  })
  return returnVal;
}
const dialogStep = reactive<any>({
  visible: false,
  title: 'Modify the quantity',
});
const stepKey = ref(0 as any);
const stepObj = ref({} as any);
const fnStepClick = async (itemTwo: any) => {
  stepObj.value = JSON.parse(JSON.stringify(itemTwo || {}));
  stepKey.value++;
  dialogStep.visible = true;
}
const fnStepSub = () => {
  fnStepChangeBefore(stepObj.value, stepObj.value?.count || 1);
  dialogStep.visible = false;
}
// 选择
const moneyAll = ref(0);
const moneySaveAll = ref(0);
const checkedAll = ref(false); // 全选
const checkboxList = ref([] as any); // 选中列表
watch(() => cartAllObj.cartAllList, (val) => {
    let resArr = [] as any;
    for (const item of cartAllObj.cartAllList || []) {
      if (item?.checkboxListPocket && Array.isArray(item.checkboxListPocket)) {
        const itemArr = JSON.parse(JSON.stringify(item.checkboxListPocket));
        resArr = resArr.concat(itemArr);
      }
    }
    checkedAll.value = resArr.length > 0 && resArr.length === cartAllObj.cartAllIdList.length;
    checkboxList.value = resArr;
}, { deep: true, immediate: true });
const handleAllClick = () => {
  nextTick(() => {
    Object.values(shopCheckboxRefs.value).forEach(checkboxGroup => {
      if (checkboxGroup) {
        checkboxGroup.toggleAll(checkedAll.value);
      }
    });
  });
}
const handleGlobalCheck = (val: any, item: any) => {
  if(val) {
    nextTick(() => {
      const checkboxGroup = shopCheckboxRefs.value[item.pocketId];
      checkboxGroup?.toggleAll(true);
    })
  } else {
    if(!item?.checkedFlagPocket) {
      item.checkedFlagPocket = false;
      nextTick(() => {
        const checkboxGroup = shopCheckboxRefs.value[item.pocketId];
        checkboxGroup?.toggleAll(false);
      })
    }
  }
}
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
  fnCheckShoppingCart(idVal, isChecked, start);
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
/**
 * 选中/取消选中购物车商品
 *
 * @param arr - 购物车商品ID数组
 * @param isChecked - 是否选中状态
 */
const fnCheckShoppingCart = (arr: any, isChecked: any, start: any = false) => {
  if(!start) {
    if(!(arr && arr.length > 0)) return;
  }
  let newArr = arr.map(item => {
    return {
      shopCartItemId: item,
      isChecked: isChecked,
      exNation: '0' // city主站
    }
  })
  Toast.loading({
    className: 'hierarchy',
    duration: 0,
    forbidClick: true,
  });
  checkShoppingCart([...newArr]).then(res => {
    moneyAll.value = res?.data?.finalMoney || 0;
    moneySaveAll.value = res?.data?.finalSaveMoney || 0;
    Toast.clear();
  }).catch(() => {
    Toast.clear();
    fnCheckShoppingCart(arr, isChecked); // 后期优化 - 拦截
  })
}
// 结算
const fnSubmit = () => {
  router.push({ path: '/settlement' })
}
// 删除
const fnCartDel = async (id: any) => {
  if(id) {
    await Dialog.confirm({
      className: 'com-logout-dialog',
      title: t('cart.titleNavStr'),
      message: t('cart.delPopupStr'),
      confirmButtonText: proxy?.$commonTitObj?.common?.confirmText || '',
      cancelButtonText: proxy?.$commonTitObj?.common?.cancelText || '',
    }).then(async () => {
      await deleteShoppingCart(id);
      proxy?.$modal.msgSuccess(proxy?.$commonTitObj?.common?.successOperationText || '');
      fnGetShoppingCartList();
      userStore.fnCartCount(); // 记录购物车数量
    });
  }
}
// 口袋删除
const fnPocketDel = async (item: any) => {
  if(item?.pocketId) {
    await Dialog.confirm({
      className: 'com-logout-dialog',
      title: t('cart.titleNavStr'),
      message: t('cart.delPopupStr'),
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
// 设置默认口袋
const fnPocketDefault = async (item: any) => {
  if(item?.pocketId) {
    await Dialog.confirm({
      className: 'com-logout-dialog',
      title: t('cart.titleNavStr'),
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
</script>

<style lang="scss" scoped>
.footer {
  position: fixed !important;
  bottom: calc(env(safe-area-inset-bottom) + 50px) !important;
  left: 0 !important;
  width: 100% !important;
  z-index: 9 !important;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.1) !important;
  .footer-right {
    width: calc(100% - 0.9rem);
    .price-box {
      width: calc(100% - 1.9rem);
      text-align: right;
    }
  }
}
.cart {
  padding-bottom: 1.3rem;
  .shopping-no-box {
    width: 100%;
    // height: calc(100vh - 2.4rem - 110px) !important;
    padding-top: 2.6rem;
    padding-bottom: 20px;
    font-size: 21px;
    line-height: 1.5;
    color: #666666;
    text-align: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    img {
      width: 64.4%;
      height: auto;
      margin-bottom: 16px;
    }
  }
}
:deep.shopping {
  .shopping-item {
    display: flex;
    background: #f4f8fb;
    border-radius: 0.17rem;
    box-sizing: border-box;
    padding-left: 7px;
    margin-bottom: 0.21rem;
    position: relative;
    .shopping-li {
      padding-left: 0;
      margin-bottom: 0;
      width: calc(100% - 30px);
    }
    .shopping-box {
      position: absolute;
      z-index: 1;
      bottom: 0.21rem;
      right: 0.21rem;
    }
  }
  .shopping-item-box {
    border-radius: 0.17rem;
    box-sizing: border-box;
    background: #f4f8fb;
    margin-bottom: 0.21rem;
    .shopping-item {
      margin-bottom: 0;
    }
    .van-cell {
      background-color: transparent !important;
    }
  }
  .van-checkbox__label {
    margin: 0;
  }
}
//
.article {
  position: relative;
  background: #ffffff;
  border-radius: 0.49rem 0.49rem 0px 0px;
  z-index: 1;
  padding: 0.4rem 0.42rem 0;
}
.article .common-title {
  font-family: DM Sans, DM Sans;
  font-weight: bold;
  font-size: 0.37rem;
  color: #000000;
  line-height: 0.43rem;
  padding-bottom: 0.21rem;
}
.article .shopping {
  height: auto;
  // height: calc(100vh - 4.6rem);
  // overflow-y: auto;
}
.article .shopping-li {
  position: relative;
  margin-bottom: 0.21rem;
  padding: 0.2rem;
  padding-right: 0.05rem;
  display: flex;
  background: #f4f8fb;
  border-radius: 0.17rem;
  border: 2px solid #f4f8fb;
}
.select-radio {
  margin-top: 0.6rem;
  flex-shrink: 0;
  width: 0.35rem;
  height: 0.35rem;
  background: #ffffff;
  border-radius: 50%;
  border: 0.02rem solid #dddddd;
}
.select-radio.active {
  background: #06c06f;
  border: 2px solid #dddddd;
}
.article .shopping-li .img {
  width: 1.53rem;
  min-height: 1.53rem;
  margin-left: 0.14rem;
  margin-right: 0.19rem;
}
.article .shopping-li .info {
  font-size: 0.21rem;
  width: calc(100% - 1.86rem)
}
.article .shopping-li .main-title {
  font-weight: bold;
  font-family: Inter-Bold;
  color: #0b1527;
  line-height: 0.24rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 0.07rem;
}
.article .shopping-li .sub-title {
  font-weight: middle;
  color: #999999;
  line-height: 0.28rem;
  margin-bottom: 0.19rem;
}
.article .shopping-li .price {
  font-weight: bold;
  font-size: 0.35rem;
  color: #f86339;
  line-height: 0.41rem;
  margin-bottom: 0.03rem;
  box-sizing: border-box;
  padding-right: 98px;
}
.article .shopping-li .save {
  font-weight: bold;
  font-size: 0.21rem;
  color: #f86339;
  line-height: 0.25rem;
  box-sizing: border-box;
  padding-right: 98px;
}
.article .shopping-li .num {
  position: absolute;
  right: 0.26rem;
  bottom: 0.26rem;
  font-weight: bold;
  font-size: 0.24rem;
  color: #0b1527;
}
.article .shopping-li .num .delete,
.article .shopping-li .num .add {
  display: inline-block;
  color: #fff;
  width: 0.35rem;
  height: 0.35rem;
  background: #dddddd;
  text-align: center;
  line-height: 0.35rem;
  border-radius: 0.09rem;
  border: 2px solid #999999;
}
.article .shopping-li .num .delete {
  margin-right: 0.1rem;
}
.article .shopping-li .num .add {
  margin-left: 0.1rem;
}
.footer {
  background: #ffffff;
  padding: 0.21rem 0.35rem;
  display: flex;
  justify-content: space-between;
  box-shadow: 0px -12 0.17rem 0px #f4f8fb;
}
.footer .select-radio {
  margin-top: 0;
  margin-right: 0.14rem;
}
.footer .footer-left {
  display: flex;
  align-items: center;
  font-size: 0.28rem;
  color: #000000;
  line-height: 0.35rem;
}
.footer .footer-right {
  display: flex;
  font-size: 0.21rem;
  color: #0b1527;
  line-height: 0.31rem;
}
.footer .footer-right .price {
  font-weight: bold;
  font-size: 0.35rem;
  color: #f86339;
  line-height: 0.41rem;
  text-align: left;
  margin-left: 0.07rem;
}
.footer .footer-right .save {
  margin-top: 0.03rem;
  text-align: right;
  font-size: 0.21rem;
  color: #f86339;
  line-height: 0.25rem;
  font-weight: bold;
}
.footer .footer-right .pay-btn {
  width: 1.6rem;
  padding: 0.23rem 0;
  background: #008016;
  border-radius: 0.09rem;
  font-weight: bold;
  font-size: 0.21rem;
  color: #ffffff;
  text-align: center;
  line-height: 0.38rem;
  margin-left: 0.23rem;
}
::-webkit-scrollbar {
  display: none;
}
:deep.cart-contain-del-box {
  .van-swipe-cell__right {
    box-sizing: border-box;
    padding-left: 3px;
  }
}
.pay-btn {
  width: auto;
  padding: 8px 0;
  background: #008016;
  border-radius: 8px;
  font-weight: bold;
  font-size: 16px;
  color: #ffffff;
  text-align: center;
  line-height: 1.3;
}
</style>
