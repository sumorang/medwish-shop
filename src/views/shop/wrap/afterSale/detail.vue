<template>
  <div class="after-sale-detail">
    <NavBarView title="After-sales Feedback"></NavBarView>
    <div class="after-sale-content">
      <div class="after-sale-box" style="padding-bottom: 0;">
        <van-steps :active="stepsActive">
          <van-step v-for="item in dictObj['shop_after_sale_status']" :key="item?.dictValue">
            <div style="text-align: center;line-height: 1.3;transform: translateY(-10px);">
              {{ item?.dictLabel }}
            </div>
          </van-step>
        </van-steps>
      </div>
      <el-collapse>
        <!-- 申请详情 -->
        <el-collapse-item title="Application Details" name="1">
          <div>
            <div class="after-sale-box">
              <div class="title-box">Basic Information</div>
              <div class="com-basic-item"><span>Order.No</span>{{ detailObj?.id || '' }}</div>
              <div class="com-basic-item"><span>Order Time</span>{{ detailObj?.orderCreateTime || '' }}</div>
              <div class="com-basic-item"><span>PI.No</span>{{ detailObj?.piNo || '' }}</div>
              <div class="com-basic-item"><span>After-sale.No</span>{{ detailObj?.id || '' }}</div>
              <div class="com-basic-item"><span>After-sale Time</span>{{ detailObj?.createTime || '' }}</div>
              <div class="com-basic-item"><span>Type</span>{{ detailObj?.typesLabel || '' }}</div>
              <div class="com-basic-item"><span>Whether the warrantry</span>{{ detailObj?.underWarrantyStatus || '' }}</div>
              <div class="com-basic-item" v-if="detailObj?.status == 2">
                <span>Warranty expense</span>{{ detailObj?.warrantyExpense || 'To be confirmed' }}
              </div>
              <div class="com-basic-item"><span>Nation</span>{{ detailObj?.contactNation || '' }}</div>
              <div class="com-basic-item"><span>state/city</span>{{ detailObj?.contactCity || '' }}</div>
              <div class="com-basic-item"><span>Address</span>{{ detailObj?.contactAddress || '' }}</div>
              <div class="com-basic-item"><span>Contact phone</span>{{ detailObj?.contactPhone || '' }}</div>
              <div class="com-basic-item"><span>Contact name</span>{{ detailObj?.contactName || '' }}</div>
            </div>
            <div class="after-sale-box" v-if="detailObj?.orderItemVOList && detailObj?.orderItemVOList.length > 0">
              <div class="title-box">After-sale products</div>
              <div class="detail-item-box">
                <div class="clearfix product-item-box" v-for="item in detailObj?.orderItemVOList" :key="item?.productId">
                  <div class="img">
                    <imageCom :src="item?.pic" :resizeFlag="[ 170 ]" :srcList="[]" fit="contain" :lazy="true" :watermarkFlag="true" />
                  </div>
                  <div class="text-info">
                    <h3 class="text-uniline-two">{{ item?.productName || '' }}</h3>
                    <p class="text-uniline">
                      {{ item?.productModel || '' }} <span>QTY: {{ item?.count || '' }}</span>
                    </p>
                    <div class="text-uniline selection-detail notranslate" style="margin-top: 5px;">
                      <span v-for="itemTwo in item?.productSelectionVoList || []" :key="itemTwo?.id">
                        {{ itemTwo?.selectionKey }}: {{ itemTwo?.selectionValue }}
                        {{ itemTwo?.selectionPrice ? `(${ proxy?.fnComCurrency(itemTwo?.selectionPrice).divide(100).format() })` : '' }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="after-sale-box" v-if="nameplateUrlsArr && nameplateUrlsArr?.length > 0">
              <div class="title-box">Corresponding product nameplate</div>
              <div class="detail-item-box">
                <van-uploader v-model="nameplateUrlsArr" multiple :readonly="true" :deletable="false" />
              </div>
            </div>
            <div class="after-sale-box">
              <div class="title-box">After-sale description</div>
              <div class="detail-item-box">
                <div>{{ detailObj?.descriptionContent }}</div>
                <van-uploader
                  style="margin-top: 0.2rem;"
                  v-model="descriptionUrlsArr"
                  multiple
                  :readonly="true"
                  :deletable="false"
                  v-if="descriptionUrlsArr && descriptionUrlsArr.length > 0"
                />
              </div>
            </div>
            <div class="after-sale-box" v-if="detailObj?.diagnosticResults">
              <div class="title-box">Diagnostic results</div>
              <div class="com-editor-detail html-box">
                <div class="ql-container ql-snow com-detail-box">
                  <div class="ql-editor">
                    <div v-html="detailObj?.diagnosticResults"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </el-collapse-item>
        <!-- 账单详情 -->
        <el-collapse-item title="Bill details" name="2">
          <div>
            <div class="after-sale-box">
              <div class="com-basic-item notranslate">
                <span>Accessory Fee</span>{{ proxy?.fnComCurrency(detailObj?.pgPrice || 0).divide(100).format() }}
              </div>
              <div class="com-basic-item notranslate">
                <span>Freight</span>{{ proxy?.fnComCurrency(detailObj?.ysPrice || 0).divide(100).format() }}
              </div>
              <div class="com-basic-item notranslate">
                <span>Service Fee</span>{{ proxy?.fnComCurrency(detailObj?.fwPrice || 0).divide(100).format() }}
              </div>
              <div class="com-basic-item notranslate">
                <span>Total</span>
                {{ proxy?.fnComCurrency((((parseFloat(detailObj?.pgPrice) || 0) + (parseFloat(detailObj?.ysPrice) || 0) + (parseFloat(detailObj?.fwPrice) || 0)).toFixed() || 0)).divide(100).format() }}
              </div>
              <div v-if="!(detailObj?.fwStart == '1' || detailObj?.fwStart == '2')" style="color: #1890ff;font-size: 12px;margin-top: 10px;">
                The fee will be calculated and displayed within 12 hours.
              </div>
              <div class="after-sale-box" style="padding-left: 0;padding-right: 0;" v-if="receiptFileUrlArr && receiptFileUrlArr?.length > 0">
                <div class="title-box">{{ $t('orderCom.bankReceiptStr') }}</div>
                <div class="detail-item-box">
                  <van-uploader v-model="receiptFileUrlArr" multiple :readonly="true" :deletable="false" />
                </div>
              </div>
            </div>
          </div>
        </el-collapse-item>
        <!-- 服务情况 -->
        <el-collapse-item title="Service situation" name="3">
          <ServiceSituationView v-if="detailObj?.id" :aftersaleId="detailObj?.id"></ServiceSituationView>
        </el-collapse-item>
      </el-collapse>
      <!-- 按钮 -->
      <div class="btn-box com-vanform-btn-box" style="padding-left: 0; padding-right: 0;" v-if="detailObj?.status == 0">
        <template
          v-if="detailObj?.fwStart == '2' && ((detailObj?.pgPrice && parseFloat(detailObj?.pgPrice) > 0) || (detailObj?.ysPrice && parseFloat(detailObj?.ysPrice) > 0) || (detailObj?.fwPrice && parseFloat(detailObj?.fwPrice) > 0))"
        >
          <!-- 支付 -->
          <div class="btn-div">
            <van-button class="com-van-btn round-four" style="width: 100%;" type="primary" size="normal" @click.stop="fnDialogPay(detailObj)">
              {{ $t('common.payNowStr') }}
            </van-button>
          </div>
          <!-- 上传水单 -->
          <div class="btn-div">
            <van-uploader
              :max-size="314572800"
              accept="image/*,application/pdf"
              :max-count="1"
              :preview-full-image="false"
              :deletable="false"
              :before-read="fnFileBeforeRead"
              :after-read="(file) => fnFileAfterRead(file, detailObj)"
              @oversize="fnFileOversize"
            >
              <van-button class="com-van-btn round-four" style="width: calc(100vw - 0.42rem);" type="primary" size="normal" icon="plus">
                {{ $t("common.bankReceiptStr") }}
              </van-button>
            </van-uploader>
          </div>
        </template>
        <template v-else-if="detailObj?.fwStart == '1'">
          <van-button class="com-van-btn round-four" style="width: 100%;" type="primary" size="normal" @click.stop="fnDialogFeeConfirm(detailObj)">
            Fee Confirmation
          </van-button>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast, Dialog } from 'vant';
import { useI18n } from 'vue-i18n';
import { getDicts } from '@/api/system/dict/data';
import { afterSaleDetail, uploadFile, uploadReceiptAftersale, afterSaledit } from '@/api/shop/common';
import NavBarView from "@/views/common/wrap/navBar.vue";
import ServiceSituationView from "./serviceSituation.vue"
import useUserStore from '@/store/modules/user';
import useAppStore from '@/store/modules/app';
import useDialogStore from '@/store/modules/dialog';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const dialogStore = useDialogStore();
const route = useRoute();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

// 获取字典数据
const stepsActive = ref('0');
const dictObj = ref({} as any)
const fnGetDictsList = (tag: string) => {
  getDicts(tag).then(res => {
    dictObj.value[tag] = res.data || [];
  })
}
fnGetDictsList('shop_after_sale_status');
// 获取详情
const detailObj = ref({} as any);
const nameplateUrlsArr = ref([]);
const descriptionUrlsArr = ref([]);
const receiptFileUrlArr = ref([] as any);
const fnDetail = (id) => {
  if(!id) return;
  afterSaleDetail(id).then(res => {
    detailObj.value = res?.data || {};
    stepsActive.value = res?.data?.status || '0';
    if(res?.data?.nameplateUrls) {
      let nameArr = res?.data?.nameplateUrls?.split(',') || [];
      nameplateUrlsArr.value = nameArr.map(item => {return { url: item }});
    }
    if(res?.data?.descriptionUrls) {
      let desArr = res?.data?.descriptionUrls?.split(',') || [];
      descriptionUrlsArr.value = desArr.map(item => {return { url: item }});
    }
    if(res?.data?.receiptFileUrl) {
      let desArr = res?.data?.receiptFileUrl?.split(',') || [];
      receiptFileUrlArr.value = desArr.map(item => {return { url: item }});
    }
  })
}
fnDetail(route?.query?.id);

// 付钱
const fnDialogPay = (item: any = {}) => {
  if(!item?.id) return;
  dialogStore.openDialog({
    title: "Pay",
    class: "com-dialog-box com-dialog-title com-dialog-pull",
    router: "payView",
    width: "600px",
    pares: {
      id: item?.id
    }
  })
}
// 费用确认
const fnDialogFeeConfirm = async(item: any) => {
  Dialog.confirm({
    title: ' ',
    message: 'Please confirm the cost.',
    confirmButtonText: proxy?.$commonTitObj?.common?.confirmText || '',
    cancelButtonText: proxy?.$commonTitObj?.common?.cancelText || '',
  }).then(async () => {
    await afterSaledit({ id: item?.id, fwStart: '2' }).then(res => {
      item.fwStart = '2';
      Toast({
        className: 'hierarchy',
        type: 'success',
        message: proxy?.$commonTitObj?.common?.successOperationText || ''
      });
    });
  })
}

// 跳转
const fnGoUrl = (url) => {
  if (url) window.open(url, '_blank')
}

// 上传水单
const fnFileBeforeRead = (file: any) => { // 文件读取完成之前
  if (file.length > 1) {
    Toast({
      className: 'hierarchy',
      message: proxy?.$commonTitObj?.common?.fileAstrictHint || ''
    });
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
    await uploadReceiptAftersale({
      id: item?.id,
      receiptFileUrl: item?.receiptFileUrl ? (item?.receiptFileUrl + ',' + resObj.url) : resObj.url
    }).then((res) => {
      Toast.clear();
      flag = true;
      fnDetail(route?.query?.id);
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
  });
}
</script>

<style lang="scss" scoped>
:deep.after-sale-detail {
  box-sizing: border-box;
  position: relative;
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: calc(0.4rem + 50px);
    background-color: var(--theme-green);
  }
  .after-sale-content {
    position: relative;
    z-index: 3;
    background-color: #F4F8FB;
    border-radius: 0.49rem 0.49rem 0 0;
    min-height: 1rem;
    // max-height: calc(100vh - env(safe-area-inset-bottom) - 46px);
    // overflow-y: auto;
    box-sizing: border-box;
    padding: 0.28rem 0.21rem;
  }
  .after-sale-box {
    margin-bottom: 0.21rem;
    background: #FFFFFF;
    border-radius: 0.14rem;
    padding: 0.28rem 20px;
    .title-box {
      font-weight: 600;
      font-size: 0.28rem;
      color: #000000;
      line-height: 1.2;
      text-align: left;
      margin-bottom: 0.15rem;
    }
    &.padding-none {
      padding-left: 0;
      padding-right: 0;
      .title-box {
        padding-left: 20px;
        padding-right: 20px;
      }
    }
  }
  .el-collapse-item__header {
    padding-left: 15px;
  }
}
:deep.detail-item-box {
  background: #F6F6F6;
  border-radius: 0.14rem;
  box-sizing: border-box;
  padding: 0.28rem 0.21rem;
  font-size: 12px;
  color: #999999;
  line-height: 14px;
  text-align: left;
  .van-uploader__upload {
    display: none !important;
  }
}
.product-item-box {
  .img {
    float: left;
    width: 80px;
    width: 80px;
  }
  .text-info {
    float: right;
    width: calc(100% - 90px);
    h3 {
      font-size: 14px;
      color: #666666;
      line-height: 1.3;
      text-align: left;
      margin-top: 8px;
      margin-bottom: 8px;
    }
    p {
      font-weight: 400;
      font-size: 12px;
      color: #999999;
      line-height: 1.3;
      text-align: left;
      &>span {
        margin-left: 5px;
      }
    }
  }
}
.html-box {
  background: #F6F6F6;
  border-radius: 0.14rem;
  box-sizing: border-box;
  padding: 0.28rem 0.21rem;
}
:deep.com-vanform-btn-box {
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
</style>
