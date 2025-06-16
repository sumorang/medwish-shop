<template>
  <div class="after-sale-detail">
    <NavBarView title="After-sales Feedback"></NavBarView>
    <div class="after-sale-content">
      <div class="after-sale-box">
        <van-steps :active="stepsActive">
          <van-step v-for="item in dictObj['shop_after_sale_status']" :key="item?.dictValue">{{ item?.dictLabel }}</van-step>
        </van-steps>
      </div>
      <div class="after-sale-box">
        <div class="title-box">Basic Information</div>
        <div class="com-basic-item"><span>Order.No</span>{{ detailObj?.orderCode || '' }}</div>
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
              <imageCom :src="item?.pic" :srcList="[]" fit="contain" :lazy="true" :watermarkFlag="true" />
            </div>
            <div class="text-info">
              <h3 class="text-uniline-two">{{ item?.productName || '' }}</h3>
              <p class="text-uniline">
                {{ item?.productModel || '' }} <span>QTY: {{ item?.count || '' }}</span>
              </p>
              <div class="text-uniline selection-detail" style="margin-top: 5px;">
                <span v-for="itemTwo in item?.productSelectionVoList || []" :key="itemTwo?.id">
                  {{ itemTwo?.selectionKey }}: {{ itemTwo?.selectionValue }}
                  {{ itemTwo?.selectionPrice ? `(${ fnComCurrency(itemTwo?.selectionPrice).divide(100).format() })` : '' }}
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
  </div>
</template>

<script setup lang="ts">
import { Toast } from 'vant';
import { useI18n } from 'vue-i18n';
import { getDicts } from '@/api/system/dict/data';
import { afterSaleDetail } from '@/api/shop/common';
import NavBarView from "@/views/common/wrap/navBar.vue";
const { t } = useI18n();
const route = useRoute();
const router = useRouter();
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
  })
}
fnDetail(route?.query?.id);
</script>

<style lang="scss" scoped>
.after-sale-detail {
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
</style>
