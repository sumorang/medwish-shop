<template>
  <div class="confirm">
    <NavBarView :title="$t('orderConfirm.titleNavStr')" leftUrl="/order"></NavBarView>
    <div class="article-box">
      <div class="article">
        <div class="confirm-box">
          <el-row :gutter="0">
            <el-col :span="24">
              <div class="cursor confirm-item across">
                <h3>{{ $t('orderCom.orderIdStr') }}</h3>
                <p v-if="productObj?.orderCode" @click="copyText(productObj?.orderCode)">
                  {{ productObj?.orderCode || '' }}
                  <el-icon style="margin-left: 5px;transform: translateY(2px);"><DocumentCopy /></el-icon>
                </p>
              </div>
            </el-col>
            <el-col :span="24">
              <div class="cursor confirm-item across">
                <h3>{{ $t('orderCom.createTimeStr') }}</h3>
                <p>{{ productObj?.createTime }}</p>
              </div>
            </el-col>
            <el-col :span="24">
              <div class="cursor confirm-item across">
                <h3>{{ $t('orderCom.orderStatusStr') }}</h3>
                <p>{{ proxy?.selectDictLabel(shop_order_status, productObj?.status) }}</p>
              </div>
            </el-col>
            <el-col :span="24">
              <div class="cursor confirm-item across">
                <h3>Contact Name</h3>
                <p>{{ productObj?.consignee }}</p>
              </div>
            </el-col>
            <el-col :span="24">
              <div class="cursor confirm-item across">
                <h3>Address</h3>
                <p>{{ productObj?.userAddr }}</p>
              </div>
            </el-col>
            <el-col :span="24">
              <div class="cursor confirm-item across">
                <h3>phone</h3>
                <p>{{ productObj?.mobile }}</p>
              </div>
            </el-col>
            <el-col :span="24">
              <div class="cursor confirm-item across">
                <h3>port</h3>
                <p>{{ productObj?.port }}</p>
              </div>
            </el-col>
            <el-col :span="24">
              <div class="cursor confirm-item across">
                <h3>{{ $t('orderCom.shippingTitStr') }}</h3>
                <p>{{ productObj?.dvyTypeLabel }}</p>
              </div>
            </el-col>
            <el-col :span="24">
              <div class="cursor confirm-item across">
                <h3>Remark</h3>
                <p style="text-align: right;">{{ productObj?.remark || '' }}</p>
              </div>
            </el-col>
            <el-col :span="24">
              <div class="cursor confirm-item across">
                <h3>{{ $t('orderCom.paymentTitStr') }}</h3>
                <p @click.stop="dialogBankVisible = true">
                  {{ productObj?.payTypeLabel || '-' }}
                  <van-icon name="arrow" />
                </p>
              </div>
            </el-col>
            <!-- 之前物流不显示 -->
            <!-- <el-col :span="24" v-if="productObj?.materialFlowObj?.abcd2">
              <div class="cursor confirm-item across">
                <h3>{{ $t('orderCom.materialFlowStr') }}</h3>
                <p @click.stop="dialogMaterialFlowVisible = true">
                  {{ productObj?.materialFlowObj?.abcd2 || '-' }}
                  <van-icon name="arrow" />
                </p>
              </div>
            </el-col> -->
            <el-col :span="24">
              <div class="cursor confirm-item across">
                <h3>{{ $t('orderCom.grandTotalStr') }}</h3>
                <p
                  class="notranslate"
                  @click.stop="() => { pricePopupShow = true; copyText(((parseFloat(productObj?.realTotalPrice) || 0) / 100).toFixed(2)) }"
                >
                  {{ productObj?.realTotalPrice ? proxy?.fnComCurrency(productObj?.realTotalPrice).divide(100).format() : '0' }}
                  <el-icon style="margin-left: 5px;transform: translateY(2px);margin-right: 5px;"><DocumentCopy /></el-icon>
                  <van-icon name="arrow" />
                </p>
              </div>
            </el-col>
            <el-col :span="24" v-if="productObj?.receiptFileUrl">
              <div class="cursor confirm-item" style="text-align: left;">
                <h3>{{ $t('orderCom.bankReceiptStr') }}</h3>
                <div class="file-info-item">
                  <div
                    class="file-item"
                    v-for="(itemTwo, indexTwo) in productObj?.receiptFileUrl.split(',') || []"
                    :key="indexTwo"
                    @click="fnGoUrl(itemTwo)"
                  >
                    <i class="icon-shop icon-shop-certificate"></i>
                    {{ 'proof' + (parseFloat(indexTwo + '') + 1) }}
                  </div>
                </div>
                <!-- <div
                  style="float: left;margin-right: 8px;margin-bottom: 8px;"
                  v-for="(item, index) in productObj?.receiptFileUrl.split(',') || []"
                  :key="index"
                >
                  <imagePreview :width="80" :height="80" :src="item" :preview-src-list="[ item ]" fit="contain" />
                </div> -->
              </div>
            </el-col>
            <el-col :span="24" v-if="productObj?.inspectionImgUrl">
              <div class="cursor confirm-item" style="text-align: left;">
                <h3>Inspection Drawing</h3>
                <!-- <div
                  style="float: left;margin-right: 8px;margin-bottom: 8px;"
                  v-for="(item, index) in productObj?.inspectionImgUrl.split(',') || []"
                  :key="index"
                >
                  <imagePreview :width="80" :height="80" :src="item" :preview-src-list="[ item ]" fit="contain" />
                </div> -->
                <div class="file-info-item">
                  <div
                    class="file-item"
                    v-for="(itemTwo, indexTwo) in productObj?.inspectionImgUrl.split(',') || []"
                    :key="indexTwo"
                    @click="fnGoUrl(itemTwo)"
                  >
                    <i class="icon-shop icon-shop-certificate"></i>
                    {{ 'file' + (parseFloat(indexTwo + '') + 1) }}
                  </div>
                </div>
              </div>
            </el-col>
            <el-col :span="24" v-if="productObj?.deliveryImgUrl">
              <div class="cursor confirm-item" style="text-align: left;">
                <h3>Proof Of Delivery</h3>
                <div class="file-info-item">
                  <div
                    class="file-item"
                    v-for="(itemTwo, indexTwo) in productObj?.deliveryImgUrl.split(',') || []"
                    :key="indexTwo"
                    @click="fnGoUrl(itemTwo)"
                  >
                    <i class="icon-shop icon-shop-certificate"></i>
                    {{ 'file' + (parseFloat(indexTwo + '') + 1) }}
                  </div>
                </div>
              </div>
            </el-col>
            <!-- 运费提示，暂不显示 -->
            <!-- <el-col :span="24" v-if="productObj?.status == 7 && productObj?.deliveryWayObj?.info">
              <div class="cursor confirm-item across">
                <p style="color: #1890ff;">{{ productObj?.deliveryWayObj?.info }}</p>
              </div>
            </el-col> -->
            <el-col :span="24" v-if="productObj?.payType == 10">
              <div class="cursor confirm-item across">
                <h3>
                  Payment Status
                  <van-icon
                    @click.stop="fnGetPayStatus(productObj, true)"
                    v-if="productObj?.isPayed != 1"
                    style="cursor: pointer;margin-left: 3px;color: #008016;"
                    name="replay"
                  />
                </h3>
                <p>
                  {{ productObj?.isPayed == 1 ? 'Paid' : 'Unpaid' }}
                </p>
              </div>
            </el-col>
          </el-row>
        </div>

        <div class="confirm-box" style="padding-left: 0.2rem; padding-right: 0.2rem;">
          <div class="common-title">{{ $t('orderCom.productListTitStr') }}</div>
          <div class="product">
            <div class="product-li" v-for="item in productList" :key="item.orderItemId" @click="fnProductDetailClick(item)">
              <div class="img">
                <imageCom :src="item?.pic" :resizeFlag="[ 170 ]" :srcList="[]" fit="contain" :lazy="true" :watermarkFlag="true" />
              </div>
              <div class="info info-box">
                <div class="main-title">{{ item?.productName }}</div>
                <div class="text-uniline sub-title">
                  {{ item?.productModel }}
                  <span class="split"></span>
                  QTY:{{ item?.count || '' }}
                </div>
                <div class="text-uniline price notranslate">{{ item?.price ? proxy?.fnComCurrency(item?.price).divide(100).format() : '0' }}</div>
                <div class="text-uniline selection-detail notranslate" style="margin-top: 5px;">
                  <span v-for="itemTwo in item?.productSelectionVoList || []" :key="itemTwo?.id">
                    {{ itemTwo?.selectionKey }}: {{ itemTwo?.selectionValue}}
                    {{ itemTwo?.selectionPrice ? `(${ proxy?.fnComCurrency(itemTwo?.selectionPrice).divide(100).format() })` : '' }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- 按钮 -->
        <div class="btn-box com-vanform-btn-box" style="padding-left: 0; padding-right: 0;">
          <!-- 只要未支付状态都可以线下支付 -->
          <div class="btn-div" v-if="productObj?.status == 1">
            <van-uploader
              :max-size="314572800"
              accept="image/*,application/pdf"
              :max-count="1"
              :preview-full-image="false"
              :deletable="false"
              :before-read="fnFileBeforeRead"
              :after-read="(file) => fnFileAfterRead(file, productObj)"
              @oversize="fnFileOversize"
            >
              <van-button class="com-van-btn round-four" style="width: calc(100vw - 0.42rem);" type="primary" size="normal" icon="plus">
                {{ $t("common.bankReceiptStr") }}
              </van-button>
            </van-uploader>
          </div>
          <!-- 只要未支付状态并且支付方式为paypal的4、7、10都可以在线支付 -->
          <div class="btn-div" v-if="productObj?.status == 1 && (productObj?.payType == 4 || productObj?.payType == 7)">
            <van-button class="com-van-btn round-four" style="width: 100%;" type="primary" size="normal" @click.prevent="fnPay">
              {{ $t('common.payNowStr') }}
            </van-button>
          </div>
          <div class="btn-div" v-if="productObj?.status == 1 && productObj?.isPayed != 1 && productObj?.payType == 10">
            <van-button class="com-van-btn round-four" style="width: 100%;" type="primary" size="normal" @click.prevent="fnPay">
              {{ $t('common.payNowStr') }}
            </van-button>
          </div>
          <!-- 只要未支付状态并且支付方式为paypal的8都可以本地在线支付 -->
          <div class="btn-div" v-if="productObj?.status == 1 && productObj?.payType == 8">
            <van-button class="com-van-btn round-four" style="width: 100%;" type="primary" size="normal" @click.prevent="fnPayLocalCurrency">
              {{ $t('common.payNowStr') }}
            </van-button>
          </div>
          <!-- 只要未支付状态并且支付方式为paypal的9都可以信用卡在线支付，exPayWay不为空 -->
          <div class="btn-div" v-if="productObj?.status == 1 && productObj?.payType == 9">
            <van-button class="com-van-btn round-four" style="width: 100%;" type="primary" size="normal" @click.prevent="fnPayCreditCard">
              {{ $t('common.payNowStr') }}
            </van-button>
          </div>
          <!-- 只要状态为7，提示运费 -->
          <div class="btn-div" v-if="productObj?.status == 7">
            <van-button class="com-van-btn round-four" style="width: 100%;" type="primary" size="normal" @click.prevent="fnPayShipping">
              {{ $t('common.payNowStr') }}
            </van-button>
          </div>
          <!-- 售后 -->
          <div class="btn-div" v-if="productObj?.status == 5">
            <van-button class="com-van-btn round-four" style="width: 100%;" type="primary" size="normal" @click.stop="fnDialogAfterSale(productObj)">
              {{ $t('common.applyAfterSaleStr') }}
            </van-button>
          </div>
          <!-- 物流 -->
          <div class="btn-div" v-if="productObj?.bookingOrderList && productObj?.bookingOrderList?.length > 0">
            <van-button
              @click.stop="() => {
                let routeData = router.resolve({ path: '/track', query: { id: productObj?.orderId } });
                proxy?.fnOpenRoute(routeData);
              }"
              class="com-van-btn round-four"
              style="width: 100%;"
              type="primary"
              size="normal"
            >
              Track Order
            </van-button>
          </div>
          <!-- 确认收货 -->
          <div class="btn-div" v-if="productObj?.status == 3">
            <van-button
              class="com-van-btn round-four"
              style="width: 100%;"
              type="primary"
              size="normal"
              @click.stop="fnConfirmDelivery(productObj?.orderId)"
            >
              {{ $t('common.confirmDeliveryStr') }}
            </van-button>
          </div>
          <!-- 再来一单 -->
          <div class="btn-div">
            <van-button @click.stop="fnDialogCart(productObj)" class="com-van-btn round-four" style="width: 100%;" type="primary" size="normal">
              {{ $t('common.rebuyStr') }}
            </van-button>
          </div>
          <div class="btn-div">
            <van-button
              class="com-van-btn round-four"
              style="width: 100%;"
              type="primary"
              size="normal"
              @click.stop="() => {
                trackWhatsAppClick(productObj?.orderId || ''); // 埋点 - WhatsApp点击
                fnGoUrl(proxy?.comLinkOutObj[0]?.dictValue)
              }"
            >
              {{ $t('common.customerServiceStr') }}
            </van-button>
          </div>
          <div class="btn-div">
            <van-button class="com-van-btn round-four" style="width: 100%;" type="primary" size="normal" @click.stop="fnDownload">
              {{ $t('common.downloadStr') }}
            </van-button>
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- 价格弹出层 - 伪弹框 -->
  <van-popup v-model:show="pricePopupShow" round position="bottom" :safe-area-inset-bottom="true">
    <div class="com-price-popup-box" style="min-height: 68vh;">
      <div class="popup-title">Detail of amount</div>
      <div class="com-price-popup-cont">
        <el-row :gutter="0">
          <el-col :span="24">
            <div class="cursor confirm-item across">
              <h3>{{ $t('orderCom.partsPriceStr') }}</h3>
              <p class="notranslate">{{ proxy?.fnComCurrency(productObj?.totalSelectionPrice || 0).divide(100).format() }}</p>
            </div>
          </el-col>
          <el-col :span="24">
            <div class="cursor confirm-item across">
              <h3>{{ $t('orderCom.subtotalStr') }}</h3>
              <p class="notranslate">{{ proxy?.fnComCurrency(productObj?.subtotal || 0).divide(100).format() }}</p>
            </div>
          </el-col>
          <el-col :span="24">
            <div class="cursor confirm-item across">
              <h3>{{ $t('orderCom.shippingStr') }}</h3>
              <p v-if="productObj?.status == 7">{{ productObj?.deliveryWayObj?.shipping || '-' }}</p>
              <p class="notranslate" v-else>{{ proxy?.fnComCurrency(productObj?.shipping || 0).divide(100).format() }}</p>
            </div>
          </el-col>
          <el-col :span="24" v-if="productObj?.pointFlag">
            <div class="cursor confirm-item across">
              <h3>Points</h3>
              <p class="notranslate">
                -
                {{
                    proxy?.fnComCurrency(productObj?.usePoint || 0).format({ 
                      symbol: '', // 不显示单位
                      precision: 0, // 保留两位小数
                      formatWithSymbol: false, // 不显示货币符号
                      decimal: '.', // 小数点
                      thousand: ',' // 千位分隔符
                    })
                }}
              </p>
            </div>
          </el-col>
          <template v-if="productObj?.pointAreaFlag">
            <el-col :span="24">
              <div class="cursor confirm-item across">
                <h3>Points</h3>
                <p class="notranslate">
                  -
                  {{
                    proxy?.fnComCurrency(productObj?.usePoint || 0).format({ 
                      symbol: '', // 不显示单位
                      precision: 0, // 保留两位小数
                      formatWithSymbol: false, // 不显示货币符号
                      decimal: '.', // 小数点
                      thousand: ',' // 千位分隔符
                    })
                  }}
                </p>
              </div>
            </el-col>
          </template>
          <template v-else>
            <el-col :span="24" v-if="productObj?.reducePrice">
              <div class="cursor confirm-item across">
                <h3><!-- CMEF 2025 -->Coupon</h3>
                <p class="notranslate">-{{ proxy?.fnComCurrency(productObj?.reducePrice || 0).divide(100).format() }}</p>
              </div>
            </el-col>
          </template>
          <el-col :span="24">
            <div class="cursor confirm-item across">
              <h3>{{ $t('orderCom.grandTotalStr') }}</h3>
              <p class="notranslate" @click="copyText(((parseFloat(productObj?.realTotalPrice) || 0) / 100).toFixed(2))">
                {{ proxy?.fnComCurrency(productObj?.realTotalPrice || 0).divide(100).format() }}
                <el-icon style="margin-left: 5px;transform: translateY(2px);"><DocumentCopy /></el-icon>
              </p>
            </div>
          </el-col>
          <el-col :span="24" v-if="productObj?.discount && productObj?.discount != 1">
            <div class="cursor confirm-item across">
              <h3>Discount</h3>
              <p>{{ (parseFloat(productObj?.discount) * 100).toFixed(2) }}%</p>
            </div>
          </el-col>
        </el-row>
      </div>
      <div class="btn-box com-price-popup-btn">
        <van-button class="com-van-btn" round style="width: 100%;" type="primary" size="small" @click="pricePopupShow = false">
          {{ proxy?.$commonTitObj?.common?.confirmText || '' }}
        </van-button>
      </div>
    </div>
  </van-popup>
  <!-- 银行信息弹出层 - 伪弹框 -->
  <van-popup v-model:show="dialogBankVisible" round position="bottom" :safe-area-inset-bottom="true">
    <BankInfoView popupTitle="Bank Information" @fnCloseDialog="dialogBankVisible = false"></BankInfoView>
  </van-popup>
  <!-- 物流信息 - 伪弹框 -->
  <!-- :popupTitle="`${ $t("orderCom.materialFlowStr") }`" -->
  <van-popup v-model:show="dialogMaterialFlowVisible" round position="bottom" :safe-area-inset-bottom="true">
    <MaterialFlowView :activitiesObj="productObj?.materialFlowObj || {}" @fnCloseDialog="dialogMaterialFlowVisible = false"></MaterialFlowView>
  </van-popup>
</template>

<script setup lang="ts">
import moment from "moment";
import { Toast, Dialog } from "vant";
import { useI18n } from 'vue-i18n';
const { t } = useI18n();
import { trackWhatsAppClick } from "@/utils/track";
import { copyText } from "@/utils/index";
import { getOrderInfoPay, getOrderInfoPayCreditCard, listsalesorderMaterialFlow, orderPay, orderPayCreditCard, orderDownload, uploadFile, uploadReceipt, confirmDelivery } from '@/api/shop/common';
import { blobValidate } from '@/utils/ruoyi';
import { fnGetDeliveryWay } from '@/api/dict';
import FileSaver from 'file-saver';
import NavBarView from "@/views/common/wrap/navBar.vue";
import AfterSaleEdit from "@/views/shop/wrap/afterSale/edit.vue";
import BankInfoView from "@/views/shop/adapt/bankInfo.vue";
import MaterialFlowView from "@/views/shop/adapt/materialFlow.vue";
import useDialogStore from '@/store/modules/dialog';
const dialogStore = useDialogStore();
import { useProductDetailClick } from '@/composables/useProductDetailPageturns';
const { fnProductDetailClick } = useProductDetailClick();
const route = useRoute();
const router = useRouter();
//
const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
const { shop_order_status } = toRefs<any>(proxy?.useDict("shop_order_status"));
//
const deliveryWayList = ref<Array<any>>([]);
deliveryWayList.value = fnGetDeliveryWay();
const pricePopupShow = ref(false);
const dialogBankVisible = ref(false);
const dialogMaterialFlowVisible = ref(false);
// 详情信息
const productObj = ref({} as any);
const productList = ref([] as any);
const fnGetOrderInfoPay = (id) => {
  if(!id) return;
  getOrderInfoPay({ orderId: id }).then(res => {
    let deliveryWayObj = deliveryWayList.value?.find(item => item?.value == res?.data?.dvyType);
    productObj.value = {
      ...res?.data,
      deliveryWayObj: deliveryWayObj || {},
      materialFlowObj: {},
    };
    productList.value = res?.data?.orderItemList || [];
    fnGetOrderInfoMaterialFlow(id);
    fnGetPayStatus(productObj.value);
  })
}
fnGetOrderInfoPay(route?.query?.id);
// 详情信息 - 物流
const fnGetOrderInfoMaterialFlow = (id) => {
  if(!id) return;
  listsalesorderMaterialFlow({
    pageNum: 1,
    pageSize: 999999,
    type: 1,
    orderId: id,
  }).then(res => {
    let objNew = {} as any;
    if(res?.rows && res?.rows?.length > 0) {
      objNew.abcd1 = res?.rows[0]?.company || '';
      objNew.abcd2 = res?.rows[0]?.dvyNo || '';
      objNew.draggableListKey1 = res?.rows || [];
    }
    productObj.value.materialFlowObj = { ...objNew || {} };
  })
}
// 详情信息 - 信用卡支付 - 获取状态
const fnGetPayStatus = async (item: any = {}, flag: any = false) => {
  if(item?.payType == 10 && item?.isPayed != 1 && (item?.payInfoList && item?.payInfoList?.length > 0 && item?.payInfoList[0]?.payId)) {
    const res = await getOrderInfoPayCreditCard(item?.payInfoList[0]?.payId) as any;
    if(res?.data?.paid) {
      item.isPayed = 1;
      return 1;
    } else {
      return 0;
    }
  } else {
    if(flag) {
      Toast({
        className: 'hierarchy',
        message: 'Confirm if payment is completed?'
      });
    }
    return 0;
  }
}
// 下载报价单
const fnDownload = () => {
  Toast.loading({
    className: 'hierarchy',
    duration: 0,
    forbidClick: true,
    // message: "loading...",
  });
  orderDownload({ orderId: route?.query?.id }).then((res: any) => {
    Toast.clear();
    const isBlob = blobValidate(res);
    if (isBlob) {
      const blob = new Blob([res], { type: 'application/octet-stream' });
      let dateStr = moment().format("YYYYMMDDHHmmss");
      FileSaver.saveAs(blob, `${dateStr}.xlsx`);
    } else {
      Toast({
        className: 'hierarchy',
        type: 'fail',
        message: proxy?.$commonTitObj?.common?.failOperationText || ''
      });
    }
    let resDown = setTimeout(() => {
      if(resDown) clearTimeout(resDown);
      fnGetOrderInfoPay(route?.query?.id);
    }, 1000);
  }).catch(() => {
    Toast.clear();
  })
}
// 支付
const fnPay = () => {
  if(!route?.query?.id) return;
  if(!(productObj.value?.payType && (productObj.value?.payType == 4 || productObj.value?.payType == 7 || productObj.value?.payType == 10))) {
    Toast({
      className: 'hierarchy',
      message: t('orderConfirm.payTypeHint')
    });
    return;
  }
  Dialog.confirm({
    title: ' ',
    message: t('orderConfirm.payHint'),
    confirmButtonText: proxy?.$commonTitObj?.common?.confirmText || '',
    cancelButtonText: proxy?.$commonTitObj?.common?.cancelText || '',
  }).then(async () => {
    // 支付接口
    Toast.loading({
      className: 'hierarchy',
      duration: 0,
      forbidClick: true,
      // message: "loading...",
    });
    if(productObj.value?.payType == 10) { // 信用卡支付
      if(productObj.value?.isPayed == 1) {
        Toast.clear();
        Toast({
          className: 'hierarchy',
          message: 'Order already paid. Do not retry!',
        });
        return;
      }
      const payStatus = await fnGetPayStatus(productObj.value) as any;
      if(payStatus == 1) {
        Toast.clear();
        Toast({
          className: 'hierarchy',
          message: 'Order already paid. Do not retry!',
        });
        return;
      }
      // 以上是判断是否支付
      await orderPayCreditCard({ orderIds: [productObj.value?.orderId], payType: productObj.value?.payType }).then(res => {
        Toast.clear();
        if(res?.data) {
          window.location.href = res?.data;
        } else if(res?.msg) {
          window.location.href = res?.msg;
        } else {
          router.push({ path: '/pay', query: { id: productObj.value?.orderId, status: '0' } });
        }
      }).catch(() => {
        Toast.clear();
        router.push({ path: '/pay', query: { id: productObj.value?.orderId, status: '0' } });
      });
    } else {
      await orderPay({ orderIds: [route?.query?.id], payType: productObj.value?.payType }).then(res => {
        Toast.clear();
        if(res?.msg) {
          window.location.href = res?.msg;
          // router.push({ path: '/pay', query: { id: route?.query?.id, status: '1' } });
        } else {
          router.push({ path: '/pay', query: { id: route?.query?.id, status: '0' } });
        }
      }).catch(() => {
        Toast.clear();
        router.push({ path: '/pay', query: { id: route?.query?.id, status: '0' } });
      });
    }
  })
}
const fnPayLocalCurrency = () => {
  if(!route?.query?.id) return;
  if(!(productObj.value?.payType && productObj.value?.payType == 8)) {
    Toast({
      className: 'hierarchy',
      message: t('orderConfirm.payTypeHint')
    });
    return;
  }
  Dialog.confirm({
    title: ' ',
    message: t('orderConfirm.payHint'),
    confirmButtonText: proxy?.$commonTitObj?.common?.confirmText || '',
    cancelButtonText: proxy?.$commonTitObj?.common?.cancelText || '',
  }).then(async () => {
    window.open('https://www.xtransfer.com/cashier/purchase-order/@mylink/80da579cd614435b9e9c6a0105ebd6cc');
  })
}
const fnPayCreditCard = () => {
  if(!route?.query?.id) return;
  if(!productObj.value?.exPayWay) {
    Toast({
      className: 'hierarchy',
      message : 'Generating payment link... Please wait!',
      duration: 15000,
      overlay: true,
      closeOnClickOverlay: true
    });
    return;
  }
  if(!(productObj.value?.payType && productObj.value?.payType == 9)) {
    Toast({
      className: 'hierarchy',
      message: t('orderConfirm.payTypeHint')
    });
    return;
  }
  Dialog.confirm({
    title: ' ',
    message: t('orderConfirm.payHint'),
    confirmButtonText: proxy?.$commonTitObj?.common?.confirmText || '',
    cancelButtonText: proxy?.$commonTitObj?.common?.cancelText || '',
  }).then(async () => {
    window.open(productObj.value?.exPayWay);
  })
}
const fnPayShipping = () => {
  if(!route?.query?.id) return;
  Toast({
    className: 'hierarchy',
    message : productObj.value?.deliveryWayObj?.info || 'Shipping cost will added within 12hours',
    duration: 15000,
    overlay: true,
    closeOnClickOverlay: true
  });
}
// 确认收货
const fnConfirmDelivery = (id) => {
  if(!id) return;
  confirmDelivery(id).then(() => {
    Toast({
      className: 'hierarchy',
      type: 'success',
      message: proxy?.$commonTitObj?.common?.successOperationText || '',
      onClose: () => {
        fnGetOrderInfoPay(route?.query?.id);
      }
    });
  })
}
// 跳转
const fnGoUrl = (url) => {
  if (url) window.open(url, '_blank')
}
// 售后
const fnDialogAfterSale = (item: any) => {
  if(item?.orderId && item?.piNo) {
    dialogStore.openDialog({
      title: "After-Sale Service",
      class: "com-dialog-box com-dialog-title com-dialog-pull gray",
      router: "afterSaleEditView",
      width: "900px",
      pares: {
        afterSaleObj: item || {}
      }
    });
  }else if (!item?.piNo) {
    Toast({
      className: 'hierarchy',
      message: '"Download quotation" then You can see the PI.NO'
    })
  }
}
// 上传水单
const fnFileBeforeRead = (file: any) => { // 文件读取完成之前
  if (file.length > 1) {
    Toast({
      className: 'hierarchy',
      message: proxy?.$commonTitObj?.common?.fileAstrictHint || ''
    })
    return false;
  }
  // 文件限制校验
  let type = file.type || '';
  if(!(type && (type.split("/")[0] === "image" || type == "application/pdf"))) {
    Toast({
      className: 'hierarchy',
      message: proxy?.$commonTitObj?.common?.fileFormatAstrictHint || ''
    })
    return false;
  }
  return true;
}
const fnFileAfterRead = async (file: any, item: any) => { // 文件读取完成之后
  Toast.loading({
    className: 'hierarchy',
    duration: 0,
    forbidClick: true,
    // message: "loading...",
  });
  // 文件上传接口
  let flag = false, resObj = {} as any;
  await uploadFile(file.file).then((res) => {
    if(res.data) {
      resObj = res.data || {};
    }
  });
  if(resObj?.url) {
    await uploadReceipt({
      orderId: item?.orderId,
      receiptFileUrl: item?.receiptFileUrl ? (item?.receiptFileUrl + ',' + resObj.url) : resObj.url
    }).then((res) => {
      Toast.clear();
      flag = true;
      fnGetOrderInfoPay(route?.query?.id);
    }).catch(() => {
      Toast.clear();
    })
  }
  Toast.clear();
  if(flag) {
    Toast({
      className: 'hierarchy',
      type: 'success',
      message: proxy?.$commonTitObj?.common?.fileSuccessTextHint || ''
    });
  }else {
    Toast({
      className: 'hierarchy',
      type: 'fail',
      message: proxy?.$commonTitObj?.common?.fileFailTextHint || ''
    });
  }
}
const fnFileOversize = () => { // 文件大小超出限制时
  Toast({
    className: 'hierarchy',
    message: proxy?.$commonTitObj?.common?.fileSizeAstrictHint || ''
  })
}
// 再来一单
const fnDialogCart = (item: any) => {
  if(!item?.orderId) return;
  dialogStore.openDialog({
    title: "Rebuy",
    class: "com-dialog-box com-dialog-title com-dialog-pull",
    router: "cartpacketView",
    width: "600px",
    pares: {
      id: item?.orderId
    }
  })
}
</script>

<style lang="scss" scoped>
:deep.confirm {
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
    // height: calc(100vh - 96px);
    border-radius: 0.49rem 0.49rem 0px 0px;
    overflow: hidden;
    // .article {
    //   height: 100%;
    //   overflow-y: auto;
    // }
  }
  .com-vanform-btn-box {
    .btn-div {
      margin-bottom: 10px;
      &:last-child {
        margin-bottom: 0;
      }
      &:nth-child(2n) {
        .com-van-btn {
          background-color: transparent !important;
          border-color: var(--theme-green) !important;
          color: var(--theme-green) !important;
          span {
            color: var(--theme-green) !important;
          }
        }
      }
    }
  }
  .product-li {
    width: 100%;
    .info.info-box {
      width: calc(100% - 1.9rem);
      overflow: hidden;
    }
  }
}
.article {
  position: relative;
  background: #f4f8fb;
  padding: 0.4rem 0.21rem 0.21rem;
  z-index: 1;
  .confirm-box {
    background: #FFFFFF;
    border-radius: 8px;
    padding: 0.42rem 0.1rem 0 0.1rem;
    width: 100%;
    height: auto;
    font-size: 12px;
    color: #666666;
    line-height: 1.2;
    text-align: left;
    margin-bottom: 10px;

  }
}
.confirm-item {
  display: inline-block;
  vertical-align: top;
  width: 100%;
  height: auto;
  text-align: center;
  padding: 10px 2px;
  h3 {
    color: #000000;
    margin-bottom: 7px;
    text-transform: capitalize;
  }
  &.across {
    display: inline-flex;
    justify-content: space-between;
    align-items: center;
    h3 {
      margin: 0;
      margin-right: 5px;
    }
  }
}
.product-li:last-child {
  border: 0 !important;
}
//
.common-title {
  font-weight: bold;
  font-size: 0.37rem;
  color: #000000;
  line-height: 0.43rem;
  padding-bottom: 0.21rem;
  margin-left: 0.21rem;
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
</style>
