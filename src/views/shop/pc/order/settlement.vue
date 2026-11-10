<template>
  <div class="settlement-pc">
    <div class="clearfix settlement-cont">
      <div class="title-box">Check Out</div>
      <div class="shopping-box">
        <!-- 地址 -->
        <div class="clearfix address" @click="fnDialogAddress">
          <div class="clearfix address-left">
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
              <div class="address-detail" style="margin-bottom: 0;">Please Write Your Reception Address</div>
            </div>
          </div>
          <div class="arrow-right">
            <van-icon name="arrow" />
          </div>
        </div>
        <!-- 产品 -->
        <div class="settlement-li-item">
          <div class="settlement-title">
            {{ $t("orderCom.productListTitStr") }}
          </div>
          <div class="order-list-box">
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
                <div class="dragClass clearfix product-li" style="cursor: pointer;">
                  <div class="img">
                    <imageCom
                      :src="element?.productMainImgUrl"
                      :resizeFlag="[ 120 ]"
                      :srcList="[]"
                      fit="contain"
                      :lazy="true"
                      :watermarkFlag="true"
                    />
                  </div>
                  <div class="info info-box">
                    <div class="text-uniline-two main-title">{{ element.productName }}</div>
                    <div class="text-uniline sub-title">{{ element?.productModel }}<span class="split"></span> QTY:{{ element.count || '' }}</div>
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
                    <div class="money-box">
                      <!-- 积分 - 钱 -->
                      <template v-if="route?.query?.pointexchangeFlag">
                        <div class="text-uniline price notranslate" v-if="element?.productPriceFee">
                          {{ 
                            proxy?.fnComCurrency(element?.productPriceFee).divide(5).format({ 
                              symbol: '', // 不显示单位
                              precision: 0, // 保留两位小数
                              formatWithSymbol: false, // 不显示货币符号
                              decimal: '.', // 小数点
                              thousand: ',' // 千位分隔符
                            })
                          }}
                        </div>
                      </template>
                      <template v-else>
                        <div class="text-uniline price notranslate">
                          {{ element?.productPriceFee ? proxy?.fnComCurrency(element?.productPriceFee).divide(100).format() : '0' }}
                        </div>
                      </template>
                      <!-- <div class="text-uniline save notranslate">
                        {{ itemTwo?.savePriceFee ? fnComCurrency(itemTwo?.savePriceFee).divide(100).format() : '0' }}
                      </div> -->
                    </div>
                  </div>
                </div>
              </template>
            </Draggable>
          </div>
        </div>
        <!-- 运输 -->
        <div class="settlement-li-item">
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
        <!-- 支付 -->
        <div class="settlement-li-item">
          <div class="settlement-title">{{ $t('orderCom.paymentTitStr') }}</div>
          <div class="payment-box">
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
                    <el-tooltip class="box-item" effect="dark" placement="top-start" v-if="item?.infoHtml">
                      <template #content><div style="max-width: 560px;" v-html="item?.infoHtml"></div></template>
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
      </div>
      <!-- 价格 -->
      <PriceAllView
        flag="settlement"
        :offsetFlag="false"
        :couponFlag="'pc'"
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
        // router.push({ path: '/confirm', query: { id: res?.data[0] } })
        router.push({ path: '/order' })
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
.settlement-pc {
  .settlement-cont {
    width: 1200px;
    max-width: 96%;
    margin: 0 auto;
    margin-bottom: 20px;
    padding-top: 30px;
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
.settlement-li-item {
  padding-top: 40px;
}
// 地址
.address {
  min-height: 99px;
  cursor: pointer;
  margin-top: 12px;
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: 8px;
  padding: 12px 20px;
  overflow: hidden;
  border: 1px solid #DDDDDD;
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
  .address-left {
    float: left;
    width: calc(100% - 40px);
    display: flex;
    align-items: center;
    .address-img {
      float: left;
      margin-right: 24px;
      width: 24px;
      height: auto;
    }
    .address-info {
      float: right;
      width: calc(100% - 32px);
      text-align: left;
      font-size: 12px;
      color: #666666;
      line-height: 14px;
      .name {
        font-weight: 600;
        font-size: 14px;
        color: #000000;
        line-height: 16px;
        margin-bottom: 12px;
      }
      .tel {
        font-size: 12px;
        color: #666666;
        line-height: 16px;
      }
      .address-detail {
        margin-bottom: 4px;
        &:last-child {
          margin-bottom: 12px;
        }
      }
    }
  }
  .arrow-right {
    float: right;
    width: 24px;
    i {
      font-size: 24px;
      color: #999999;
    }
  }
}
// 订单list
.order-list-box {
  padding-top: 12px;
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
.product-li{
  box-sizing: border-box;
  padding: 12px 24px;
  padding-right: 20px;
  border-bottom: 1px solid #DDDDDD;
  .img {
    float: left;
    width: 112px;
    height: 112px;
    img {
      height: 100%;
    }
  }
  .info-box {
    float: right;
    height: 112px;
    width: calc(100% - 136px);
    box-sizing: border-box;
    padding-right: 200px;
    position: relative;
    text-align: left;
    .main-title {
      margin-top: 5px;
      font-weight: 600;
      font-size: 20px;
      color: #666666;
      line-height: 23px;
      margin-bottom: 13px;
    }
    .sub-title {
      font-size: 16px;
      color: #999999;
      line-height: 19px;
    }
    .money-box {
      position: absolute;
      top: calc(50% - 12px);
      right: 0;
      width: 126px;
      text-align: right;
      font-size: 12px;
      color: #666666;
      line-height: 14px;
      .price {
        font-weight: bold;
        font-size: 20px;
        color: #666666;
        line-height: 23px;
        margin-bottom: 5px;
      }
    }
  }
}
// 运输
.shipping-box {
  padding-top: 20px;
}
.shipping-li {
  cursor: pointer;
  float: left;
  width: calc((100% - 24px) / 3);
  margin-right: 12px;
  height: 96px;
  box-sizing: border-box;
  border-radius: 4px;
  overflow: hidden;
  border: 1px dashed var(--theme-green);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  &:nth-child(3n) {
    margin-right: 0;
  }
  .img {
    width: auto;
    height: 36px;
  }
  .info {
    text-align: center;
    .main-title {
      font-size: 14px;
      color: var(--theme-green);
      line-height: 1.2;
    }
    .sub-title {
      font-size: 12px;
      color: #666666;
      line-height: 1.2;
    }
  }
  &.active {
    background: rgba(0,128,22,0.1);
  }
}
// 支付
.payment-box {
  padding-top: 8px;
  .payment-li {
    cursor: pointer;
    box-sizing: border-box;
    padding: 18px 24px;
    border-bottom: 1px solid #DDDDDD;
    display: flex;
    .select-radio {
      padding-top: 2px;
      margin-right: 13px;
    }
    .li-right {
      width: calc(100% - 35px);
    }
    .right-top {
      text-transform: capitalize;
      display: flex;
      align-items: center;
      .img {
        margin-right: 12px;
        width: 38px;
        img {
          height: 100%;
        }
      }
      .main-title {
        font-size: 12px;
        color: #000000;
        line-height: 14px;
        text-align: left;
      }
      .sub-title {
        font-size: 12px;
        color: #666666;
        line-height: 14px;
      }
    }
    .bottom-li {
      padding: 4px 0;
      display: flex;
      font-size: 12px;
      color: #000000;
      line-height: 24px;
      text-align: left;
    }
  }
}
// 公共
.settlement-title {
  font-weight: bold;
  font-size: 20px;
  color: #000000;
  line-height: 1.2;
  text-align: left;
}
</style>
