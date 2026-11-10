<template>
  <div class="pay-info-content">
    <div class="bill-details-box">
      <table class="data-table">
        <thead>
          <tr>
            <th>Service Item</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Accessory Fee</td>
            <td class="notranslate">{{ proxy?.fnComCurrency(detailObj?.pgPrice || 0).divide(100).format() }}</td>
          </tr>
          <tr>
            <td>Freight</td>
            <td class="notranslate">{{ proxy?.fnComCurrency(detailObj?.ysPrice || 0).divide(100).format() }}</td>
          </tr>
          <tr>
            <td>Service Fee</td>
            <td class="notranslate">{{ proxy?.fnComCurrency(detailObj?.fwPrice || 0).divide(100).format() }}</td>
          </tr>
          <tr style="background:#fff;">
            <td colspan="2" style="text-align:right; border-bottom:none;">
              <strong>Total:</strong>
              <span class="price-text notranslate" style="font-size:18px; color:var(--theme-green); border-bottom:none;">
                {{ proxy?.fnComCurrency(detailObj?.allPrice || 0).divide(100).format() }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-if="!(detailObj?.allPrice && Number(detailObj?.allPrice) > 0)" style="color: #1890ff;font-size: 12px;margin-bottom: 10px;">
      The fee will be calculated and displayed within 12 hours.
    </div>
    <template v-if="detailObj?.allPrice && Number(detailObj?.allPrice) > 0">
      <div class="settlement-li-item">
        <div class="settlement-title">{{ $t('orderCom.paymentTitStr') }}</div>
        <div class="payment-box">
          <van-radio-group v-model="payType">
            <div
              class="payment-li"
              v-show="detailObj?.allPrice && Number(detailObj?.allPrice) > Number(item?.showFlag || 0)"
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
      <!-- 按钮 -->
      <div class="order-list-btn" style="margin-top: 12px;">
        <!-- 支付 -->
        <div class="btn-div transition-3 btn-item" @click.stop="fnPayBef(detailObj)">Pay now</div>
        <!-- 上传水单 -->
        <!-- <div class="btn-div">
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
            <div class="transition-3 btn-item">
              <el-icon><Plus /></el-icon>{{ $t("common.bankReceiptStr") }}
            </div>
          </van-uploader>
        </div> -->
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { Toast, Dialog } from "vant";
import { useI18n } from 'vue-i18n';
import { afterSaleDetail, afterSaledit, orderPay, uploadFile, uploadReceiptAftersale } from '@/api/shop/common';
import { fnGetPayObj } from '@/api/dict';
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
import useDialogStore from '@/store/modules/dialog';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const dialogStore = useDialogStore();
const route = useRoute();
const router = useRouter();
const mainId = computed(() => {
  return dialogStore?.dialogPares?.id || '';
});

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

// 支付方式
const payObj = ref(fnGetPayObj() as any);
const payType = ref(payObj.value?.defaultVal as any);
const fsType = ref(0);

// 详情 - 售后
const detailObj = ref({} as any);
const fnDetail = (id: any) => {
  if(!id) return;
  afterSaleDetail(id).then(res => {
    Object.assign(detailObj.value, {
    ...res?.data || {},
      nameplateUrlsArr: res?.data?.nameplateUrls ? res?.data?.nameplateUrls.split(',') : [],
      descriptionUrlsArr: res?.data?.descriptionUrls ? res?.data?.descriptionUrls.split(',') : [],
      // 总费用
      allPrice: ((parseFloat(res?.data?.pgPrice) || 0) + (parseFloat(res?.data?.ysPrice) || 0) + (parseFloat(res?.data?.fwPrice) || 0)).toFixed(),
    });
    if(res?.data?.payType) {
      payType.value = res?.data?.payType - 1;
    }
  })
}
// 支付
const fnPayBef = async (item: any) => {
  // 记录付款方式
  if(!item?.id) return;
  const resBef = await afterSaledit({
    id: item?.id,
    payType: payType.value + 1,
    fsType: payType.value == 5 ? fsType.value + 1 : '',
  });
  if(resBef?.code != 200) {
    Toast({
      className: 'hierarchy',
      type: 'fail',
      message: 'Payment failed!Please try again.'
    });
    return;
  }
  // 弹框消失
  dialogStore?.closeDialog();
  Toast({
    className: 'hierarchy',
    type: 'success',
    message: proxy?.$commonTitObj?.common?.successOperationText || ''
  });
  // 支付
  let payTypeStr = payType.value + 1;
  if(payTypeStr == 4 || payTypeStr == 7) {
    // 在线支付
    await fnPay({
      ...item,
      payType: payType.value + 1,
      fsType: payType.value == 5 ? fsType.value + 1 : '',
    });
  } else if(payTypeStr == 8) {
    // 本地在线支付
    await fnPayLocalCurrency({
      ...item,
      payType: payType.value + 1,
      fsType: payType.value == 5 ? fsType.value + 1 : '',
    });
  } else if(payTypeStr == 9) {
    await fnPayCreditCard({
      ...item,
      payType: payType.value + 1,
      fsType: payType.value == 5 ? fsType.value + 1 : '',
    });
  }
}
const fnPay = async (item: any) => {
  if(!item?.orderId) return;
  if(!(item?.payType && (item?.payType == 4 || item?.payType == 7))) {
    Toast({
      className: 'hierarchy',
      message: t('orderConfirm.payTypeHint')
    });
    return;
  }
  // Dialog.confirm({
  //   title: ' ',
  //   message: t('orderConfirm.payHint'),
  //   confirmButtonText: proxy?.$commonTitObj?.common?.confirmText || '',
  //   cancelButtonText: proxy?.$commonTitObj?.common?.cancelText || '',
  // }).then(async () => {
    // 支付接口
    Toast.loading({
      className: 'hierarchy',
      duration: 0,
      forbidClick: true,
      // message: "loading...",
    });
    await orderPay({ afOrderId: item?.id, orderIds: [item?.orderId], payType: item?.payType }).then(res => {
      Toast.clear();
      if(res?.msg) window.open(res?.msg);
      // router.push({ path: '/pay', query: { id: route?.query?.id, status: '1' } });
    }).catch(() => {
      Toast.clear();
      Toast({
        className: 'hierarchy',
        type: 'fail',
        message: 'Payment failed!Please try again.'
      });
    });
  // })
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
  // Dialog.confirm({
  //   title: ' ',
  //   message: t('orderConfirm.payHint'),
  //   confirmButtonText: proxy?.$commonTitObj?.common?.confirmText || '',
  //   cancelButtonText: proxy?.$commonTitObj?.common?.cancelText || '',
  // }).then(async () => {
    window.open('https://www.xtransfer.com/cashier/purchase-order/@mylink/80da579cd614435b9e9c6a0105ebd6cc');
  // })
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
    // 弹框消失
    dialogStore?.closeDialog();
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

onMounted(() => {
  fnDetail(mainId.value);
});
</script>

<style lang="scss" scoped>
// 账单
.bill-details-box {
  .data-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 14px;
  }
  .data-table th {
    text-align: left;
    background: #f9f9f9;
    padding: 12px;
    color: #666;
    font-weight: 500;
  }
  .data-table td {
    padding: 15px 12px;
    border-bottom: 1px solid #eee;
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
@media (max-width: $winW) {
  .pay-info-content {
    box-sizing: border-box;
    padding: 20px;
  }
  .order-list-btn {
    .btn-div {
      width: 100%;
    }
  }
}
</style>
