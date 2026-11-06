<template>
  <!-- 浮动框 -->
  <div class="cart-pop-cont cart-float-cont" v-if="pcFlag">
    <div class="cart-del-btn">
      <span @click="fnAddPocket()" style="margin-right: 15px;">New pocket</span>
      <span @click="fnCartDel()">{{ $t("cart.delStr") }}</span>
    </div>
    <div class="cart-content-box" v-loading="loading">
      <el-scrollbar style="height: 100%" wrap-class="scrollbar-wrapper">
        <div class="shopping-box">
          <div class="shopping" v-if="cartAllObj?.cartAllList && cartAllObj?.cartAllList.length > 0">
            <el-collapse v-model="pocketCollapse" class="pocket-collapse">
              <el-collapse-item
                :class="item?.isActive ? 'pocket-item-active' : ''"
                :name="item?.pocketId"
                v-for="(item, index) in cartAllObj?.cartAllList || []"
                :key="item.pocketId"
              >
                <template #title>
                  <div
                    style="width: 100%;display: flex;justify-content: space-between;align-items: center;box-sizing: border-box;padding-right: 10px;"
                  >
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
                        style="position: relative;height: 24px;display: inline-flex;vertical-align: top;align-items: center;"
                      >
                        <div style="position: absolute;z-index: 3;top: 0;left: 0;width: 100%;height: 100%;cursor: pointer;"></div>
                        <el-switch
                          v-model="item.isActive"
                          disabled
                          size="small"
                          style="--el-switch-on-color: #008016; --el-switch-off-color: #dcdfe6"
                        />
                        <!-- Select the pocket -->
                      </span>
                      <span @click.stop="fnPocketDel(item)" style="height: 24px;display: inline-flex;vertical-align: top;align-items: center;">
                        <el-icon><Delete /></el-icon>
                        <!-- {{ $t("cart.delStr") }} -->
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
                    <div class="shopping-item-box" v-for="itemTwo in item?.shopCartItem" :key="itemTwo.id">
                      <div class="clearfix shopping-item">
                        <van-checkbox :name="itemTwo.id" />
                        <div
                          class="clearfix shopping-li"
                          @click="router.push({ path: '/product-detail', query: { id: itemTwo.productId, titleStr: itemTwo.productName } }); emit('fnDropdownCartShow')"
                        >
                          <div class="img">
                            <imageCom
                              :src="itemTwo?.productMainImgUrl"
                              :resizeFlag="[ 100 ]"
                              :srcList="[]"
                              fit="contain"
                              :lazy="true"
                              :watermarkFlag="true"
                            />
                          </div>
                          <div class="info">
                            <div class="text-uniline-two main-title">{{ itemTwo.productName }}</div>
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
                        <div class="shopping-money-box">
                          <div class="shopping-box">
                            <van-stepper
                              v-model="itemTwo.count"
                              integer
                              :min="itemTwo?.leastNum || 1"
                              :max="countMax"
                              :before-change="(val) => fnStepChangeBefore(itemTwo, val)"
                            />
                          </div>
                        </div>
                      </div>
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
                          />
                        </div>
                      </div>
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
      </el-scrollbar>
    </div>
    <div class="cart-btn-box">
      <div class="price-all-item-all">
        <span>{{ $t('orderCom.grandTotalStr') }}:</span>
        <span class="money notranslate">{{ proxy?.fnComCurrency(moneyObj?.resultMoney || 0).divide(100).format() }}</span>
      </div>
      <div class="clearfix btn-box">
        <div class="transition-3 com-btn-item plain" @click="router.push('/cart'); emit('fnDropdownCartShow')">
          {{ $t('common.viewCartStr') }}
        </div>
        <div :style="loading ? 'cursor: no-drop;' : ''" class="transition-3 com-btn-item" @click="() => { if(!loading) fnSubmit(); }">
          {{ $t('common.checkOutStr') }}
        </div>
      </div>
    </div>
  </div>
  <!-- 购物车 -->
  <div class="cart-pc" v-else>
    <div class="clearfix cart-cont">
      <div class="title-box">Shopping Cart</div>
      <!-- 购物车 -->
      <div class="shopping-box cart-rel-cont">
        <div class="cart-del-btn">
          <span @click="fnAddPocket()" style="margin-right: 15px;">New pocket</span>
          <span @click="fnCartShare()" style="margin-right: 15px;">Share</span>
          <span @click="fnCartDel()">{{ $t("cart.delStr") }}</span>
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
                      style="position: relative;height: 24px;display: inline-flex;vertical-align: top;align-items: center;"
                    >
                      <div style="position: absolute;z-index: 3;top: 0;left: 0;width: 100%;height: 100%;cursor: pointer;"></div>
                      <el-switch
                        v-model="item.isActive"
                        disabled
                        size="small"
                        style="--el-switch-on-color: #008016; --el-switch-off-color: #dcdfe6"
                      />
                      <!-- Select the pocket -->
                    </span>
                    <span @click.stop="fnPocketDel(item)" style="height: 24px;display: inline-flex;vertical-align: top;align-items: center;">
                      <el-icon><Delete /></el-icon>
                      <!-- {{ $t("cart.delStr") }} -->
                    </span>
                  </div>
                </div>
              </template>
              <!-- 口袋内容 -->
              <div>
                <van-checkbox-group
                  v-model="item.checkboxListPocket"
                  :ref="(el) => setShopCheckboxRef(el, item.pocketId)"
                  @change="(val) => handlePocketCheckChange(val, item)"
                >
                  <div class="clearfix shopping-item" v-for="itemTwo in item?.shopCartItem" :key="itemTwo.id">
                    <van-checkbox :name="itemTwo.id" />
                    <div
                      class="clearfix shopping-li"
                      @click="router.push({ path: '/product-detail', query: { id: itemTwo.productId, titleStr: itemTwo.productName } })"
                    >
                      <div class="img">
                        <imageCom
                          :src="itemTwo?.productMainImgUrl"
                          :resizeFlag="[ 120 ]"
                          :srcList="[]"
                          fit="contain"
                          :lazy="true"
                          :watermarkFlag="true"
                        />
                      </div>
                      <div class="info">
                        <div class="text-uniline-two main-title">{{ itemTwo.productName }}</div>
                        <div class="text-uniline sub-title">{{ itemTwo.productModel }}</div>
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
                            <span class="item-lable">{{ itemThree?.selectionKey }}</span>
                            <el-select
                              v-model="itemThree.selectionValue"
                              :empty-values="undefined"
                              :value-on-clear="undefined"
                              value-key="id"
                              :placeholder="itemThree?.selectionKey"
                              :clearable="false"
                              style="width: 100%"
                              @change="fnStepChangeBefore(itemTwo, itemTwo.count)"
                            >
                              <el-option label="Without" :value="undefined as any">Without</el-option>
                              <el-option
                                v-for="itemFour in itemThree?.productSelectionVoList || []"
                                :key="itemFour.id"
                                :label="itemFour.selectionValue"
                                :value="itemFour"
                              >
                                {{ itemFour?.selectionValue}}
                                {{ (userStore?.token && itemFour?.selectionPrice) ? `(${ proxy?.fnComCurrency(itemFour?.selectionPrice).divide(100).format() })` : '' }}
                              </el-option>
                            </el-select>
                          </div>
                        </div>
                        <!--  -->
                      </div>
                    </div>
                    <div class="shopping-money-box">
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
                      <div class="text-uniline price notranslate">
                        {{ itemTwo.priceFee ? proxy?.fnComCurrency(itemTwo.priceFee).divide(100).format() : '0' }}
                      </div>
                      <div class="text-uniline save notranslate">
                        {{ $t("common.saveFooterStr") }}:
                        {{ itemTwo.savePriceFee ? proxy?.fnComCurrency(itemTwo.savePriceFee).divide(100).format() : '0' }}
                      </div>
                    </div>
                    <!-- <div class="delete-box">
                  <van-icon name="delete-o" />
                </div> -->
                  </div>
                </van-checkbox-group>
              </div>
            </el-collapse-item>
          </el-collapse>
          <div class="clearfix footer">
            <div class="footer-left">
              <van-checkbox v-model="checkedAll" @click="handleAllClick">{{ $t('cart.allFooterStr') }}</van-checkbox>
            </div>
            <div class="footer-right">
              <div class="price-box">
                <div class="text-uniline">
                  <span>{{ $t('common.totalFooterStr') }}:</span>
                  <span class="price notranslate">{{ proxy?.fnComCurrency(moneyObj?.resultMoney || 0).divide(100).format() }}</span>
                </div>
                <div class="text-uniline save">
                  {{ $t('common.saveFooterStr') }}:
                  <span class="notranslate">{{ proxy?.fnComCurrency(moneyObj?.discountMoney || 0).divide(100).format() }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="shopping-no-box" v-else>
          <img src="@/assets/images/cart_icon_empty@2x.png" />
          <p>{{ $t('common.nolistText') }}</p>
        </div>
        <div class="back-btn-box">
          <div class="back-btn-item" @click="router.push('/index')">Back to shopping</div>
        </div>
      </div>
      <!-- 价格 -->
      <PriceAllView flag="cart" :priceAllObj="priceAllObj" :moneyObj="moneyObj" @btnSubmit="fnSubmit"></PriceAllView>
    </div>

    <!-- 分享购物车 - 弹框 -->
    <el-dialog
      :key="shareKey"
      :close-on-click-modal="false"
      :title="dialogShare.title"
      v-model="dialogShare.visible"
      width="800px"
      class="com-dialog-box com-dialog-title"
      append-to-body
    >
      <ShareView></ShareView>
    </el-dialog>

    <!-- 修改购物车数量 - 弹框 -->
    <el-dialog
      :key="stepKey"
      :close-on-click-modal="false"
      :title="dialogStep.title"
      v-model="dialogStep.visible"
      width="330px"
      class="com-dialog-box com-dialog-title"
      append-to-body
    >
      <div style="display: flex;justify-content: center;align-items: center;padding-bottom: 10px;">
        <van-stepper integer v-model="stepObj.count" :min="stepObj?.leastNum || 1" :max="countMax" />
      </div>
      <div class="pay-btn" @click="fnStepSub">Confirm</div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { Toast, Dialog } from "vant";
import { useI18n } from 'vue-i18n';
import { getCurrentInstance } from 'vue';
import { trackCartAddClick } from '@/utils/track';
import { getShoppingCartList, changeShoppingCart, checkShoppingCart, deleteShoppingCart } from '@/api/shop/common';
import { fnGetPriceAll, fnGetMoneyObj } from '@/api/dict';
import { listpocketAdd, listpocketDefault, listpocketDel } from '@/api/shop/common';
import PriceAllView from "@/views/common/priceAll.vue";
import ShareView from "./share.vue"
import useUserStore from '@/store/modules/user';
import useAppStore from '@/store/modules/app';
const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const router = useRouter();
const props = defineProps({
  pcFlag: {
    type: Boolean,
    default: false
  },
});
const emit = defineEmits(['fnDropdownCartShow']);
//
const shopCheckboxRefs = ref<Record<string, any>>({});
const setShopCheckboxRef = (el: any, pocketId: string) => {
  if (el) {
    shopCheckboxRefs.value[pocketId] = el;
  }
};
// 所有购物车list信息
const loading = ref(false);
const countMax = ref(9999999);
const cartAllObj = reactive({
  cartAllList: [] as any[],
  cartAllIdList: [] as any[],
});
const pocketCollapse = ref([] as any);
const fnGetShoppingCartList = () => {
  // loading局部
  if(props?.pcFlag) {
    loading.value = true;
  }else {
    Toast.loading({
      duration: 0,
      forbidClick: true,
      teleport: props?.pcFlag ? '#cartPopCont' : '',
      className: props?.pcFlag ? 'hierarchy com-toast-teleport' : 'hierarchy',
    });
  }
  getShoppingCartList().then(async res => {
    loading.value = false;
    Toast.clear();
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
      pocketCollapse.value = cartAllObj.cartAllList.map(item => item?.pocketId || '');
    }
  }).catch(() => {
    loading.value = false;
    Toast.clear();
  })
}
// fnGetShoppingCartList();
// 修改购物车信息
const fnStepChangeBefore = async (itemTwo: any, value: number) => {
  if(!itemTwo?.id) return false;
  if(!itemTwo?.productId) return false;
  if(!itemTwo.count) return false;
  if(Number(itemTwo.count) > Number(countMax.value)) return false; // 不得超过countMax最大值
  // loading局部
  if(props?.pcFlag) {
    loading.value = true;
  }else {
    Toast.loading({
      duration: 0,
      forbidClick: true,
      teleport: props?.pcFlag ? '#cartPopCont' : '',
      className: props?.pcFlag ? 'hierarchy com-toast-teleport' : 'hierarchy',
    });
  }
  let returnVal = false;
  let productSelectionIds = [] as any;
  if(itemTwo?.productSelectionKeyVOList && Array.isArray(itemTwo?.productSelectionKeyVOList)) {
    itemTwo?.productSelectionKeyVOList.forEach((item: any) => {
      if(item?.selectionValue && item?.selectionValue?.id) {
        productSelectionIds.push(item?.selectionValue?.id);
      }
    });
  }
  trackCartAddClick(itemTwo?.productId, '', value, productSelectionIds); // 埋点 - 加入购物车
  await changeShoppingCart({
    productId: itemTwo?.productId,
    count: value,
    shopCartItemId: itemTwo?.id,
    productSelectionIds: productSelectionIds.join(",") || ''
  }).then(() => {
    loading.value = false;
    Toast.clear();
    returnVal = true;
    // 选中状态情况要获取信息
    if(itemTwo?.id && checkboxList.value.indexOf(itemTwo?.id) !== -1) {
      fnCheckShoppingCart([itemTwo.id], "Y");
    }
    fnGetShoppingCartList();
    userStore.fnCartCount(); // 记录购物车数量
  }).catch(() => {
    loading.value = false;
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
const priceAllObj = fnGetPriceAll('cart');
const moneyObj = ref(fnGetMoneyObj() as any);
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
  // loading局部
  if(props?.pcFlag) {
    loading.value = true;
  }else {
    Toast.loading({
      duration: 0,
      forbidClick: true,
      teleport: props?.pcFlag ? '#cartPopCont' : '',
      className: props?.pcFlag ? 'hierarchy com-toast-teleport' : 'hierarchy',
    });
  }
  checkShoppingCart([...newArr]).then(res => {
    moneyObj.value.totalMoney = res?.data?.totalMoney || 0;
    moneyObj.value.discountMoney = res?.data?.finalSaveMoney || 0;
    moneyObj.value.totalSelectionPrice = res?.data?.selectionPriceTotal || 0;
    moneyObj.value.resultMoney = res?.data?.finalMoney || 0;
    //
    loading.value = false;
    Toast.clear();
  }).catch(() => {
    loading.value = false;
    Toast.clear();
    fnCheckShoppingCart(arr, isChecked); // 后期优化 - 拦截
  })
}
// 结算
const fnSubmit = () => {
  router.push({ path: '/settlement' });
  if(props?.pcFlag) emit('fnDropdownCartShow');
}
// 购物车删除
const fnCartDel = async () => {
  if(checkboxList.value && checkboxList.value?.length > 0) {
    let ids = checkboxList.value?.join(',') as any;
    await Dialog.confirm({
      className: 'com-logout-dialog',
      title: t('cart.titleNavStr'),
      message: t('cart.delPopupStr'),
      confirmButtonText: proxy?.$commonTitObj?.common?.confirmBtnText || '',
      cancelButtonText: t('common.dialogCancelBtnText'),
    }).then(async () => {
      await deleteShoppingCart(ids);
      proxy?.$modal.msgSuccess(t('common.successOperation'));
      fnGetShoppingCartList();
      userStore.fnCartCount(); // 记录购物车数量
    });
  } else {
    proxy?.$modal.msgWarning(t("cart.delWarnStr"));
  }
}
// 购物车分享
const dialogShare = reactive<any>({
  visible: false,
  title: 'Share The Shopping Cart',
});
const shareKey = ref(0 as any);
const fnCartShare = () => {
  shareKey.value++;
  dialogShare.visible = true;
}
// 口袋删除
const fnPocketDel = async (item: any) => {
  if(item?.pocketId) {
    await Dialog.confirm({
      className: 'com-logout-dialog z-index-9999',
      title: t('cart.titleNavStr'),
      message: t('cart.delPopupStr'),
      confirmButtonText: proxy?.$commonTitObj?.common?.confirmBtnText || '',
      cancelButtonText: t('common.dialogCancelBtnText'),
    }).then(async () => {
      await listpocketDel(item?.pocketId);
      proxy?.$modal.msgSuccess(t('common.successOperation'));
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
      className: 'com-logout-dialog z-index-9999',
      title: t('cart.titleNavStr'),
      message: 'Set as Active Pocket ',
      confirmButtonText: proxy?.$commonTitObj?.common?.confirmBtnText || '',
      cancelButtonText: t('common.dialogCancelBtnText'),
    }).then(async () => {
      await listpocketDefault({ pocketId: item?.pocketId });
      proxy?.$modal.msgSuccess(t('common.successOperation'));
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
    proxy?.$modal.msgSuccess(t('common.successOperation'));
    fnGetShoppingCartList();
  }).catch(() => {
    Toast.clear();
  })
}
//
onMounted(() => {
  fnGetShoppingCartList();
});
</script>

<style lang="scss" scoped>
.cart-pc {
  .cart-cont {
    width: 1200px;
    max-width: 96%;
    margin: 0 auto;
    margin-bottom: 20px;
    padding-top: 20px;
    padding-bottom: 50px;
    min-height: 500px;
    .title-box {
      font-weight: bold;
      font-size: 24px;
      color: #000000;
      line-height: 32px;
      text-align: left;
    }
    .shopping-box {
      float: left;
      width: 65.5%;
    }
  }
}
:deep.shopping-item {
  cursor: pointer;
  border-bottom: 1px solid #DDDDDD;
  margin-top: 12px;
  box-sizing: border-box;
  // padding: 12px 57px 12px 40px;
  padding: 12px 12px 12px 40px;
  overflow: hidden;
  position: relative;
  .van-checkbox {
    position: absolute;
    top: calc(50% - 10px);
    left: 12px;
  }
  .shopping-li {
    float: left;
    width: calc(100% - 160px);
    .img {
      float: left;
      width: 112px;
      margin-right: 12px;
      min-height: 112px;
      background-color: #FFFFFF;
      img {
        width: 100%;
      }
    }
    .info {
      box-sizing: border-box;
      padding-left: 124px;
      padding-top: 12px;
      font-size: 16px;
      color: #999999;
      line-height: 19px;
      text-align: left;
      .main-title {
        font-size: 20px;
        color: #666666;
        line-height: 23px;
        margin-bottom: 21px;
      }
    }
  }
  .shopping-money-box {
    float: right;
    width: 131px;
    padding-top: 12px;
    &>div {
      width: 100%;
    }
    .shopping-box {
      width: 100%;
      margin-bottom: 20px;
      text-align: center;
    }
    .price {
      font-weight: bold;
      font-size: 20px;
      color: #F86339;
      line-height: 23px;
      text-align: center;
      margin-bottom: 6px;
    }
    .save {
      font-size: 12px;
      color: #F86339;
      line-height: 14px;
      text-align: center;
    }
  }
  .delete-box {
    position: absolute;
    top: calc(50% - 12px);
    right: 17px;
    i {
      cursor: pointer;
      font-size: 24px;
      color: #999999;
    }
  }
}
:deep.footer {
  box-sizing: border-box;
  padding: 20px 20px 20px 12px;
  .footer-left {
    float: left;
    padding-top: 10px;
    font-size: 16px;
    color: #000000;
    line-height: 20px;
    text-align: left;
  }
  .footer-right {
    float: right;
    width: calc(100% - 60px);
    .price-box {
      font-size: 12px;
      color: #0B1527;
      line-height: 23px;
      text-align: right;
      .price {
        font-size: 20px;
        color: #F86339;
        line-height: 23px;
        margin-left: 5px;
      }
      .save {
        font-size: 12px;
        color: #F86339;
        line-height: 14px;
      }
    }
  }
}
.back-btn-box {
  margin-top: 28px;
  text-align: center;
  font-size: 0;
  .back-btn-item {
    cursor: pointer;
    display: inline-block;
    vertical-align: top;
    padding: 0 74px;
    border: 1px solid #008016;
    height: 56px;
    line-height: 54px;
    font-weight: 500;
    font-size: 16px;
    color: #008016;
    text-align: center;
  }
}
.shopping-no-box {
  width: 100%;
  padding-top: 50px;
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
</style>
<style lang="scss" scoped>
:deep.cart-pop-cont {
  height: 100%;
  .shopping-box {
    .shopping-item {
      margin-top: 0;
      margin-bottom: 12px;
      background: #F4F8FB;
      border-radius: 10px;
      overflow: hidden;
      border: 0;
      position: relative;
      .shopping-li {
        float: none;
        width: 100%;
        .img {
          width: 88px;
          min-height: 88px;
          border-radius: 8px;
          overflow: hidden;
          margin-right: 11px;
        }
        .info {
          padding-left: 99px;
          padding-top: 0;
          text-align: left;
          .main-title {
            font-weight: bold;
            font-size: 12px;
            color: #0B1527;
            line-height: 14px;
            margin-bottom: 4px;
          }
          .sub-title {
            font-size: 12px;
            color: #999999;
            line-height: 16px;
            margin-bottom: 11px;
          }
          .price {
            width: calc(100% - 100px);
            font-weight: bold;
            font-size: 20px;
            color: #F86339;
            line-height: 23px;
          }
          .save {
            width: calc(100% - 100px);
            font-size: 12px;
            color: #F86339;
            line-height: 14px;
          }
        }
      }
      .shopping-money-box {
        position: absolute;
        right: 12px;
        bottom: 12px;
        width: auto;
        .shopping-box {
          margin-bottom: 0;
        }
      }
    }
    .shopping-item-box {
      margin-bottom: 12px;
      background: #F4F8FB;
      border-radius: 10px;
      .shopping-item {
        margin-bottom: 0;
      }
    }
    .space-between-two-box.space-between-box {
      // padding-bottom: 10px;
      margin-top: -10px;
      .space-between-two-item {
        width: 100%;
        margin: 0 auto;
        padding: 0;
      }
      .van-cell {
        background-color: transparent !important;
      }
    }
  }
  .cart-content-box {
    height: calc(100% - 117px);
    overflow: hidden;
  }
  .cart-btn-box {
    .price-all-item-all {
      border-top: 1px solid #DDDDDD;
      padding: 20px 0;
      font-weight: 600;
      font-size: 16px;
      color: #000000;
      line-height: 19px;
      display: flex;
      justify-content: space-between;
      span.money {
        width: calc(100% - 100px);
        white-space: normal;
        text-align: right;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
    }
    .btn-box {
      display: flex;
      justify-content: space-between;
      .com-btn-item {
        width: calc(50% - 8px);
        margin-right: 16px;
        text-transform: capitalize;
        &:nth-child(2n) {
          margin-right: 0;
        }
      }
    }
  }
}
:deep.cart-float-cont {
  position: relative;
  overflow: visible;
  .cart-del-btn {
    cursor: pointer;
    position: absolute;
    top: -20px;
    right: 0;
    font-size: 12px;
    line-height: 20px;
    color: var(--theme-green);
  }
}
:deep.cart-rel-cont {
  position: relative;
  overflow: visible;
  .cart-del-btn {
    cursor: pointer;
    position: absolute;
    top: -20px;
    right: 0;
    font-size: 14px;
    line-height: 20px;
    color: var(--theme-green);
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
