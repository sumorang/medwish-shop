<template>
  <div class="brand-gou-all">
    <div class="brand-gou-bg">
      <div class="brand-gou-box brand-gou-pc">
        <div class="index-title-box pc-identical" style="color: #000;">
          Brand Zone
          <h6 class="text-uniline" style="padding-left: 0;color: #008016;">HIGH-QUALITY COOPERATION</h6>
          <div
            class="cursor flex-center transition-3 more-right-box"
            @click.stop="brandOwnShow = !brandOwnShow"
            :style="brandOwnShow ? 'color: #008016' : ''"
          >
            View All
            <el-icon :style="brandOwnShow ? 'color: #008016' : ''"><ArrowRightBold /></el-icon>
          </div>
        </div>
        <div class="brand-gou-cont">
          <el-row :gutter="10">
            <el-col
              :span="4"
              v-for="item in brandOwnShow ? brandList : brandList?.slice(0, 12)"
              :key="item?.id"
              style="display: flex;justify-content: center;align-items: center;"
            >
              <div
                class="brand-img-box"
                style="cursor: pointer;"
                @click="router.push({ path: '/product', query: { pageFlag: 'brand', brandId: item?.id, brandname: item?.name } })"
              >
                <imageCom :src="item?.logoUrl" :resizeFlag="[]" errorFlag="0" :srcList="[]" fit="contain" :lazy="true" />
              </div>
            </el-col>
          </el-row>
        </div>
      </div>
    </div>
    <div class="brand-gou-bg" style="margin-top: 15px;">
      <div class="brand-gou-box brand-gou-pc">
        <div v-if="leftNavList && leftNavList?.length > 0">
          <div class="index-title-box pc-identical" style="color: #000;margin-bottom: 10px;">
            Popular Products Recommendation
            <h6 class="text-uniline" style="padding-left: 0;color: #008016;">HIGH-QUALITY PRODUCTS</h6>
          </div>
          <div class="clearfix product-cont">
            <div class="clearfix com-list-pc">
              <!-- <el-affix
              v-if="leftNavList && leftNavList?.length > 0"
              target=".content-box"
              :offset="appStore?.winW > 1000 ? 130 : 165"
              class="com-left-affix"
            > -->
              <div class="com-left-affix" v-if="leftNavList && leftNavList?.length > 0">
                <div class="com-left-nav">
                  <div v-for="item in leftNavList" :key="item?.id">
                    <div class="transition-3 left-nav-item" :class="{ 'active': item?.id == leftNavIdObj?.departmentId }">
                      {{ item?.name }}<el-icon><ArrowRight /></el-icon>
                    </div>
                    <div v-for="itemTwo in item?.deviceCategoryVos || []" :key="itemTwo?.id">
                      <div
                        class="transition-3 left-nav-item"
                        :class="{ 'active': itemTwo?.id == leftNavIdObj?.id }"
                        @click="fnLeftNavClick(itemTwo, item)"
                        style="padding-left: 26px;"
                      >
                        {{ itemTwo?.name }}<el-icon><ArrowRight /></el-icon>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <!-- </el-affix> -->

              <div class="clearfix com-list-all-box" :class="{ 'solution-box' : leftNavList && leftNavList?.length > 0 }">
                <div style="box-sizing: border-box;padding-left: 24px;">
                  <div class="brand-model-box">
                    <div class="clearfix brand-model-title">
                      <div class="brand-model-left">BRAND NAME</div>
                      <div class="brand-model-right">RECOMMENDATION MODELS</div>
                    </div>
                    <div v-loading="loading">
                      <el-collapse class="brand-collapse">
                        <el-collapse-item title="Application Details" :name="item?.id" v-for="(item, index) in listArr" :key="item?.id">
                          <template #title>
                            <div style="width: 100%;" class="clearfix">
                              <div class="brand-model-left">
                                <div class="brand-model-img-box">
                                  <div class="img-box">
                                    <imageCom :src="item?.logoUrl" :resizeFlag="[]" errorFlag="0" :srcList="[]" fit="contain" :lazy="true" />
                                  </div>
                                  <div class="text-uniline text-box" :title="item?.name || ''">{{ item?.name || '' }}</div>
                                </div>
                              </div>
                              <div class="brand-model-right" style="height: 48px;overflow: hidden;">
                                <!-- 最多显示10个 -->
                                <div
                                  class="xinghao-box"
                                  v-for="itemTwo in (item?.productVoList || [])?.slice(0, 10)"
                                  :key="itemTwo?.id"
                                  @click.stop="router.push({ path: '/product-detail', query: { id: itemTwo.id, titleStr: itemTwo.productName } })"
                                >
                                  {{ itemTwo?.productModel }}
                                </div>
                              </div>
                            </div>
                          </template>
                          <div style="overflow: hidden;box-sizing: border-box;padding: 0 6px 0 12px;">
                            <div
                              class="xinghao-box"
                              v-for="itemTwo in (item?.productVoList || [])"
                              :key="itemTwo?.id"
                              @click.stop="router.push({ path: '/product-detail', query: { id: itemTwo.id, titleStr: itemTwo.productName } })"
                            >
                              {{ itemTwo?.productModel }}
                            </div>
                          </div>
                        </el-collapse-item>
                      </el-collapse>
                      <div class="com-list-no" style="padding: 0 10px;" v-if="!(listArr && listArr.length > 0)">
                        <div class="img">
                          <img src="@/assets/images/wishlistImg.png" alt="" />
                        </div>
                      </div>
                    </div>
                    <div class="note-box">
                      Note: The Top Ten brand data is sourced from global medical device market share reports, industry authority rankings, and
                      MedWish platform transactiondata
                    </div>
                    <!-- 分页 -->
                    <pagination
                      v-if="listArr && listArr.length > 0"
                      class="com-page-pc"
                      v-show="total > 0"
                      :total="total"
                      v-model:page="queryParams.pageNum"
                      v-model:limit="queryParams.pageSize"
                      @pagination="getList"
                      :autoScroll="false"
                      :pageSizes="[12, 24, 36, 60]"
                    />
                  </div>
                  <!-- 免责说明 -->
                  <div class="liability-exemption-box">
                    <p style="margin-bottom: 10px;">[Disclaimer]</p>
                    <p>
                      Disclaimer: All Product-Related Data In This Section is Sourced From Publicly Available Information From The Brand Or Other
                      Legally Disclosed Third-Party Information Channels. This Information is For Reference Only. The brands and logos listed in this
                      section belong to their respective owners and are for industry information reference only.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 跳转供应商 -->
        <div class="gys-box">
          <!-- 左侧文本区域 -->
          <div style="color: #212121; line-height: 1.5;">
            <div style="font-size: 16px; font-weight: 600; margin-bottom: 4px;">SUPPLIER ONBOARDING</div>
            <div style="font-size: 14px; color: #424242;">
              Connect Directly With High-Intent Buyers, Access Exclusive Procurement Leads,
              <br />And Grow Your Sales Channels Through Our Trusted Network.
            </div>
          </div>

          <!-- 右侧 Apply Now 按钮 -->
          <button class="btn-gys" @click="fnGoUrl('https://www.medwish.com/gys/login')">
            Apply Now
            <el-icon style="font-size: 16px;"><ArrowRightBold /></el-icon>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { listbrand, listbrandOutClassify } from '@/api/shop/common';
import useUserStore from '@/store/modules/user';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
const userStore = useUserStore();
const route = useRoute();
const router = useRouter();

// 自有品牌
const brandOwnShow = ref(false as any);
const brandList = ref([] as any);
const fnGetBrandList = () => {
  listbrand({ type: 1, pageNum: 1, pageSize: 10000 }).then(res => {
    brandList.value = res?.rows || [];
  })
}
fnGetBrandList();

// 跳转
const fnGoUrl = (url) => {
  if (url) window.open(url, '_blank')
}

// 左边分类
const leftNavList = ref([] as any);
const leftNavIdObj = ref({} as any);
const fnGetLeftNavList = () => {
  listbrandOutClassify().then(res => {
    leftNavList.value = res?.data || [];
    if(leftNavList.value && leftNavList.value?.length > 0) {
      // 处理数据
      let count = 0;
      for(var i = 0; i < leftNavList.value?.length; i++) {
        let item = leftNavList.value[i] || {};
        let itemArr = item?.deviceCategoryVos || [];
        for(var j = 0; j < itemArr?.length; j++) {
          let itemTwo = itemArr[j] || {};
          if(itemTwo?.departmentId && count == 0) {
            leftNavIdObj.value = {
              departmentId: itemTwo?.departmentId,
              id: itemTwo?.id,
            };
            fnRefresh();
            count++;
            break;
          }
        }
      }
    }
  })
}
fnGetLeftNavList();
const fnLeftNavClick = (itemTwo: any, item: any = {}) => {
  leftNavIdObj.value = {
    departmentId: itemTwo?.departmentId,
    id: itemTwo?.id,
  };
  fnRefresh();
}
// list
const loading = ref(false as boolean);
const listArr = ref([] as any);
const total = ref(0);
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
});
const getList = () => {
  loading.value = true;
  listbrand({
    ...queryParams.value,
    type: 2,
    deviceCategoryId: leftNavIdObj.value?.id || '',
  }).then(res => {
    loading.value = false;
    listArr.value = res.rows || [];
    total.value = res.total;
  }).catch(() => {
    loading.value = false;
  })
}
const fnRefresh = () => {
  queryParams.value = {
    pageNum: 1,
    pageSize: 10,
  };
  getList();
}
</script>

<style lang="scss" scoped>
.brand-gou-all {
  background-color: #E5E5E5;
  padding-top: 10px;
  .brand-gou-bg {
    background-color: #fff;
  }
}
.brand-gou-pc {
  width: 1200px;
  max-width: 96%;
  margin: 0 auto;
  background-color: #fff;
  box-sizing: border-box;
  padding: 15px 0 30px 0 !important;
}
.com-list-all-box {
  width: 100%;
  height: auto;
  &.solution-box {
    float: right;
    width: calc(100% - 285px);
    min-width: calc(100% - ((100% - 60px) / 4));
  }
}
.com-left-affix {
  float: left;
  width: 285px !important;
  max-width: calc((100% - 60px) / 4) !important;
}
:deep.com-left-nav {
  width: 100%;
  background: #F6F6F6;
  box-sizing: border-box;
  padding: 0;
  border-radius: 8px;
  overflow: hidden;
  .left-nav-item {
    cursor: pointer;
    padding: 8px 16px;
    font-weight: 500;
    font-size: 14px;
    color: #666666;
    line-height: 24px;
    text-align: left;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #ebebeb;
    &:last-child {
      border: 0;
    }
    .el-icon {
      font-size: 14px;
      color: #666666;
    }
    &:hover {
      // font-size: 16px;
      background-color: #fff;
      color: var(--theme-green);
      box-shadow: 0 0 5px rgba(0, 0, 0, .06);
      .el-icon {
        color: var(--theme-green);
      }
    }
    &.active {
      font-weight: bold;
      background-color: #e9e7e7;
      color: var(--theme-green);
      .el-icon {
        color: var(--theme-green);
      }
    }
  }
}
//
.brand-model-box {
  border: 1px solid #ebebeb;
  border-radius: 8px;
  box-sizing: border-box;
  padding: 20px;
}
.brand-model-title {
  font-size: 14px;
  line-height: 1.6;
  color: #666666;
  box-sizing: border-box;
  padding: 15px 0;
}
.brand-model-left {
  float: left;
  width: 200px;
  box-sizing: border-box;
  padding: 0 16px;
}
.brand-model-right {
  float: right;
  width: calc(100% - 203px);
  box-sizing: border-box;
  padding: 0 16px;
}
.brand-model-img-box {
  .img-box {
    float: left;
    margin-top: 6px;
    width: 36px;
    height: 36px;
    border: 1px solid #dbdbdb;
    border-radius: 4px;
    overflow: hidden;
  }
  .text-box {
    float: right;
    width: calc(100% - 45px);
    font-weight: bold;
    color: #000;
  }
}
.xinghao-box {
  cursor: pointer;
  display: inline-block;
  vertical-align: top;
  height: 36px;
  margin-top: 6px;
  margin-right: 6px;
  line-height: 36px;
  box-sizing: border-box;
  padding: 0 10px;
  border: 1px solid #dbdbdb;
  border-radius: 4px;
  background-color: #fff;
  color: #303133;
  &:hover {
    color: var(--theme-green);
  }
}
.note-box {
  font-size: 14px;
  color: #333;
  line-height: 1.5;
  padding: 12px 16px;
  background-color: #f8f9fa;
  margin-top: 20px;
  position: relative;
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 3px;
    height: 100%;
    background-color: #dbdbdb;
  }
}
.liability-exemption-box {
  box-sizing: border-box;
  padding: 20px 20px;
  color: #666;
  font-size: 12px;
  line-height: 1.4;
}
.gys-box {
  margin-top: 20px;
  background-color: #e8f5e9;
  padding: 30px 30px 30px 50px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 4px;
  width: 100%;
  box-sizing: border-box;
  .btn-gys {
    background-color: #2e7d32; /* 深绿色按钮背景 */
    color: white;
    border: none;
    border-radius: 20px;
    padding: 10px 30px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 8px;
  }
}
</style>
