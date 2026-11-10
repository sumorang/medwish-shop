<template>
  <div class="settlement">
    <NavBarView :title="$t('settlement.titleNavStr')"></NavBarView>
    <div class="article-box">
      <div class="article">
        <div class="common-title">{{ $t('settlement.titleStr') }}</div>
        <!-- 地址 router.push('/address-edit') -->
        <div class="address" @click="fnDialogAddress">
          <div class="address-left">
            <img class="address-img" src="@/assets/images/wrap/img/icon_location.png" />
            <div class="address-info" v-if="addressItem?.address1">
              <div class="name">
                {{ addressItem?.recipientFirstName }} {{ addressItem?.recipientLastName }}
                <span class="tel">{{ addressItem?.recipientPhonenumber }}</span>
              </div>
              <div class="address-detail">{{ addressItem?.address1 }}, {{ addressItem?.address2 }}</div>
              <div class="address-detail">{{ addressItem?.nation }} {{ addressItem?.postCode }}</div>
            </div>
            <div class="address-info" v-else>
              <div class="address-detail">Please Write Your Reception Address</div>
            </div>
          </div>
          <div class="arrow-right"></div>
        </div>
        <div class="content">
          <!-- 运输方式 -->
          <div>
            <div class="settlement-title">{{ $t('orderCom.shippingTitStr') }}</div>
            <div class="delivery-way-box">
              <div
                class="delivery-way-item"
                :class="{ 'active': deliveryWayObj?.value == item?.value }"
                v-for="item in deliveryWayList"
                :key="item?.value"
                @click="deliveryWayObj = item"
              >
                <div class="delivery-way-top">
                  <h3 class="text-uniline">{{ item?.lable || '' }}</h3>
                  <div class="text-uniline delivery-way-right">{{ item?.money || '' }}</div>
                </div>
                <div class="text-uniline delivery-way-bot">{{ item?.port || '' }}</div>
              </div>
              <div class="delivery-way-info" v-show="deliveryWayObj?.info">{{ deliveryWayObj?.info }}</div>
            </div>
          </div>
          <!-- 支付方式 -->
          <div>
            <div class="settlement-title" style="padding-top: 0.21rem;">{{ $t('orderCom.paymentTitStr') }}</div>
            <div class="payment">
              <van-radio-group v-model="payType">
                <div
                  class="payment-li"
                  v-show="moneyObj?.resultMoney && Number(moneyObj?.resultMoney) > Number(item?.showFlag || 0)"
                  v-for="item in payObj?.listArr || []"
                  :key="item?.value"
                  @click="payType = item?.value"
                >
                  <div class="select-radio">
                    <van-radio :name="item?.value" />
                  </div>
                  <div class="li-right">
                    <div class="right-top">
                      <img class="img" :class="{ 'big': item?.bigClass }" :src="item?.imgSrc" />
                      <div class="main-title">
                        {{ item?.lable }}
                        <div class="sub-title" v-if="item?.subTit">{{ item?.subTit }}</div>
                      </div>
                      <el-tooltip class="box-item" effect="dark" trigger="click" placement="top-start" v-if="item?.infoHtml">
                        <template #content><div style="max-width: 85vw;" v-html="item?.infoHtml"></div></template>
                        <el-button style="margin-left: 3px;" circle link><van-icon name="question-o" /></el-button>
                      </el-tooltip>
                    </div>
                    <div class="right-bottom" v-if="item?.info" v-show="payType == item?.value">
                      <div class="bottom-li" v-html="item?.info"></div>
                    </div>
                    <!-- 金融 -->
                    <div class="right-bottom" v-if="payType == item?.value && item?.infoList && item?.infoList.length > 0">
                      <van-radio-group v-model="fsType">
                        <div class="bottom-li" v-for="itemTwo in item?.infoList || []" :key="itemTwo?.value" @click="fsType = itemTwo?.value">
                          <span class="select-radio"> <van-radio :name="itemTwo?.value" /> </span>{{ itemTwo?.lable }}
                        </div>
                      </van-radio-group>
                    </div>
                  </div>
                </div>
              </van-radio-group>
            </div>
          </div>
          <!-- 订单信息 -->
          <div>
            <div class="settlement-title">{{ $t('orderCom.productListTitStr') }}</div>
            <div class="product" style="position: relative;overflow: visible;">
              <div class="cart-del-btn">
                <span @click="productList.reverse()">Reverse</span>
              </div>
              <Draggable
                :list="productList"
                :animation="100"
                item-key="id"
                class="list-group"
                :forceFallback="true"
                ghost-class="ghost"
                style="width: 100%;"
                :handle="'.dragClass'"
              >
                <template #item="{ element, index }">
                  <div class="dragClass product-li">
                    <div class="img">
                      <imageCom
                        :src="element?.productMainImgUrl"
                        :resizeFlag="[ 170 ]"
                        :srcList="[]"
                        fit="contain"
                        :lazy="true"
                        :watermarkFlag="true"
                      />
                    </div>
                    <div class="info info-box">
                      <div class="main-title">{{ element.productName }}</div>
                      <div
                        class="text-uniline sub-title"
                        :style="(element?.productSelectionVoList && element?.productSelectionVoList.length > 0) ? 'margin-top: 0' : ''"
                      >
                        {{ element?.productModel }}<span class="split"></span>QTY:{{ element.count || '' }}
                      </div>
                      <div class="text-uniline selection-detail notranslate" style="margin-top: 5px;">
                        <span v-for="itemThree in element?.productSelectionVoList || []" :key="itemThree?.id">
                          {{ itemThree?.selectionKey }}: {{ itemThree?.selectionValue}}
                          <!-- 积分 - 钱 -->
                          <template v-if="route?.query?.pointexchangeFlag && itemThree?.selectionPrice">
                            {{ 
                              proxy?.fnComCurrency(itemThree?.selectionPrice).divide(5).format({ 
                                symbol: '', // 不显示单位
                                precision: 0, // 保留两位小数
                                formatWithSymbol: false, // 不显示货币符号
                                decimal: '.', // 小数点
                                thousand: ',' // 千位分隔符
                              })
                            }}
                          </template>
                          <template v-if="!route?.query?.pointexchangeFlag">
                            {{ itemThree?.selectionPrice ? `(${ proxy?.fnComCurrency(itemThree?.selectionPrice).divide(100).format() })` : '' }}
                          </template>
                        </span>
                      </div>
                      <!-- 积分 - 钱 -->
                      <template v-if="route?.query?.pointexchangeFlag && element?.productPriceFee">
                        {{ 
                          proxy?.fnComCurrency(element?.productPriceFee).divide(5).format({ 
                            symbol: '', // 不显示单位
                            precision: 0, // 保留两位小数
                            formatWithSymbol: false, // 不显示货币符号
                            decimal: '.', // 小数点
                            thousand: ',' // 千位分隔符
                          })
                        }}
                      </template>
                      <template v-else>
                        <div class="text-uniline price notranslate">
                          {{ element?.productPriceFee ? proxy?.fnComCurrency(element?.productPriceFee).divide(100).format() : '0' }}
                        </div>
                      </template>
                    </div>
                  </div>
                </template>
              </Draggable>
            </div>
          </div>
          <!-- 价格 -->
          <PriceAllView
            flag="settlement"
            :offsetFlag="false"
            :couponFlag="'wrap'"
            :priceAllObj="priceAllObj"
            :moneyObj="moneyObj"
            :payType="payType"
            @btnSubmit="fnSubmit"
            @fnCouponVal="fnCouponVal"
            @fnRuleFlag="fnRuleFlag"
            @fnRemarkFrom="fnRemarkFrom"
          ></PriceAllView>
        </div>
      </div>
    </div>
  </div>
  <div class="footer">
    <!-- 积分 - 钱 -->
    <template v-if="route?.query?.pointexchangeFlag">
      <div class="price-box">
        <div class="text-uniline">
          <span>{{ $t('common.totalFooterStr') }}:</span>
          <span class="price notranslate" v-if="moneyObj?.points">
            {{ 
              proxy?.fnComCurrency(moneyObj?.points).divide(5).format({ 
                symbol: '', // 不显示单位
                precision: 0, // 保留两位小数
                formatWithSymbol: false, // 不显示货币符号
                decimal: '.', // 小数点
                thousand: ',' // 千位分隔符
              })
            }}
          </span>
        </div>
        <div class="text-uniline save">points</div>
      </div>
    </template>
    <template v-else>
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
    </template>
    <div class="pay-btn" @click="fnSubmit">{{ deliveryWayObj?.shipping ? 'submit' : $t('settlement.checkFooterStr') }}</div>
  </div>
</template>

<script setup lang="ts">
import Draggable from 'vuedraggable';
import { Toast } from "vant";
import { useI18n } from 'vue-i18n';
import { trackSettlementClick } from '@/utils/track';
import { getFlagIconData } from '@/api/shop/flagIcon';
import { getOrderInfo, getOrderInfoSubmit, getDefaultAddress } from '@/api/shop/common';
import { FlagIconInfo } from '@/api/types';
import { fnGetDeliveryWay, fnGetPriceAll, fnGetMoneyObj, fnGetPayObj } from '@/api/dict';
import NavBarView from "@/views/common/wrap/navBar.vue";
import PriceAllView from "@/views/common/priceAll.vue";
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
import useDialogStore from '@/store/modules/dialog';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const dialogStore = useDialogStore();
const route = useRoute();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
// 地址
const addressItem = ref({} as any);
const fnDialogAddress = () => {
  dialogStore.openDialog({
    title: t('addressEdit.titleNavStr'),
    class: "com-dialog-box com-dialog-title com-dialog-pull",
    router: "addressEditView",
    width: "500px",
    pares: {
      dialogFlag: true
    }
  });
}
// 支付方式
const payObj = ref(fnGetPayObj() as any);
const payType = ref(payObj.value?.defaultVal as any);
const fsType = ref(0);
// 运输
const deliveryWayList = ref<Array<any>>([]);
deliveryWayList.value = fnGetDeliveryWay();
const deliveryWayObj = ref(deliveryWayList.value[0] as any);
// 订单信息 - 金钱
const priceAllObj = fnGetPriceAll(route?.query?.pointexchangeFlag ? 'pointexchangeFlag' : '');
const moneyObj = ref(fnGetMoneyObj() as any);
const productList = ref([] as any);
const fnGetOrderInfo = (watchFlag: any) => {
  // 运费显示逻辑
  moneyObj.value.deliveryWayObj = deliveryWayObj.value || {};
  // 第一次进来没有地址id的
  if (watchFlag && !addressItem.value?.id) {
    Toast({
      className: 'hierarchy',
      type: 'fail',
      message: t('settlement.addressHint')
    });
    return;
  }
  Toast.loading({
    className: 'hierarchy',
    duration: 0,
    forbidClick: true,
  });
  let dataObj = {
    dvyType: deliveryWayObj.value?.value,
    payType: payType.value + 1,
    fsType: payType.value == 5 ? fsType.value + 1 : '',
    addrId: addressItem.value?.id
  } as any;
  if (route?.query?.id && route?.query?.count) { // 在详情过来要带有productId和count
    dataObj.shopCartItem = {
      productId: route?.query?.id || "",
      count: route?.query?.count || "",
      productSelectionIds: route?.query?.productSelectionIds || ''
    }
  }
  getOrderInfo(dataObj).then(res => {
    Toast.clear();
    // 排序处理
    let productStartList = [] as any;
    res?.data?.shopCartOrders?.forEach((item: any) => {
      item.shopCartItemVO?.forEach((itemTwo: any) => {
        productStartList.push({
          ...itemTwo || {},
          shopIdObj: { ...item || {}, shopCartItemVO: '' },
        })
      });
    });
    productList.value = productStartList || [];
    //
    moneyObj.value.totalMoney = res?.data?.total || 0;
    moneyObj.value.subtotalMoney = res?.data?.subtotal || 0;
    moneyObj.value.shippingMoney = res?.data?.shipping || 0;
    moneyObj.value.discountMoney = res?.data?.totalSaveMoney || 0;
    moneyObj.value.totalSelectionPrice = res?.data?.totalSelectionPrice || 0;
    moneyObj.value.resultMoney = res?.data?.realTotalMoney || 0;
    // 积分
    moneyObj.value.pointsPrice = parseFloat(moneyObj.value.subtotalMoney) + parseFloat(moneyObj.value.shippingMoney);
    moneyObj.value.points = parseFloat(moneyObj.value.resultMoney) - parseFloat(moneyObj.value.pointsPrice);
  }).catch(err => {
    Toast.clear();
    if (appStore.requestFlag) {
      Toast({
        className: 'hierarchy',
        type: 'fail',
        message: t('settlement.orderNoHint'),
        onClose: () => {
          router.push({ path: "/index" });
        }
      });
    }
  })
}
watch(payType, () => { //监听支付方式
  fnGetOrderInfo(true);
})
watch(fsType, () => { //监听支付方式 - 小标签
  fnGetOrderInfo(true);
})
watch(deliveryWayObj, () => { //监听运输方式
  fnGetOrderInfo(true);
}, { deep: true })
const couponVal = ref('' as any);
const fnCouponVal = (val: any = '') => {
  couponVal.value = val || '';
}
const ruleFlag = ref([] as any);
const fnRuleFlag = (val: any = '') => {
  ruleFlag.value = val || '';
}
const fnSubmit = () => {
  // 判断地址是否填写
  if(!addressItem.value?.id) {
    Toast({
      className: 'hierarchy',
      type: 'fail',
      message: t('settlement.addressHint')
    });
    return;
  }
  Toast.loading({
    className: 'hierarchy',
    duration: 0,
    forbidClick: true,
  });
  // 备注
  let remark = '';
  if(remarkFrom.value) {
    remark += 'Voltage: ';
    remark += remarkFrom.value?.abcd1 + ',';
    remark += 'Electric Socket: ';
    remark += remarkFrom.value?.abcd2 + ',';
    remark += 'Package: ';
    remark += remarkFrom.value?.abcd3 + ',';
    remark += 'Other: ';
    remark += remarkFrom.value?.abcd4;
  }
  // 排序处理
  let sortNum = 0 as any;
  let productTempList = [] as any;
  productList.value?.forEach((item: any) => {
    if(item?.productId) {
      productTempList.push({
        sort: sortNum,
        productId: item?.productId
      });
      sortNum += 1;
    }
  });
  trackSettlementClick(couponVal.value || '', (route?.query?.pointexchangeFlag ? '1' : ''), (ruleFlag.value && ruleFlag.value?.length > 0 ? '1' : ''), remark, productTempList);
  getOrderInfoSubmit({
    reduceCode: couponVal.value || '',
    pointAreaFlag: route?.query?.pointexchangeFlag ? '1' : '',
    pointFlag: ruleFlag.value && ruleFlag.value?.length > 0 ? '1' : '',
    remark: remark,
    orderItemList: productTempList,
  }).then(res => {
    Toast.clear();
    Toast({
      className: 'hierarchy',
      type: 'success',
      message: proxy?.$commonTitObj?.common?.successOperationText || '',
      onClose: () => {
        router.push({ path: '/confirm', query: { id: res?.data[0] } })
      }
    });
  }).catch(() => {
    Toast.clear();
  })
}
// 手机号下拉框
const flagIconList = ref<FlagIconInfo[]>([]);
const fnGetFlagIconData = async () => {
  const { data } = await getFlagIconData();
  flagIconList.value = data || [];
}
// 获取默认地址
const fnGetDefaultAddress = async () => {
  Toast.loading({
    className: 'hierarchy',
    duration: 0,
    forbidClick: true
  });
  await getDefaultAddress().then(res => {
    Toast.clear();
    if(res?.data && res.data.id) {
      addressItem.value = res.data || {};
      let phoneNationObj = flagIconList.value.find(item => item.countryPhoneNumber == addressItem.value.countryPhonenumber);
      addressItem.value.countryPhonenumber = phoneNationObj?.countryPhoneNumber || "";
      addressItem.value.countryPhonenumberStr = phoneNationObj?.countryEnglishName || "";
    }
  }).catch(() => {
    Toast.clear();
  });
  await fnGetOrderInfo(false);
}
watch(() => dialogStore?.dialogParesParent, async (val) => {
  if(val?.flag) await fnGetDefaultAddress();
}, { deep: true })
//
const remarkFrom = ref({
  abcd1: '220V 50Hz',
  abcd2: 'American Standard',
  abcd3: 'Medwish',
  abcd4: ''
} as any);
const fnRemarkFrom = (obj?: any) => {
  if(obj) {
    remarkFrom.value = obj;
  }
}

onMounted(async () => {
  await fnGetFlagIconData();
  await fnGetDefaultAddress();
})
</script>

<style lang="scss" scoped>
.settlement {
  box-sizing: border-box;
  background-color: var(--theme-green);

  .select-radio {
    width: 20px !important;
    height: auto !important;
    border: 0 !important;

    .van-radio {
      display: block;
    }
  }

  .article-box {
    background-color: #f4f8fb;
    padding-bottom: 1.26rem;
    // height: calc(100vh - 1.26rem - 96px);
    border-radius: 0.49rem 0.49rem 0px 0px;
    overflow: hidden;

    // .article {
    //   height: 100%;
    //   overflow-y: auto;
    // }
  }

  .product-li {
    width: 100%;
    .info.info-box {
      width: calc(100% - 1.9rem);
    }
  }
}

.footer {
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.1) !important;
  position: fixed !important;
  bottom: calc(env(safe-area-inset-bottom) + 50px) !important;
  left: 0 !important;
  width: 100% !important;
  z-index: 9 !important;
  background-color: #fff;
  width: 100% !important;
  .pay-btn {
    width: 1.6rem !important;
  }
  .price-box {
    width: calc(100% - 1.9rem);
    overflow: hidden;
    .save {
      text-align: left !important;
    }
  }
}

//
.article {
  position: relative;
  background: #f4f8fb;
  padding: 0.4rem 0.21rem 0.21rem;
  z-index: 1;
}

.article .common-title {
  font-weight: bold;
  font-size: 0.37rem;
  color: #000000;
  line-height: 0.43rem;
  padding-bottom: 0.21rem;
  margin-left: 0.21rem;
}

.article .address {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fff;
  border-radius: 0.14rem;
  padding: 0.21rem;
  margin-bottom: 0.21rem;
  position: relative;

  &::before {
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    height: 2px;
    background: repeating-linear-gradient(-45deg, var(--van-warning-color) 0, var(--van-warning-color) 20%, transparent 0, transparent 25%, var(--van-primary-color) 0, var(--van-primary-color) 45%, transparent 0, transparent 50%);
    background-size: 80px;
    content: "";
  }
}

.article .address .address-left {
  display: flex;
}

.article .address-img {
  width: 0.42rem;
  height: 0.42rem;
  margin-right: 0.07rem;
}

.article .address-info {
  font-size: 0.21rem;
  color: #666666;
  line-height: 0.25rem;
}

.article .address-info .name {
  font-size: 0.24rem;
  font-weight: bold;
  color: #000000;
  line-height: 0.29rem;
  margin-right: 0.14rem;
  margin-bottom: 0.21rem;
  margin-top: 0.08rem;
}

.article .address-info .tel {
  color: #666;
  margin-left: 0.14rem;
  font-size: 0.21rem;
  font-weight: 400;
}

.article .address-info .address-detail {
  margin-bottom: 0.14rem;
}

.article .address-detail {
  font-size: 0.21rem;
  color: #666666;
  line-height: 0.25rem;
}

.article .arrow-right {
  position: relative;
  padding-right: 0.14rem;
  display: flex;
  align-items: center;
}

.arrow-right::before {
  content: "";
  width: 0.17rem;
  height: 0.17rem;
  display: inline-block;
  border-right: 0.04rem solid #ddd;
  border-top: 0.04rem solid #ddd;
  -webkit-transform: rotate(45deg);
  transform: rotate(45deg);
}

.article .content {
  background: #fff;
  border-radius: 0.14rem;
  padding: 0.21rem;
}

.article .content .common-title {
  font-size: 0.28rem;
  color: #000000;
  margin-left: 0;
}

.shipping {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.21rem;
}

.shipping .shipping-li {
  padding: 0.09rem 0.12rem 0.18rem;
  box-sizing: border-box;
  width: calc(33.33% - 0.14rem);
  border-radius: 0.07rem;
  border: 1px dotted #008016;
  text-align: center;
  font-size: 0;
}

.shipping .shipping-li.active {
  background: rgba(0, 128, 22, 0.1);
}

.shipping .shipping-li .img {
  width: 0.63rem;
  height: 0.63rem;
}

.shipping .shipping-li .main-title {
  font-size: 0.16rem;
  color: #008016;
  /* word-break: break-word; */
}

.shipping .shipping-li .sub-title {
  margin-top: 0.03rem;
  font-size: 0.16rem;
  color: #666666;
  line-height: 0.2rem;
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

.article .payment {
  margin-bottom: 0.21rem;
}

.article .payment-li {
  display: flex;
  padding: 0.28rem 0.14rem;
  font-size: 0.21rem;
  color: #000000;
  /* line-height: 0.25rem; */
  border-bottom: 0.01rem solid #ddd;
  /* align-items: center; */
}

.article .payment-li .select-radio {
  margin-right: 0.23rem;
  display: inline-block;
  margin-top: 0.02rem;
}

.article .payment-li .img {
  width: 0.73rem;
  height: 0.42rem;
}

.article .payment-li .img.big {
  width: 0.58rem;
  height: 0.52rem;
}

.article .payment-li .right-top {
  text-transform: capitalize;
  display: flex;
  /* margin-top: 0.07rem; */
  align-items: center;
}

.article .payment-li .main-title {
  font-size: 0.21rem;
  color: #000000;
  line-height: 0.25rem;
  margin-left: 0.21rem;
}

.article .payment-li .main-title .sub-title {
  font-size: 0.17rem;
  color: #666666;
  line-height: 0.2rem;
  margin-top: 0.03rem;
}

.article .payment-li .right-bottom .select-radio {
  margin-top: 0;
}

.article .payment-li .bottom-li {
  display: flex;
  align-items: center;
  margin-top: 0.14rem;
  font-size: 0.21rem;
  color: #000000;
  line-height: 0.25rem;
}

.article .product-li {
  position: relative;
  padding: 0.21rem;
  display: flex;
  border-bottom: 0.01rem solid #ddd;
}

.article .product-li .img {
  width: 1.67rem;
  height: 1.67rem;
  margin-right: 0.21rem;

  img {
    display: block;
  }
}

.article .product-li .info {
  font-size: 0.21rem;
}

.article .product-li .main-title {
  color: #0b1527;
  line-height: 0.24rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 0.14rem;
  font-weight: bold;
}

.article .product-li .sub-title {
  color: #999999;
  line-height: 0.28rem;
  margin-bottom: 0.21rem;
}

.article .product-li .sub-title .split {
  display: inline-block;
  width: 0.02rem;
  height: 0.21rem;
  background: #999999;
  margin: 0 0.14rem;
}

.article .product-li .price {
  font-weight: bold;
  font-size: 0.35rem;
  color: #000000;
  line-height: 0.41rem;
}


.footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #ffffff;
  padding: 0.21rem 0.35rem;

  box-shadow: 0px -3 0.17rem 0px rgba(0, 0, 0, 0.09);
  display: flex;
  font-size: 0.21rem;
  color: #0b1527;
  line-height: 0.31rem;
}

.footer .select-radio {
  margin-top: 0;
  margin-right: 0.14rem;
}

.footer .price {
  font-weight: bold;
  font-size: 0.28rem;
  color: #f86339;
  line-height: 0.41rem;
  text-align: left;
  margin-left: 0.07rem;
}

.footer .save {
  margin-top: 0.03rem;
  text-align: right;
  font-size: 0.21rem;
  color: #f86339;
  line-height: 0.25rem;
  font-weight: bold;
}

.footer .pay-btn {
  width: 4.08rem;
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
// 公共
.settlement-title {
  font-weight: bold;
  font-size: 0.28rem;
  line-height: 1.6;
  color: #000000;

}
.cart-del-btn {
  cursor: pointer;
  position: absolute;
  top: -20px;
  right: 0;
  font-size: 12px;
  line-height: 20px;
  color: var(--theme-green);
}
</style>
