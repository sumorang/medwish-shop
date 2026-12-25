<template>
  <div class="matching-layout">
    <div class="add-cart-btn-box">
      <el-button @click.stop="fnAddCart" style="width: 100%;" type="primary" size="large" color="#008016">Add to cart</el-button>
    </div>
    <van-checkbox-group v-model="checkboxList" ref="checkboxGroup">
      <div>
        <el-container>
          <el-aside width="300px" style="background-color: #fff;padding: 0;padding-top: 70px;">
            <div
              v-for="(item, index) in checkboxAllList"
              :key="item?.productModel + '' + index"
              :style="(!(item?.resultList && item?.resultList?.length > 0) || (checkRecordObj[item?.sequenceNo] && checkRecordObj[item?.sequenceNo]?.length > 0)) ? 'opacity: 0.6;' : ''"
            >
              <div class="matching-aside-box" :class="leftCheckIndex == index ? 'active' : ''" @click="leftCheckIndex = index;">
                <div class="icon-box">
                  <template v-if="item?.resultList && item?.resultList?.length > 0">
                    <el-icon v-if="(checkRecordObj[item?.sequenceNo] && checkRecordObj[item?.sequenceNo]?.length > 0)" style="color: #16a34a;">
                      <CircleCheck />
                    </el-icon>
                    <el-icon v-else><Connection /></el-icon>
                  </template>
                  <template v-else>
                    <el-icon style="color: #ea580c;"><Refresh /></el-icon>
                  </template>
                </div>
                <div class="right-box">
                  <h3 class="text-uniline">{{ item?.productName || '' }} {{ item?.productModel }}</h3>
                  <p>
                    <template v-if="item?.resultList && item?.resultList?.length > 0">
                      <span v-if="(checkRecordObj[item?.sequenceNo] && checkRecordObj[item?.sequenceNo]?.length > 0)" style="color: #16a34a;">
                        Selected
                      </span>
                      <span v-else>
                        Matches: <span class="num-text">{{ item?.resultList?.length || 0 }}</span>
                      </span>
                    </template>
                    <template v-else>
                      <span style="color: #ea580c;">Manual Inquiry</span>
                    </template>
                    <span class="index-text">#00{{ parseFloat(index + '') + 1 }}</span>
                  </p>
                </div>
              </div>
            </div>
          </el-aside>
          <el-main style="padding: 0;">
            <div class="matching-main-box">
              <div
                class="matching-main-el"
                v-for="(item, index) in checkboxAllList"
                :key="item?.productModel + '' + index"
                :class="leftCheckIndex == index ? 'active' : ''"
              >
                <div class="list-title-box">
                  <div class="top-box">
                    <div class="flex items-center left-box">
                      <el-icon><Document /></el-icon>
                      <h3 class="font-semibold text-gray-700">Product Information</h3>
                    </div>
                    <div class="flex items-center space-x-3">
                      <span>Item ID: #00{{ parseFloat(index + '') + 1 }}</span>
                      <el-button
                        v-if="!(item?.resultList && item?.resultList?.length > 0)"
                        style="margin-left: 12px;"
                        size="small"
                        type="success"
                        plain
                      >
                        New Inquiry Request
                      </el-button>
                    </div>
                  </div>
                  <div class="bottom-box">
                    <el-row :gutter="10">
                      <el-col :span="5">
                        <div class="bg-blue-50/40 border border-blue-100 title-bottom-box" style="border-radius: 8px;">
                          <div class="text-[10px] text-gray-500 mb-0.5">Product Name</div>
                          <div class="text-[14px] font-medium text-gray-800 line-clamp-1">
                            {{ item?.productName || '-' }} {{ item?.productModel }}
                          </div>
                        </div>
                      </el-col>
                      <el-col :span="5">
                        <div class="bg-blue-50/40 border border-blue-100 title-bottom-box" style="border-radius: 8px;">
                          <div class="text-[10px] text-gray-500 mb-0.5">Brand</div>
                          <div class="text-[14px] font-medium text-gray-800 line-clamp-1">{{ item?.brand || '-' }}</div>
                        </div>
                      </el-col>
                      <el-col :span="5">
                        <div class="bg-blue-50/40 border border-blue-100 title-bottom-box" style="border-radius: 8px;">
                          <div class="text-[10px] text-gray-500 mb-0.5">Min Price</div>
                          <div class="text-[14px] font-medium text-gray-800 line-clamp-1">{{ item?.minPrice || '-' }}</div>
                        </div>
                      </el-col>
                      <el-col :span="5">
                        <div class="bg-blue-50/40 border border-blue-100 title-bottom-box" style="border-radius: 8px;">
                          <div class="text-[10px] text-gray-500 mb-0.5">Max Price</div>
                          <div class="text-[14px] font-medium text-gray-800 line-clamp-1">{{ item?.maxPrice || '-' }}</div>
                        </div>
                      </el-col>
                      <el-col :span="4">
                        <div class="bg-blue-50/40 border border-blue-100 title-bottom-box" style="border-radius: 8px;">
                          <div class="text-[10px] text-gray-500 mb-0.5">Quantity</div>
                          <div class="text-[14px] font-medium text-gray-800 line-clamp-1">{{ item?.quantity || '-' }}</div>
                        </div>
                      </el-col>
                    </el-row>
                  </div>
                </div>
                <div class="cart-all-box" :key="leftCheckIndex">
                  <h3 class="text-[16px] font-bold text-gray-800 flex items-center" style="margin-bottom: 12px;">
                    Recommended Matches
                    <span class="text-[12px] font-normal text-gray-500 bg-gray-200 rounded-full" style="padding: 2px 8px;margin-left: 8px;">
                      {{ item?.resultList?.length || 0 }} Candidates
                    </span>
                  </h3>
                  <div class="cart-all-cont-box">
                    <template v-if="(item?.resultList  && item?.resultList?.length > 0) && !item?.searchFlag">
                      <div
                        class="cart-all-cont-el"
                        v-for="(itemTwo, indexTwo) in item?.resultList || []"
                        :key="itemTwo?.productModel + '' + indexTwo"
                      >
                        <div class="left-cont">
                          <div class="img-box">
                            <imageCom
                              :src="itemTwo?.mainImgUrl"
                              :resizeFlag="[ 100 ]"
                              :srcList="[]"
                              fit="contain"
                              :lazy="true"
                              :watermarkFlag="true"
                            />
                          </div>
                          <div class="text-box">
                            <h4 class="text-uniline-two">{{ itemTwo?.productName || '' }} {{ item?.productModel }}</h4>
                            <p>{{ itemTwo?.productModel || '' }}</p>
                          </div>
                        </div>
                        <div class="right-cont">
                          <p class="text-uniline-two notranslate">
                            {{ proxy?.fnComPrice(itemTwo.activityPrice || itemTwo.productPrice || 0) }}
                          </p>
                          <van-checkbox
                            :name="itemTwo.id"
                            :ref="(el) => setShopCheckboxRef(el, item?.sequenceNo, itemTwo.id)"
                            @click="handleCheckClick(item, itemTwo)"
                          />
                        </div>
                      </div>
                    </template>
                    <!-- 询价单 -->
                    <template v-if="!(item?.resultList  && item?.resultList?.length > 0) || item?.searchFlag">
                      <div
                        style="margin-bottom: 20px;padding-top: 10px;padding-bottom: 10px;border-radius: 16px;border: 1px solid #e5e7eb;box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);"
                      >
                        <h3 class="text-[14px] font-bold text-gray-800 flex items-center" style="margin-bottom: 12px;padding: 0 20px;">
                          Add Manually
                        </h3>
                        <div style="box-sizing: border-box;padding: 0 20px;">
                          <div style="margin-bottom: 20px;">
                            <el-input
                              v-model="item.searchVal"
                              type="text"
                              ref="searchValRef"
                              size="large"
                              auto-complete="off"
                              placeholder="Search by name or model"
                            >
                              <template #append>
                                <el-button @click="onSearch(item?.searchVal, item)" size="large">Search</el-button>
                              </template>
                            </el-input>
                          </div>
                          <!--  -->
                          <div
                            class="cart-all-cont-el"
                            v-for="(itemTwo, indexTwo) in item?.resultList || []"
                            :key="itemTwo?.productModel + '' + indexTwo"
                          >
                            <div class="left-cont">
                              <div class="img-box">
                                <imageCom
                                  :src="itemTwo?.mainImgUrl"
                                  :resizeFlag="[ 100 ]"
                                  :srcList="[]"
                                  fit="contain"
                                  :lazy="true"
                                  :watermarkFlag="true"
                                />
                              </div>
                              <div class="text-box">
                                <h4 class="text-uniline-two">{{ itemTwo?.productName || '' }} {{ item?.productModel }}</h4>
                                <p>{{ itemTwo?.productModel || '' }}</p>
                              </div>
                            </div>
                            <div class="right-cont">
                              <p class="text-uniline-two notranslate">
                                {{ proxy?.fnComPrice(itemTwo.activityPrice || itemTwo.productPrice || 0) }}
                              </p>
                              <van-checkbox
                                :name="itemTwo.id"
                                :ref="(el) => setShopCheckboxRef(el, item?.sequenceNo, itemTwo.id)"
                                @click="handleCheckClick(item, itemTwo)"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        style="padding-top: 10px;padding-bottom: 10px;border-radius: 16px;border: 1px solid #e5e7eb;box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);"
                      >
                        <h3 class="text-[14px] font-bold text-gray-800 flex items-center" style="margin-bottom: 12px;padding: 0 20px;">
                          Create Inquiry
                        </h3>
                        <div class="enquiry-box" v-if="leftCheckIndex == index">
                          <EnquiryView :startObj="item" :key="refreshFormKey" @refreshMessageForm="refreshMessageForm"></EnquiryView>
                        </div>
                      </div>
                    </template>
                  </div>
                </div>
              </div>
            </div>
          </el-main>
        </el-container>
      </div>
    </van-checkbox-group>
  </div>
</template>

<script setup lang="ts">
import { Toast } from "vant";
import { changeShoppingCartListPP, getProductList } from '@/api/shop/common';
import { trackCartAddClick } from '@/utils/track';
import EnquiryView from "./enquiry.vue";
import useUserStore from '@/store/modules/user';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
const userStore = useUserStore();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

//
const shopCheckboxRefs = ref<Record<string, any>>({});
const setShopCheckboxRef = (el: any, sequenceNo: any, id: any) => {
  if (el) {
    shopCheckboxRefs.value[sequenceNo + '-' + id] = el;
  }
};
//
const checkRecordObj = ref({} as any);
const checkboxAllList = computed(() => {
  return appStore?.fileResultList || [];
});

const leftCheckIndex = ref(0 as any);
const checkboxList = ref([] as any);
// 加入购物车
const fnAddCart = async () => {
  // console.log(checkboxList.value);
  Toast.loading({
    className: 'hierarchy',
    duration: 0,
    forbidClick: true,
  });
  // 处理数据
  let subArr = [] as any;
  checkboxList.value.forEach((item: any) => {
    if(item) {
      checkboxAllList.value?.forEach((itemI: any) => {
        if(checkRecordObj.value[itemI?.sequenceNo] && checkRecordObj.value[itemI?.sequenceNo]?.indexOf(item) != -1) {
          if(itemI?.resultList && itemI?.resultList?.length > 0) {
            itemI?.resultList.forEach((itemJ: any) => {
              if(itemJ?.id == item) {
                subArr.push({
                  productId: item,
                  count: itemI?.quantity || 1,
                  flag: '1'
                });
              }
            });
          }
        }
      });
    }
  });
  trackCartAddClick('', '', 0, '', '', {
    params: subArr,
  }); // 埋点 - 加入购物车
  //
  await changeShoppingCartListPP(subArr).then((res) => {
    Toast.clear();
    Toast({
      className: 'hierarchy',
      type: 'success',
      message: proxy?.$commonTitObj?.common?.successOperationText || '',
      onClose: () => {
        checkboxList.value = [];
        // 注意：清除缓存信息
        // appStore.changeFileResultList([]);
        // router.push('/after-sale')
      }
    });
    userStore.fnCartCount(); // 记录购物车数量
  }).catch(() => {
    Toast.clear();
  })
}
const refreshFormKey = ref(0 as any);
const refreshMessageForm = () => {
  refreshFormKey.value++;
}
// 点击记录
const handleCheckClick = (item: any, itemTwo: any) => {
  nextTick(() => {
    const checkboxRef = shopCheckboxRefs.value[item?.sequenceNo + '-' + itemTwo?.id] as any;
    const checkFlag = checkboxRef?.checked.value as any;
    let sequenceNoArr = checkRecordObj.value[item?.sequenceNo] || [] as any;
    if(checkFlag) {
      if(sequenceNoArr.indexOf(itemTwo?.id) == -1) {
        let newArr = JSON.parse(JSON.stringify(sequenceNoArr));
        newArr.push(itemTwo?.id);
        checkRecordObj.value[item?.sequenceNo] = newArr || [];
      }
    } else {
      if(sequenceNoArr.indexOf(itemTwo?.id) != -1) {
        let newArr = JSON.parse(JSON.stringify(sequenceNoArr));
        newArr.splice(sequenceNoArr.indexOf(itemTwo?.id), 1);
        checkRecordObj.value[item?.sequenceNo] = newArr || [];
      }
    }
  });
}

// 搜索
const onSearch = (val: any, item: any) => {
  if (!val) return;
  getProductList({
    pageNum: 1,
    pageSize: 10000,
    userId: userStore?.userInfo?.userId || '',
    productName: val,
  }).then((res) => {
    if (res && res?.rows) {
      item.searchFlag = true;
      item.searchVal = val;
      item.resultList = res?.rows;
    }
  });
}
</script>

<style lang="scss" scoped>
:deep.matching-layout {
  max-width: 1200px;
  margin: 20px auto;
  position: relative;
  .add-cart-btn-box {
    position: absolute;
    z-index: 9;
    top: 20px;
    left: 0;
    width: 300px;
    box-sizing: border-box;
    padding: 0 10px 10px;
  }
  .matching-aside-box {
    cursor: pointer;
    border-left: 4px solid transparent;
    box-sizing: border-box;
    padding: 12px;
    overflow: hidden;
    border-bottom: 1px solid #f9fafb;
    .icon-box {
      float: left;
      margin-top: 2px;
      font-size: 16px;
      color: #60a5fa;
      i {
        vertical-align: top;
      }
    }
    .right-box {
      margin-left: 28px;
      font-size: 12px;
      line-height: 1.3;
      h3 {
        font-size: 14px;
        color: #1f2937;
        margin-bottom: 4px;
      }
      p {
        overflow: hidden;
      }
      .index-text {
        float: right;
        color: #d1d5db;
      }
      .num-text {
        color: #60a5fa;
      }
    }
    &.active {
      border-left-color: #60a5fa;
      background-color: #eff6ff;
    }
  }
  .list-title-box {
    border-radius: 12px;
    overflow: hidden;
    background-color: #fff;
    border: 1px solid #e5e7eb;
    margin-bottom: 16px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    .top-box {
      display: flex;
      justify-content: space-between;
      background-color: #f9fafb;
      box-sizing: border-box;
      padding: 12px 20px;
      border-bottom: 1px solid #e5e7eb;
      h3 {
        font-size: 16px;
        line-height: 24px;
        color: #374151;
      }
      .left-box {
        i {
          font-size: 20px;
          margin-right: 8px;
          color: #6b7280;
        }
      }
      .space-x-3 {
        font-size: 12px;
        color: #6b7280;
        line-height: 24px;
      }
    }
    .bottom-box {
      box-sizing: border-box;
      padding: 16px;
      .title-bottom-box {
        padding: 12px;
      }
    }
  }
  .cart-all-cont-el {
    border: 2px solid #fff;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    margin-bottom: 10px;
    .left-cont {
      box-sizing: border-box;
      padding: 16px;
      overflow: hidden;
      float: left;
      width: calc(100% - 130px);
      .img-box {
        float: left;
        width: 96px;
        margin-right: 10px;
        height: 96px;
        overflow: hidden;
      }
      .text-box {
        min-height: 96px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        font-size: 14px;
        line-height: 1.3;
        color: #6b7280;
      }
      h4 {
        font-size: 16px;
        line-height: 1.3;
        color: #111827;
        margin-bottom: 5px;
      }
    }
    .right-cont {
      float: right;
      font-size: 18px;
      line-height: 1.3;
      color: #ea580c;
      height: 100%;
      width: 128px;
      min-height: 128px;
      background-color: #f9fafb;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      p {
        width: 100%;
        box-sizing: border-box;
        padding: 0 5px;
        text-align: center;
        margin-bottom: 5px;
      }
    }
  }
  .matching-main-box {
    position: relative;
    box-sizing: border-box;
    padding: 20px 0;
    overflow: hidden;
    .matching-main-el {
      box-sizing: border-box;
      padding: 0 20px;
      position: absolute;
      z-index: -1;
      height: 0;
      overflow: hidden;
      box-sizing: border-box;
      padding-bottom: 30px;
      background-color: #fff;
      &.active {
        position: relative;
        z-index: 1;
        height: auto;
      }
    }
  }
}
</style>
