<template>
  <div class="order-pc">
    <div class="clearfix com-leftnav-cont">
      <div class="leftnav-box">
        <LeftNavView :navActive="1"></LeftNavView>
      </div>
      <div class="right-content" v-if="listArr && listArr.length > 0">
        <div class="search-order-box">
          <el-input
            v-model.trim="searchOrderVal"
            type="text"
            ref="searchValRef"
            size="large"
            auto-complete="off"
            placeholder="Please enter product name/order No."
            @keyup.enter="onSearchOrder()"
          >
            <template #suffix>
              <el-icon @click="onSearchOrder()" size="18" color="#666666">
                <Search />
              </el-icon>
            </template>
          </el-input>
        </div>
        <!-- 订单 -->
        <div class="order-list-box" v-for="(item, index) in listArr" :key="item?.orderId || index">
          <!-- 绿色头部 -->
          <div class="order-list-title" @click="item.detailFlag = !item?.detailFlag; item?.detailFlag && fnGetOrderInfoPay(item)">
            <div class="title-text">
              <el-row :gutter="10">
                <el-col :span="10">{{ $t("orderCom.orderIdStr") }}: {{ item?.orderCode || '' }}</el-col>
                <el-col :span="8">
                  {{ $t("orderCom.grandTotalStr") }}:
                  <span class="notranslate">
                    {{ proxy?.fnComCurrency(item?.detailObj?.realTotalPrice || item?.realTotalPrice || 0).divide(100).format() }}
                  </span>
                </el-col>
                <el-col :span="6">{{ $t("orderCom.orderTotalStr") }}: {{ item?.allCount || '' }}</el-col>
              </el-row>
            </div>
            <div class="right-icon">
              <van-icon :name="item?.detailFlag ? 'arrow-up' : 'arrow-down'" />
            </div>
          </div>
          <!-- 灰色top -->
          <div class="order-detail-top" v-show="item?.detailFlag">
            <el-row :gutter="0">
              <el-col :span="8">
                <div class="top-box">
                  <h3>{{ $t("orderCom.orderIdStr") }}</h3>
                  <p v-if="item?.orderCode" style="cursor: pointer;" @click="copyText(item?.orderCode)">
                    {{ item?.orderCode || '' }}
                    <el-icon style="margin-left: 5px;transform: translateY(2px);"><DocumentCopy /></el-icon>
                  </p>
                </div>
              </el-col>
              <el-col :span="8">
                <div class="top-box">
                  <h3>{{ $t("orderCom.createTimeStr") }}</h3>
                  <p>{{ item?.createTime || '' }}</p>
                </div>
              </el-col>
              <el-col :span="8">
                <div class="top-box">
                  <h3>{{ $t("orderCom.orderStatusStr") }}</h3>
                  <p>
                    {{ proxy?.selectDictLabel(shop_order_status, item?.detailObj?.status || item?.status) }}
                  </p>
                </div>
              </el-col>
            </el-row>
          </div>
          <!-- 产品list -->
          <div class="order-list-cont">
            <div
              class="cursor clearfix shopping-item"
              v-show="indexTwo === 0 || item?.detailFlag"
              v-for="(itemTwo, indexTwo) in item?.orderItems || []"
              :key="itemTwo?.productId || indexTwo"
              @click.stop="fnProductDetailClick(itemTwo)"
            >
              <div class="clearfix shopping-li">
                <div class="img">
                  <imageCom :src="itemTwo?.pic" :resizeFlag="[ 120 ]" :srcList="[]" fit="contain" :lazy="true" :watermarkFlag="true" />
                </div>
                <div class="info">
                  <div class="text-uniline-two main-title">{{ itemTwo?.productName || '' }}</div>
                  <div class="text-uniline sub-title">{{ itemTwo?.productModel || '' }}</div>
                  <div class="text-uniline selection-detail notranslate" style="margin-top: 5px;">
                    <span v-for="itemThree in itemTwo?.productSelectionVoList || []" :key="itemThree?.id">
                      {{ itemThree?.selectionKey }}: {{ itemThree?.selectionValue }}
                      {{ itemThree?.selectionPrice ? `(${ proxy?.fnComCurrency(itemThree?.selectionPrice).divide(100).format() })` : '' }}
                    </span>
                  </div>
                </div>
              </div>
              <div class="shopping-money-box">
                <div class="text-uniline price notranslate">
                  {{ itemTwo?.price ? proxy?.fnComCurrency((Number(itemTwo?.price) + Number(itemTwo?.selectionPrice || 0)).toFixed(0)).divide(100).format() : '0' }}
                </div>
                <div class="text-uniline save">QTY: {{ itemTwo?.count || '' }}</div>
              </div>
              <!-- <div class="delete-box">
                  <van-icon name="delete-o" />
                </div> -->
            </div>
          </div>
          <!-- 产品详情 -->
          <div class="order-detail-info" v-show="item?.detailFlag">
            <el-row :gutter="0">
              <el-col :span="7">
                <div class="order-detail-info-item">
                  <h3>Shipping Address</h3>
                  <h5>Address：</h5>
                  <p>{{ item?.detailObj?.userAddr || '' }}</p>
                  <h5>Contact Name：</h5>
                  <p>{{ item?.detailObj?.consignee || '' }}</p>
                  <h5>phone：</h5>
                  <p>{{ item?.detailObj?.mobile || '' }}</p>
                  <h5>port：</h5>
                  <p>{{ item?.detailObj?.port || '-' }}</p>
                </div>
              </el-col>
              <el-col :span="7">
                <div class="order-detail-info-item">
                  <!-- <h3>{{ $t("orderCom.partsPriceStr") }}</h3>
                  <p class="notranslate">{{ fnComCurrency(item?.detailObj?.totalSelectionPrice || 0).divide(100).format() }}</p> -->
                  <h3>{{ $t("orderCom.shippingTitStr") }}</h3>
                  <p>{{ item?.detailObj?.dvyTypeLabel || '' }}</p>
                  <h3>{{ $t("orderCom.paymentTitStr") }}</h3>
                  <p>{{ item?.detailObj?.payTypeLabel || '-' }}</p>
                  <p style="color: #1890FF;cursor: pointer;text-decoration: underline;text-transform: capitalize;" @click="fnDialogBankInfo">
                    {{ $t("orderCom.bankInfoStr") }}
                  </p>
                  <!-- 之前物流不显示 -->
                  <!-- <h3 v-if="item?.detailObj?.materialFlowObj?.abcd2">{{ $t("orderCom.materialFlowStr") }}</h3>
                  <p
                    v-if="item?.detailObj?.materialFlowObj?.abcd2"
                    style="color: #1890FF;cursor: pointer;text-decoration: underline;text-transform: capitalize;"
                    @click="fnDialogMaterialFlow(item?.detailObj?.materialFlowObj || {})"
                  >
                    {{ item?.detailObj?.materialFlowObj?.abcd2 || '' }}
                  </p> -->
                  <h3>Remark</h3>
                  <p style="font-size: 12px;">{{ item?.detailObj?.remark || '' }}</p>
                </div>
              </el-col>
              <el-col :span="10">
                <div class="order-detail-info-item">
                  <el-row :gutter="5">
                    <el-col :span="10">
                      <h3 style="display: flex;align-items: center;">
                        {{ $t('orderCom.grandTotalStr') }}
                        <el-icon
                          style="cursor: pointer;margin-left: 3px;font-size: 20px;"
                          @click="item.detailInteriorFlag = !item.detailInteriorFlag"
                        >
                          <ArrowDown v-show="!item.detailInteriorFlag" />
                          <ArrowUp v-show="item.detailInteriorFlag" />
                        </el-icon>
                      </h3>
                    </el-col>
                    <el-col :span="14">
                      <p
                        class="notranslate"
                        @click.stop="copyText(((parseFloat(item?.detailObj?.realTotalPrice) || 0) / 100).toFixed(2))"
                        style="text-align: right;font-size: 16px;color: #f86339;font-weight: 600;cursor: pointer;"
                      >
                        {{ proxy?.fnComCurrency(item?.detailObj?.realTotalPrice || item?.realTotalPrice || 0).divide(100).format() }}
                        <el-icon style="margin-left: 5px;transform: translateY(2px);color: #000;"><DocumentCopy /></el-icon>
                      </p>
                    </el-col>
                  </el-row>
                  <el-row :gutter="5" v-show="item.detailInteriorFlag">
                    <el-col :span="10">
                      <p style="color: #000;">{{ $t('orderCom.shippingStr') }}</p>
                    </el-col>
                    <el-col :span="14">
                      <p style="text-align: right;" v-if="item?.detailObj?.status == 7">{{ item?.detailObj?.deliveryWayObj?.shipping || '-' }}</p>
                      <p class="notranslate" style="text-align: right;" v-else>
                        {{ proxy?.fnComCurrency(item?.detailObj?.shipping || 0).divide(100).format() }}
                      </p>
                    </el-col>
                    <el-col :span="10">
                      <p style="color: #000;">{{ $t("orderCom.partsPriceStr") }}</p>
                    </el-col>
                    <el-col :span="14">
                      <p class="notranslate" style="text-align: right;">
                        {{ proxy?.fnComCurrency(item?.detailObj?.totalSelectionPrice || 0).divide(100).format() }}
                      </p>
                    </el-col>
                    <el-col :span="10">
                      <p style="color: #000;">{{ $t('orderCom.subtotalStr') }}</p>
                    </el-col>
                    <el-col :span="14">
                      <p class="notranslate" style="text-align: right;">
                        {{ proxy?.fnComCurrency(item?.detailObj?.subtotal || 0).divide(100).format() }}
                      </p>
                    </el-col>
                    <el-col :span="10" v-if="item?.discount && item?.discount != 1">
                      <p style="color: #000;">Discount</p>
                    </el-col>
                    <el-col :span="14" v-if="item?.discount && item?.discount != 1">
                      <p style="text-align: right;">{{ (parseFloat(item?.discount) * 100).toFixed(2) }}%</p>
                    </el-col>
                    <!-- 优惠 -->
                    <template v-if="item?.detailObj?.pointFlag">
                      <el-col :span="10">
                        <p style="color: #000;">Points</p>
                      </el-col>
                      <el-col :span="14" v-if="item?.detailObj?.usePoint">
                        <p class="notranslate" style="text-align: right;">
                          -
                          {{
                            proxy?.fnComCurrency(item?.detailObj?.usePoint || 0).format({ 
                              symbol: '', // 不显示单位
                              precision: 0, // 保留两位小数
                              formatWithSymbol: false, // 不显示货币符号
                              decimal: '.', // 小数点
                              thousand: ',' // 千位分隔符
                            })
                          }}
                        </p>
                      </el-col>
                    </template>
                    <template v-if="item?.detailObj?.pointAreaFlag">
                      <el-col :span="10">
                        <p style="color: #000;">Points</p>
                      </el-col>
                      <el-col :span="14" v-if="item?.detailObj?.usePoint">
                        <p class="notranslate" style="text-align: right;">
                          -
                          {{
                            proxy?.fnComCurrency(item?.detailObj?.usePoint || 0).format({ 
                              symbol: '', // 不显示单位
                              precision: 0, // 保留两位小数
                              formatWithSymbol: false, // 不显示货币符号
                              decimal: '.', // 小数点
                              thousand: ',' // 千位分隔符
                            })
                          }}
                        </p>
                      </el-col>
                    </template>
                    <template v-else>
                      <el-col :span="10" v-if="item?.detailObj?.reducePrice">
                        <p style="color: #000;"><!-- CMEF 2025 -->Coupon</p>
                      </el-col>
                      <el-col :span="14" v-if="item?.detailObj?.reducePrice">
                        <p style="text-align: right;">-{{ proxy?.fnComCurrency(item?.detailObj?.reducePrice || 0).divide(100).format() }}</p>
                      </el-col>
                    </template>
                  </el-row>
                  <template v-if="item?.payType == 10">
                    <h3>
                      Payment Status
                      <van-icon
                        @click.stop="fnGetPayStatus(item, true)"
                        v-if="item?.isPayed != 1"
                        style="cursor: pointer;margin-left: 3px;color: #008016;"
                        name="replay"
                      />
                    </h3>
                    <p>{{ item?.detailObj?.isPayed == 1 ? 'Paid' : 'Unpaid' }}</p>
                  </template>
                </div>
              </el-col>
            </el-row>
            <!-- 水单 -->
            <el-row :gutter="0" v-if="item?.detailObj?.receiptFileUrl">
              <el-col :span="24">
                <div class="order-detail-info-item">
                  <h3>{{ $t('orderCom.bankReceiptStr') }}</h3>
                  <div class="file-info-item">
                    <div
                      class="file-item"
                      v-for="(itemTwo, indexTwo) in item?.detailObj?.receiptFileUrl.split(',') || []"
                      :key="indexTwo"
                      @click="fnGoUrl(itemTwo)"
                    >
                      <i class="icon-shop icon-shop-certificate"></i>
                      {{ 'proof' + (parseFloat(indexTwo + '') + 1) }}
                    </div>
                  </div>
                  <!-- <div
                    style="float: left;margin-right: 8px;margin-bottom: 8px;"
                    v-for="(itemTwo, indexTwo) in item?.detailObj?.receiptFileUrl.split(',') || []"
                    :key="indexTwo"
                  >
                    <imagePreview :width="80" :height="80" :src="itemTwo" :preview-src-list="[ itemTwo ]" fit="contain" />
                  </div> -->
                </div>
              </el-col>
            </el-row>
            <!-- 验货图 -->
            <el-row :gutter="0" v-if="item?.detailObj?.inspectionImgUrl">
              <el-col :span="24">
                <div class="order-detail-info-item">
                  <h3>Inspection Drawing</h3>
                  <!-- <div
                    style="float: left;margin-right: 8px;margin-bottom: 8px;"
                    v-for="(itemTwo, indexTwo) in item?.detailObj?.inspectionImgUrl.split(',') || []"
                    :key="indexTwo"
                  >
                    <imagePreview :width="80" :height="80" :src="itemTwo" :preview-src-list="[ itemTwo ]" fit="contain" />
                  </div> -->
                  <div class="file-info-item">
                    <div
                      class="file-item"
                      v-for="(itemTwo, indexTwo) in item?.detailObj?.inspectionImgUrl.split(',') || []"
                      :key="indexTwo"
                      @click="fnGoUrl(itemTwo)"
                    >
                      <i class="icon-shop icon-shop-certificate"></i>
                      {{ 'file' + (parseFloat(indexTwo + '') + 1) }}
                    </div>
                  </div>
                </div>
              </el-col>
            </el-row>
            <!-- 发货凭证 -->
            <el-row :gutter="0" v-if="item?.detailObj?.deliveryImgUrl">
              <el-col :span="24">
                <div class="order-detail-info-item">
                  <h3>Proof Of Delivery</h3>
                  <div class="file-info-item">
                    <div
                      class="file-item"
                      v-for="(itemTwo, indexTwo) in item?.detailObj?.deliveryImgUrl.split(',') || []"
                      :key="indexTwo"
                      @click="fnGoUrl(itemTwo)"
                    >
                      <i class="icon-shop icon-shop-certificate"></i>
                      {{ 'file' + (parseFloat(indexTwo + '') + 1) }}
                    </div>
                  </div>
                </div>
              </el-col>
            </el-row>
            <!-- 运费提示，暂不显示 -->
            <!-- <el-row :gutter="0" v-if="item?.detailObj?.status == 7 && item?.detailObj?.deliveryWayObj?.info">
              <el-col :span="24">
                <div class="order-detail-info-item" style="padding-top: 0;">
                  <p style="color: #1890ff;">{{ item?.detailObj?.deliveryWayObj?.info }}</p>
                </div>
              </el-col>
            </el-row> -->
          </div>
          <!-- 按钮 -->
          <div class="order-list-btn">
            <div class="btn-div transition-3 btn-item" @click.stop="fnDownload(item)">Download</div>
            <div
              class="btn-div transition-3 btn-item"
              @click.stop="() => {
                trackWhatsAppClick(item?.orderId || ''); // 埋点 - WhatsApp点击
                fnGoUrl(proxy?.comLinkOutObj[0]?.dictValue)
              }"
            >
              Customer<br />Service
            </div>
            <!-- 再来一单 -->
            <div class="btn-div transition-3 btn-item" @click.stop="fnDialogCart(item)">Rebuy</div>
            <div
              class="btn-div transition-3 btn-item"
              @click.stop="fnDialogAfterSale(item)"
              v-if="item?.detailObj?.status ? (item?.detailObj?.status == 5) : (item?.status == 5)"
            >
              apply<br />after-sale
            </div>
            <!-- 只要未支付状态并且支付方式为paypal的4、7、10都可以在线支付 -->
            <div
              class="btn-div transition-3 btn-item"
              @click.stop="fnPay(item)"
              v-if="(item?.detailObj?.status ? item?.detailObj?.status == 1 : item?.status == 1) && (item?.payType == 4 || item?.payType == 7)"
            >
              Pay now
            </div>
            <div
              class="btn-div transition-3 btn-item"
              @click.stop="fnPay(item)"
              v-if="(item?.detailObj?.status ? item?.detailObj?.status == 1 : item?.status == 1) && ((item?.detailObj?.isPayed || item?.isPayed) != 1) && item?.payType == 10"
            >
              Pay now
            </div>
            <!-- 只要未支付状态并且支付方式为paypal的8都可以本地在线支付 -->
            <div
              class="btn-div transition-3 btn-item"
              @click.stop="fnPayLocalCurrency(item)"
              v-if="(item?.detailObj?.status ? item?.detailObj?.status == 1 : item?.status == 1) && (item?.payType == 8)"
            >
              Pay now
            </div>
            <!-- 只要未支付状态并且支付方式为paypal的9都可以信用卡在线支付，exPayWay不为空 -->
            <div
              class="btn-div transition-3 btn-item"
              @click.stop="fnPayCreditCard(item)"
              v-if="(item?.detailObj?.status ? item?.detailObj?.status == 1 : item?.status == 1) && (item?.payType == 9)"
            >
              Pay now
            </div>
            <!-- 只要状态为7，提示运费 -->
            <div
              class="btn-div transition-3 btn-item"
              @click.stop="fnPayShipping(item)"
              v-if="(item?.detailObj?.status ? item?.detailObj?.status == 7 : item?.status == 7)"
            >
              Pay now
            </div>
            <!-- 只要未支付状态都可以线下支付 -->
            <div class="btn-div" v-if="item?.detailObj?.status ? item?.detailObj?.status == 1 : item?.status == 1">
              <van-uploader
                :max-size="314572800"
                accept="image/*,application/pdf"
                :max-count="1"
                :preview-full-image="false"
                :deletable="false"
                :before-read="fnFileBeforeRead"
                :after-read="(file) => fnFileAfterRead(file, item)"
                @oversize="fnFileOversize"
              >
                <div class="transition-3 btn-item">
                  <el-icon><Plus /></el-icon>{{ $t("common.bankReceiptStr") }}
                </div>
              </van-uploader>
            </div>
            <!-- 物流信息 -->
            <div
              @click.stop="() => {
                let routeData = router.resolve({ path: '/track', query: { id: item?.orderId } });
                proxy?.fnOpenRoute(routeData);
              }"
              class="btn-div transition-3 btn-item"
              v-if="item?.detailObj?.bookingOrderList && item?.detailObj?.bookingOrderList?.length > 0"
            >
              Track Order
            </div>
            <!-- 待收货状态要确认收货 -->
            <div
              class="btn-div transition-3 btn-item"
              @click="fnConfirmDelivery(item?.orderId)"
              v-if="item?.detailObj?.status ? item?.detailObj?.status == 3 : item?.status == 3"
            >
              Confirm Delivery
            </div>
          </div>
        </div>
        <pagination
          class="com-page-pc"
          v-show="total > 0"
          :total="total"
          v-model:page="queryParams.pageNum"
          v-model:limit="queryParams.pageSize"
          @pagination="getList"
          :autoScroll="false"
        />
      </div>
      <div class="right-content" v-else>
        <div class="com-list-no">
          <div class="img">
            <img src="@/assets/images/orderImg.png" alt="" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import moment from "moment";
import { Toast, Dialog } from "vant";
import { useI18n } from 'vue-i18n';
const { t } = useI18n();
import { copyText } from "@/utils/index";
import { trackWhatsAppClick } from "@/utils/track";
import { getOrderList, getOrderInfoPay, getOrderInfoPayCreditCard, listsalesorderMaterialFlow, orderPay, orderPayCreditCard, orderDownload, uploadFile, uploadReceipt, confirmDelivery } from '@/api/shop/common';
import { blobValidate } from '@/utils/ruoyi';
import { fnGetDeliveryWay } from '@/api/dict';
import FileSaver from 'file-saver';
import LeftNavView from "@/views/common/pc/leftNav.vue";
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
// 搜索
const searchOrderVal = ref('');
const onSearchOrder = (pageNum = 1) => {
  listArr.value = [];
  total.value = 0;
  queryParams.value.pageNum = pageNum || 1;
  queryParams.value.pageSize = 10;
  getList();
}
// list
const listArr = ref([] as any);
const total = ref(0);
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
});
const getList = async () => {
  // Toast.loading({
  //   className: 'hierarchy',
  //   duration: 0,
  //   forbidClick: true,
  //   message: "loading...",
  // });
  await getOrderList({
    ...queryParams.value,
    searchStr: searchOrderVal.value || ''
  })
    .then((res) => {
      // Toast.clear();
      if (res && res?.rows) {
        let rows = res?.rows || [];
        total.value = res?.total || 0;
        listArr.value = rows || [];
        // 默认第一个打开
        if(queryParams.value?.pageNum == 1 && listArr.value && listArr.value.length > 0) {
          listArr.value[0].detailFlag = true;
          fnGetOrderInfoPay(listArr.value[0]);
        }
      }
    })
    .catch(() => {
      // Toast.clear();
    });
};
getList();
// 详情信息
const fnGetOrderInfoPay = (item: any) => {
  if(!item?.orderId) return;
  Toast.loading({
    className: 'hierarchy',
    duration: 0,
    forbidClick: true,
    // message: "loading...",
  });
  getOrderInfoPay({ orderId: item?.orderId }).then(res => {
    Toast.clear();
    let deliveryWayObj = deliveryWayList.value?.find(item => item?.value == res?.data?.dvyType);
    item.detailObj =  {
      ...res?.data,
      deliveryWayObj: deliveryWayObj || {},
      materialFlowObj: {},
    };
    fnGetOrderInfoMaterialFlow(item);
    fnGetPayStatus(item);
  }).catch(() => {
    Toast.clear();
  });
}
// 详情信息 - 物流
const fnGetOrderInfoMaterialFlow = (item: any) => {
  if(!item?.orderId) return;
  Toast.loading({
    className: 'hierarchy',
    duration: 0,
    forbidClick: true,
    // message: "loading...",
  });
  listsalesorderMaterialFlow({
    pageNum: 1,
    pageSize: 999999,
    type: 1,
    orderId: item?.orderId
   }).then(res => {
    Toast.clear();
    let objNew = {} as any;
    if(res?.rows && res?.rows?.length > 0) {
      objNew.abcd1 = res?.rows[0]?.company || '';
      objNew.abcd2 = res?.rows[0]?.dvyNo || '';
      objNew.draggableListKey1 = res?.rows || [];
    }
    item.detailObj.materialFlowObj =  { ...objNew || {} };
  }).catch(() => {
    Toast.clear();
  });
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
const fnDownload = (item: any) => {
  if(!item?.orderId) return;
  Toast.loading({
    className: 'hierarchy',
    duration: 0,
    forbidClick: true,
    // message: "loading...",
  });
  orderDownload({ orderId: item?.orderId }).then((res: any) => {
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
    onSearchOrder(queryParams.value.pageNum);
  }).catch(() => {
    Toast.clear();
  })
}
// 支付
const fnPay = (item: any) => {
  if(!item?.orderId) return;
  if(!(item?.payType && (item?.payType == 4 || item?.payType == 7 || item?.payType == 10))) {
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
    if(item?.payType == 10) { // 信用卡支付
      if(item?.isPayed == 1) {
        Toast.clear();
        Toast({
          className: 'hierarchy',
          message: 'Order already paid. Do not retry!',
        });
        return;
      }
      const payStatus = await fnGetPayStatus(item) as any;
      if(payStatus == 1) {
        Toast.clear();
        Toast({
          className: 'hierarchy',
          message: 'Order already paid. Do not retry!',
        });
        return;
      }
      // 以上是判断是否支付
      await orderPayCreditCard({ orderIds: [item?.orderId], payType: item?.payType }).then(res => {
        Toast.clear();
        if(res?.data) {
          window.location.href = res?.data;
        } else if(res?.msg) {
          window.location.href = res?.msg;
        } else {
          router.push({ path: '/pay', query: { id: item?.orderId, status: '0' } });
        }
      }).catch(() => {
        Toast.clear();
        router.push({ path: '/pay', query: { id: item?.orderId, status: '0' } });
      });
    } else {
      await orderPay({ orderIds: [item?.orderId], payType: item?.payType }).then(res => {
        Toast.clear();
        if(res?.msg) {
          window.location.href = res?.msg;
          // router.push({ path: '/pay', query: { id: route?.query?.id, status: '1' } });
        } else {
          router.push({ path: '/pay', query: { id: item?.orderId, status: '0' } });
        }
      }).catch(() => {
        Toast.clear();
        router.push({ path: '/pay', query: { id: item?.orderId, status: '0' } });
      });
    }
  })
}
const fnPayLocalCurrency = (item: any) => {
  if(!item?.orderId) return;
  if(!(item?.payType && item?.payType == 8)) {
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
const fnPayCreditCard = (item: any) => {
  if(!item?.orderId) return;
  if(!item?.exPayWay) {
    Toast({
      className: 'hierarchy',
      message : 'Generating payment link... Please wait!',
      duration: 15000,
      overlay: true,
      closeOnClickOverlay: true
    });
    return;
  }
  if(!(item?.payType && item?.payType == 9)) {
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
    window.open(item?.exPayWay);
  })
}
const fnPayShipping = (item: any) => {
  if(!item?.orderId) return;
  Toast({
    className: 'hierarchy',
    message : item?.detailObj?.deliveryWayObj?.info || 'Shipping cost will added within 12hours',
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
        onSearchOrder(queryParams.value.pageNum);
      }
    });
  })
}
// 跳转
const fnGoUrl = (url) => {
  if (url) window.open(url, '_blank')
}
// 银行信息
const fnDialogBankInfo = () => {
  dialogStore.openDialog({
    title: "Bank Information",
    class: "com-dialog-box com-dialog-title",
    router: "bankInfoView",
    width: "600px"
  })
}
// 物流
const fnDialogMaterialFlow = (obj: any = {}) => {
  dialogStore.openDialog({
    title: "Logistics Progress Tracking",
    class: "com-dialog-box material-flow",
    router: "materialFlowView",
    width: "600px",
    pares: obj || {}
  })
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
    });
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
      onSearchOrder(queryParams.value.pageNum);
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
    class: "com-dialog-box com-dialog-title",
    router: "cartpacketView",
    width: "600px",
    pares: {
      id: item?.orderId
    }
  })
}
</script>

<style lang="scss" scoped>
.search-order-box {
  margin-bottom: 12px;
  .el-icon {
    cursor: pointer;
  }
}
:deep.order-list-box {
  background-color: #fff;
  margin-bottom: 12px;
  overflow: hidden;
  border: 1px solid #DDDDDD;
  border-radius: 5px;
  padding: 20px 32px 8px;
  .order-list-title {
    background: var(--theme-green);
    box-sizing: border-box;
    padding: 12px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    .right-icon {
      cursor: pointer;
      width: 24px;
      height: 24px;
      i {
        font-size: 22px;
        color: #fff;
      }
    }
    .title-text {
      width: calc(100% - 28px);
      font-weight: 500;
      font-size: 16px;
      color: #FFFFFF;
      line-height: 18px;
      text-align: left;
      padding: 4px 0;
    }
    .el-row {
      width: 100%;
    }
  }
  .order-list-btn {
    text-align: right;
    font-size: 0;
    .btn-item {
      cursor: pointer;
      vertical-align: top;
      min-width: 124px;
      min-height: 42px;
      box-sizing: border-box;
      padding: 6px;
      background: rgba(0,128,22,0.1);
      font-size: 12px;
      color: #008016;
      line-height: 14px;
      text-align: center;
      display: inline-flex;
      justify-content: center;
      align-items: center;
      margin-right: 12px;
      margin-bottom: 12px;
      i {
        font-size: 12px;
        margin-right: 3px;
      }
      &.uploader {
        padding: 0;
        .btn-uploader {
          cursor: pointer;
          vertical-align: top;
          min-width: 124px;
          min-height: 42px;
          box-sizing: border-box;
          padding: 6px;
        }
      }
      &:hover {
        font-size: 14px;
      }
    }
    .btn-div {
      display: inline-flex;
      vertical-align: top;
      &:last-child {
        .btn-item,
        &.btn-item {
          background-color: var(--theme-green);
          color: #fff;
        }
      }
    }
  }
  .order-detail-top {
    margin-top: 12px;
    padding: 24px 0;
    background: #F6F6F6;
    font-size: 16px;
    color: #000000;
    line-height: 18px;
    text-align: center;
    .top-box {
      box-sizing: border-box;
      padding: 0 5px;
    }
    h3 {
      font-size: 16px;
      color: #666666;
      line-height: 18px;
      text-align: center;
      margin-bottom: 14px;
    }
  }
  .order-detail-info {
    border-top: 1px solid #DDDDDD;
    padding-bottom: 12px;
    .order-detail-info-item {
      padding: 0 5px;
      padding-top: 24px;
      font-size: 14px;
      color: #000000;
      line-height: 1.2;
      text-align: left;
      h3 {
        font-weight: bold;
        font-size: 16px;
        color: #393939;
        line-height: 1.2;
        text-transform: capitalize;
        margin-bottom: 10px;
      }
      h5 {
        font-size: 14px;
        color: #666666;
        text-transform: capitalize;
        margin-bottom: 10px;
      }
      p {
        color: #666666;
        margin-bottom: 10px;
      }
    }
  }
}
:deep.shopping-item {
  cursor: pointer;
  border-top: 1px solid #DDDDDD;
  margin-top: 12px;
  box-sizing: border-box;
  // padding: 12px 57px 12px 40px;
  padding: 12px 12px 12px 24px;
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
    padding-top: 28px;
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
      color: #666666;
      line-height: 23px;
      text-align: right;
      margin-bottom: 6px;
    }
    .save {
      font-size: 12px;
      color: #666666;
      line-height: 14px;
      text-align: right;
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
  &:first-child {
    border-top: 0;
  }
}
</style>
