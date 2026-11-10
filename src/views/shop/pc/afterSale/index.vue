<template>
  <div class="order-pc">
    <div class="clearfix com-leftnav-cont">
      <div class="leftnav-box">
        <LeftNavView :navActive="2"></LeftNavView>
      </div>
      <div class="right-content" v-if="listArr && listArr.length > 0">
        <div class="search-order-box">
          <el-input
            v-model.trim="searchOrderVal"
            type="text"
            ref="searchValRef"
            size="large"
            auto-complete="off"
            placeholder="Please enter order No."
            @keyup.enter="onSearchOrder()"
          >
            <template #suffix>
              <el-icon @click="onSearchOrder()" size="18" color="#666666">
                <Search />
              </el-icon>
            </template>
          </el-input>
        </div>
        <!-- 售后 -->
        <div class="order-list-box" v-for="(item, index) in listArr" :key="item?.id || index">
          <!-- 绿色头部 -->
          <div class="order-list-title" @click="item.detailFlag = !item?.detailFlag">
            <div class="title-text">
              <el-row :gutter="10">
                <el-col :span="12">{{ $t("orderCom.orderIdStr") }}: {{ item?.id || '' }} </el-col>
                <el-col :span="12">Status: {{ item?.statusLabel || '' }}</el-col>
              </el-row>
            </div>
            <div class="right-icon">
              <van-icon :name="item?.detailFlag ? 'arrow-up' : 'arrow-down'" />
            </div>
          </div>
          <div class="order-detail-li" v-if="item?.detailFlag">
            <!-- 进度条 -->
            <div class="stepper">
              <div
                class="step-item"
                :class="(parseFloat(dict.value) <= parseFloat(item?.status)) ? 'completed' : ''"
                v-for="(dict, index) in shop_after_sale_status"
                :key="index"
              >
                <span class="step-number">{{ parseFloat(index + '') + 1 }}</span>
                <span>{{ dict?.label || '' }}</span>
              </div>
            </div>
            <el-collapse v-model="collapseAct" style="width: calc(100% - 20px);margin-left: 10px;">
              <!-- 申请详情 -->
              <el-collapse-item title="Application Details" name="1">
                <div>
                  <!-- 灰色top -->
                  <div class="order-detail-sale-top">
                    <el-row :gutter="0">
                      <el-col :span="12">
                        <div class="top-box">
                          <span class="title-text">{{ $t("orderCom.orderPiStr") }}：</span>{{ item?.piNo || '' }}
                        </div>
                      </el-col>
                      <el-col :span="12">
                        <div class="top-box">
                          <span class="title-text">{{ $t("orderCom.afterSaleIdStr") }}：</span>{{ item?.id || '' }}
                        </div>
                      </el-col>
                    </el-row>
                  </div>
                  <div class="order-detail-sale-box">
                    <div class="titele-box">
                      After-sale Service<span>{{ item?.createTime || '' }}</span>
                    </div>
                    <div class="order-detail-sale-top">
                      <el-row :gutter="0">
                        <el-col :span="12">
                          <div class="top-box"><span class="title-text">Status：</span>{{ item?.statusLabel || '' }}</div>
                        </el-col>
                        <el-col :span="12">
                          <div class="top-box"><span class="title-text">Type：</span>{{ item?.typesLabel || '' }}</div>
                        </el-col>
                      </el-row>
                    </div>
                    <div class="order-detail-product" v-if="item?.orderItemVOList && item?.orderItemVOList.length > 0">
                      <div class="title-text-box">Products</div>
                      <div class="clearfix order-detail-product-item" v-for="(itemTwo, indexTwo) in item?.orderItemVOList || []" :key="indexTwo">
                        <div class="img">
                          <imageCom :src="itemTwo?.pic" :resizeFlag="[ 120 ]" :srcList="[]" fit="contain" :lazy="true" :watermarkFlag="true" />
                        </div>
                        <div class="text-info-box">
                          <h3 class="text-uniline">{{ itemTwo?.productName || '' }}</h3>
                          <p>
                            {{ itemTwo?.productModel || '' }} <span>QTY: {{ itemTwo?.count || '' }}</span>
                          </p>
                          <div class="text-uniline selection-detail notranslate" style="margin-top: 5px;">
                            <span v-for="itemThree in itemTwo?.productSelectionVoList || []" :key="itemThree?.id">
                              {{ itemThree?.selectionKey }}: {{ itemThree?.selectionValue }}
                              {{ itemThree?.selectionPrice ? `(${ proxy?.fnComCurrency(itemThree?.selectionPrice).divide(100).format() })` : '' }}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="order-detail-img-box" v-if="item?.nameplateUrls">
                      <div class="title-box-h3">Product Nameplate</div>
                      <div class="order-detail-img" v-for="(itemTwo, indexTwo) in item?.nameplateUrls.split(',') || []" :key="indexTwo">
                        <imagePreview :width="80" :height="80" :src="itemTwo" :preview-src-list="[ itemTwo ]" fit="contain" />
                      </div>
                    </div>
                    <div class="order-detail-sale-top" style="margin-top: 12px;">
                      <el-row :gutter="0">
                        <el-col :span="12">
                          <div class="top-box"><span class="title-text">Whether the warrantry: </span>{{ item?.underWarrantyStatus || '' }}</div>
                        </el-col>
                        <el-col :span="12" v-if="item?.status == 2">
                          <div class="top-box">
                            <span class="title-text">Warranty expense: </span>
                            <span style="color: #F86339;">{{ item?.warrantyExpense || 'To be confirmed' }}</span>
                          </div>
                        </el-col>
                      </el-row>
                    </div>
                    <div class="order-detail-img-box">
                      <div class="title-box-h3">Description</div>
                      <div
                        class="order-detail-img"
                        v-if="item?.descriptionUrls"
                        v-for="(itemTwo, indexTwo) in item?.descriptionUrls.split(',') || []"
                        :key="indexTwo"
                      >
                        <imagePreview :width="80" :height="80" :src="itemTwo" :preview-src-list="[ itemTwo ]" fit="contain" />
                      </div>
                      <div style="margin-top: 12px;">{{ item?.descriptionContent }}</div>
                    </div>
                  </div>
                  <div class="order-detail-sale-box">
                    <div class="titele-box">Contact Information</div>
                    <div class="order-detail-sale-top" style="margin-top: 12px;">
                      <el-row :gutter="0">
                        <el-col :span="12">
                          <div class="top-box"><span class="title-text">Nation: </span>{{ item?.contactNation || '' }}</div>
                        </el-col>
                        <el-col :span="12">
                          <div class="top-box">
                            <span class="title-text">state/city: </span>
                            <span>{{ item?.contactCity || '' }}</span>
                          </div>
                        </el-col>
                        <el-col :span="24">
                          <div class="top-box" style="margin-top: 11px;">
                            <span class="title-text">Cucstomer Address: </span>
                            <span>{{ item?.contactAddress || '' }}</span>
                          </div>
                        </el-col>
                        <el-col :span="24">
                          <div class="top-box" style="margin-top: 11px;">
                            <span class="title-text">Call Number: </span>
                            <span>{{ item?.contactPhone || '' }}</span>
                          </div>
                        </el-col>
                        <el-col :span="24">
                          <div class="top-box" style="margin-top: 11px;">
                            <span class="title-text">Contact name: </span>
                            <span>{{ item?.contactName || '' }}</span>
                          </div>
                        </el-col>
                      </el-row>
                    </div>
                  </div>
                  <div class="order-detail-sale-box" v-if="item?.diagnosticResults">
                    <div class="titele-box">Diagnostic results</div>
                    <div class="com-editor-detail html-box">
                      <div class="ql-container ql-snow com-detail-box">
                        <div class="ql-editor">
                          <div v-html="item?.diagnosticResults"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="order-detail-sale-box">
                    <div class="titele-box">Service Hotline</div>
                    <div class="order-detail-sale-top">
                      <el-row :gutter="0">
                        <el-col :span="24">
                          <div class="top-box">
                            <span>Tangshi,Zhangjiagang,Jiangsu,China.</span>
                          </div>
                        </el-col>
                        <el-col :span="24">
                          <div class="top-box" style="margin-top: 11px;">
                            <span>+86-512-56382825</span>
                          </div>
                        </el-col>
                      </el-row>
                    </div>
                  </div>
                </div>
              </el-collapse-item>
              <!-- 账单详情 -->
              <el-collapse-item title="Bill details" name="2">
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
                        <td class="notranslate">{{ proxy?.fnComCurrency(item?.pgPrice || 0).divide(100).format() }}</td>
                      </tr>
                      <tr>
                        <td>Freight</td>
                        <td class="notranslate">{{ proxy?.fnComCurrency(item?.ysPrice || 0).divide(100).format() }}</td>
                      </tr>
                      <tr>
                        <td>Service Fee</td>
                        <td class="notranslate">{{ proxy?.fnComCurrency(item?.fwPrice || 0).divide(100).format() }}</td>
                      </tr>
                      <tr style="background:#fff;">
                        <td colspan="2" style="text-align:right; border-bottom:none;">
                          <strong>Total:</strong>
                          <span class="price-text notranslate" style="font-size:18px; color:var(--theme-green); border-bottom:none;">
                            {{ proxy?.fnComCurrency((((parseFloat(item?.pgPrice) || 0) + (parseFloat(item?.ysPrice) || 0) + (parseFloat(item?.fwPrice) || 0)).toFixed() || 0)).divide(100).format() }}
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <div v-if="!(item?.fwStart == '1' || item?.fwStart == '2')" style="color: #1890ff;font-size: 12px;margin-bottom: 10px;">
                    The fee will be calculated and displayed within 12 hours.
                  </div>
                  <el-row :gutter="0" v-if="item?.receiptFileUrl">
                    <el-col :span="24">
                      <div class="order-detail-info-item">
                        <h3>{{ $t('orderCom.bankReceiptStr') }}</h3>
                        <div class="file-info-item">
                          <div
                            class="file-item"
                            v-for="(itemTwo, indexTwo) in item?.receiptFileUrl.split(',') || []"
                            :key="indexTwo"
                            @click="fnGoUrl(itemTwo)"
                          >
                            <i class="icon-shop icon-shop-certificate"></i>
                            {{ 'proof' + (parseFloat(indexTwo + '') + 1) }}
                          </div>
                        </div>
                      </div>
                    </el-col>
                  </el-row>
                </div>
              </el-collapse-item>
              <!-- 服务情况 -->
              <el-collapse-item title="Service situation" name="3">
                <ServiceSituationView v-if="item?.id" :aftersaleId="item?.id"></ServiceSituationView>
              </el-collapse-item>
            </el-collapse>
          </div>
          <div class="cleaxfix order-list-li" v-else>
            <div class="img" v-if="item?.descriptionUrls">
              <imageCom :src="item?.descriptionUrls.split(',')[0]" :resizeFlag="[ 100 ]" :srcList="[]" fit="contain" :lazy="true" />
            </div>
            <div class="text-box">{{ item?.descriptionContent }}</div>
          </div>
          <div style="clear: both;"></div>
          <!-- 按钮 -->
          <div class="order-list-btn" style="margin-top: 12px;" v-if="item?.detailObj?.status ? (item?.detailObj?.status == 0) : (item?.status == 0)">
            <template
              v-if="item?.fwStart == '2' && ((item?.pgPrice && parseFloat(item?.pgPrice) > 0) || (item?.ysPrice && parseFloat(item?.ysPrice) > 0) || (item?.fwPrice && parseFloat(item?.fwPrice) > 0))"
            >
              <!-- 支付 -->
              <div class="btn-div transition-3 btn-item" @click.stop="fnDialogPay(item)">Pay now</div>
              <!-- 上传水单 -->
              <div class="btn-div">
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
            </template>
            <template v-else-if="item?.fwStart == '1'">
              <!-- 确认费用 -->
              <div class="btn-div transition-3 btn-item" @click.stop="fnDialogFeeConfirm(item)">Fee Confirmation</div>
            </template>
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
import { Toast, Dialog } from "vant";
import { useI18n } from 'vue-i18n';
import { getAfterSaleList, uploadFile, uploadReceiptAftersale, afterSaledit } from '@/api/shop/common';
import LeftNavView from "@/views/common/pc/leftNav.vue";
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

const collapseAct = ref(['2'] as any);

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
const { shop_after_sale_status } = toRefs<any>(proxy?.useDict("shop_after_sale_status"));

// 搜索
const searchOrderVal = ref('');
const onSearchOrder = (pageNum: any = 1) => {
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
} as any);
const getList = async () => {
  // Toast.loading({
  //   className: 'hierarchy',
  //   duration: 0,
  //   forbidClick: true,
  //   message: "loading...",
  // });
  await getAfterSaleList({
    ...queryParams.value,
    id: searchOrderVal.value || ''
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
        }
      }
    })
    .catch(() => {
      // Toast.clear();
    });
};
getList();

// 付钱
const fnDialogPay = (item: any = {}) => {
  if(!item?.id) return;
  dialogStore.openDialog({
    title: "Pay",
    class: "com-dialog-box com-dialog-title",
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
      onSearchOrder(queryParams.value?.pageNum);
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
  padding: 20px 32px;
  .order-list-li {
    box-sizing: border-box;
    padding: 20px 20px 0;
    .img {
      float: left;
      width: 112px;
      height: 112px;
    }
    .text-box {
      float: right;
      width: calc(100% - 128px);
      font-size: 12px;
      color: #666666;
      line-height: 14px;
      text-align: left;
      padding-top: 14px;
      word-break: break-all;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 6;
      overflow: hidden;
    }
  }
  .order-detail-sale-top {
    background: #F6F6F6;
    padding: 16px 20px;
    font-weight: 600;
    font-size: 14px;
    color: #000000;
    line-height: 16px;
    text-align: left;
    border-radius: 4px;
    .top-box {
      text-align: left;
    }
    .title-text {
      font-weight: 500;
      color: #666666;
      text-transform: capitalize;
    }
  }
  .order-detail-sale-box {
    padding-top: 36px;
    .titele-box {
      margin-bottom: 12px;
      box-sizing: border-box;
      padding-left: 12px;
      font-weight: 600;
      font-size: 16px;
      color: #000000;
      line-height: 24px;
      text-align: left;
      position: relative;
      &>span {
        margin-left: 20px;
        font-size: 12px;
        color: #666666;
      }
      &::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        width: 4px;
        height: 24px;
        background: var(--theme-green);
      }
    }
  }
  .order-detail-product {
    margin-top: 12px;
    background: #F6F6F6;
    border-radius: 4px;
    overflow: hidden;
    .title-text-box {
      box-sizing: border-box;
      padding: 16px 20px 8px;
      font-weight: 600;
      font-size: 14px;
      color: #000000;
      line-height: 16px;
      text-align: left;
      text-transform: capitalize;
    }
    .order-detail-product-item {
      box-sizing: border-box;
      padding: 12px 24px;
      border-bottom: 1px solid #DDDDDD;
      .img {
        float: left;
        width: 112px;
        height: 112px;
        background-color: #fff;
        border-radius: 8px;
        overflow: hidden;
      }
      .text-info-box {
        float: right;
        width: calc(100% - 136px);
        font-size: 16px;
        color: #666666;
        line-height: 19px;
        text-align: left;
        box-sizing: border-box;
        padding-top: 13px;
        p {
          margin-top: 13px;
          font-size: 14px;
          color: #999999;
          line-height: 16px;
          text-align: left;
          span {
            float: right;
            color: #666666;
          }
        }
      }
      &:last-child {
        border: 0;
      }
    }
  }
  .order-detail-img-box {
    margin-top: 12px;
    background: #F6F6F6;
    border-radius: 4px;
    box-sizing: border-box;
    padding: 16px 20px;
    font-weight: 400;
    font-size: 12px;
    color: #666666;
    line-height: 14px;
    text-align: left;
    .title-box-h3 {
      font-weight: 600;
      font-size: 14px;
      color: #000000;
      line-height: 16px;
      text-align: left;
      margin-bottom: 6px;
      text-transform: capitalize;
    }
    .order-detail-img {
      display: inline-block;
      vertical-align: top;
      width: 80px;
      height: 80px;
      border-radius: 5px;
      margin-right: 18px;
      margin-top: 10px;
    }
  }
  .html-box {
    background: #F6F6F6;
    border-radius: 4px;
    box-sizing: border-box;
    padding: 16px 20px;
  }
  //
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
        font-weight: 600;
        font-weight: 500;
        font-size: 16px;
        color: #000000;
        line-height: 1.2;
        margin-bottom: 10px;
      }
      h5 {
        font-size: 16px;
        color: #666666;
        line-height: 1.2;
        margin-bottom: 10px;
      }
      p {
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
// 进度条
.stepper {
  display: flex;
  justify-content: space-between;
  background: #fff;
  padding: 20px;
  border-radius: 4px;
  box-shadow: var(--card-shadow);
  .step-item {
    display: flex;
    align-items: center;
    font-size: 14px;
    color: #ccc;
  }
  .step-item.active {
    color: var(--primary-green);
    font-weight: bold;
  }
  .step-item.completed {
    color: var(--text-dark);
  }
  .step-number {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: #eee;
    color: #999;
    text-align: center;
    line-height: 24px;
    margin-right: 8px;
    font-size: 12px;
  }
  .step-item.active .step-number {
    background: var(--primary-green);
    color: #fff;
  }
  .step-item.completed .step-number {
    background: #e6f4ea;
    color: var(--primary-green);
  }
}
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
</style>
