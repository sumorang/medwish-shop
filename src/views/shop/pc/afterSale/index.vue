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
            @keyup.enter="onSearchOrder"
          >
            <template #suffix>
              <el-icon @click="onSearchOrder" size="18" color="#666666">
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
                <el-col :span="12">{{ $t("orderCom.orderIdStr") }}: {{ item?.orderCode || '' }} </el-col>
                <el-col :span="12">{{ $t("orderCom.createTimeStr") }}: {{ item?.orderCreateTime || '' }}</el-col>
              </el-row>
            </div>
            <div class="right-icon">
              <van-icon :name="item?.detailFlag ? 'arrow-up' : 'arrow-down'" />
            </div>
          </div>
          <div class="order-detail-li" v-if="item?.detailFlag">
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
                    <imageCom :src="itemTwo?.pic" :srcList="[]" fit="contain" :lazy="true" :watermarkFlag="true" />
                  </div>
                  <div class="text-info-box">
                    <h3 class="text-uniline">{{ itemTwo?.productName || '' }}</h3>
                    <p>
                      {{ itemTwo?.productModel || '' }} <span>QTY: {{ itemTwo?.count || '' }}</span>
                    </p>
                    <div class="text-uniline selection-detail" style="margin-top: 5px;">
                      <span v-for="itemThree in itemTwo?.productSelectionVoList || []" :key="itemThree?.id">
                        {{ itemThree?.selectionKey }}: {{ itemThree?.selectionValue }}
                        {{ itemThree?.selectionPrice ? `(${ fnComCurrency(itemThree?.selectionPrice).divide(100).format() })` : '' }}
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
          <div class="cleaxfix order-list-li" v-else>
            <div class="img" v-if="item?.descriptionUrls">
              <imageCom :src="item?.descriptionUrls.split(',')[0]" :srcList="[]" fit="contain" :lazy="true" />
            </div>
            <div class="text-box">{{ item?.descriptionContent }}</div>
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
import { Toast } from "vant";
import { useI18n } from 'vue-i18n';
import { getAfterSaleList } from '@/api/shop/common';
import LeftNavView from "@/views/common/pc/leftNav.vue";
import useUserStore from '@/store/modules/user';
import useAppStore from '@/store/modules/app';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const route = useRoute();
const router = useRouter();

// 搜索
const searchOrderVal = ref('');
const onSearchOrder = () => {
  listArr.value = [];
  total.value = 0;
  queryParams.value.pageNum = 1;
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
  //   duration: 0,
  //   forbidClick: true,
  //   message: "loading...",
  // });
  await getAfterSaleList({
    ...queryParams.value,
    orderCode: searchOrderVal.value || ''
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
      &:last-child {
        background-color: var(--theme-green);
        color: #fff;
      }
      &:hover {
        font-size: 14px;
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
</style>
