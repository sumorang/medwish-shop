<template>
  <div class="matching-layout">
    <NavBarView title="Intelligent Match"></NavBarView>
    <div>
      <van-checkbox-group v-model="checkboxList" ref="checkboxGroup">
        <div v-for="(item, index) in checkboxAllList" :key="item?.productModel + '' + index">
          <!-- 标题 -->
          <div
            class="matching-aside-box"
            :style="(!(item?.resultList && item?.resultList?.length > 0) || (checkRecordObj[item?.sequenceNo] && checkRecordObj[item?.sequenceNo]?.length > 0)) ? 'opacity: 0.6;' : ''"
            :class="leftCheckIndex == index ? 'active' : ''"
            @click.stop="leftCheckIndex = index"
          >
            <div class="icon-box">
              <template v-if="item?.resultList && item?.resultList?.length > 0">
                <el-icon v-if="(checkRecordObj[item?.sequenceNo] && checkRecordObj[item?.sequenceNo]?.length > 0)" style="color: #16a34a;"
                  ><CircleCheck
                /></el-icon>
                <el-icon v-else><Connection /></el-icon>
              </template>
              <template v-else>
                <el-icon style="color: #ea580c;"><Refresh /></el-icon>
              </template>
            </div>
            <div class="right-box">
              <h3 class="text-uniline">
                {{ item?.productName || '' }}
                <span class="icon-box-right" @click.stop="item.unfoldFlag = !item.unfoldFlag;">
                  <el-icon v-show="item?.unfoldFlag"><ArrowDown /></el-icon>
                  <el-icon v-show="!item?.unfoldFlag"><ArrowRight /></el-icon>
                </span>
              </h3>
              <div v-show="item?.unfoldFlag">
                <el-row :gutter="0">
                  <el-col :span="12">
                    <p>Brand: {{ item?.brand || '-' }}</p>
                  </el-col>
                  <el-col :span="12">
                    <p>Quantity: {{ item?.quantity || '-' }}</p>
                  </el-col>
                  <el-col :span="12">
                    <p>Min Price: {{ item?.minPrice || '-' }}</p>
                  </el-col>
                  <el-col :span="12">
                    <p>Max Price: {{ item?.maxPrice || '-' }}</p>
                  </el-col>
                </el-row>
              </div>
              <p>
                <template v-if="item?.resultList && item?.resultList?.length > 0">
                  <span v-if="(checkRecordObj[item?.sequenceNo] && checkRecordObj[item?.sequenceNo]?.length > 0)" style="color: #16a34a;"
                    >Selected</span
                  >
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
          <!-- 内容 -->
          <template v-if="(item?.resultList && item?.resultList?.length > 0) && !item?.searchFlag">
            <div class="matching-main-box" :class="leftCheckIndex == index ? 'active' : ''">
              <div class="cart-all-cont-el" v-for="(itemTwo, indexTwo) in item?.resultList || []" :key="itemTwo?.productModel + '' + indexTwo">
                <div class="left-cont">
                  <div class="img-box">
                    <imageCom :src="itemTwo?.mainImgUrl" :resizeFlag="[ 200 ]" :srcList="[]" fit="contain" :lazy="true" :watermarkFlag="true" />
                  </div>
                  <div class="text-box">
                    <h4 class="text-uniline-two">{{ itemTwo?.productName || '' }}</h4>
                    <p>{{ itemTwo?.productModel || '' }}</p>
                  </div>
                </div>
                <div class="right-cont">
                  <p class="text-uniline-two notranslate">
                    {{ proxy?.fnComCurrency(itemTwo.activityPrice || itemTwo.productPrice || 0).divide(100).format() }}
                  </p>
                  <van-checkbox
                    :name="itemTwo.id"
                    :ref="(el) => setShopCheckboxRef(el, item?.sequenceNo, itemTwo.id)"
                    @click="handleCheckClick(item, itemTwo)"
                  />
                </div>
              </div>
            </div>
          </template>
          <!-- 询价单 -->
          <div v-if="!(item?.resultList  && item?.resultList?.length > 0) || item?.searchFlag">
            <div class="matching-main-box active" v-if="leftCheckIndex == index">
              <div>
                <h3 class="text-[14px] font-bold text-gray-800 flex items-center" style="padding: 0 10px;">Add Manually</h3>
                <div style="margin-top: 10px;padding: 0 10px;">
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
                <div class="matching-main-box" :class="leftCheckIndex == index ? 'active' : ''">
                  <div class="cart-all-cont-el" v-for="(itemTwo, indexTwo) in item?.resultList || []" :key="itemTwo?.productModel + '' + indexTwo">
                    <div class="left-cont">
                      <div class="img-box">
                        <imageCom :src="itemTwo?.mainImgUrl" :resizeFlag="[ 200 ]" :srcList="[]" fit="contain" :lazy="true" :watermarkFlag="true" />
                      </div>
                      <div class="text-box">
                        <h4 class="text-uniline-two">{{ itemTwo?.productName || '' }}</h4>
                        <p>{{ itemTwo?.productModel || '' }}</p>
                      </div>
                    </div>
                    <div class="right-cont">
                      <p class="text-uniline-two notranslate">
                        {{ proxy?.fnComCurrency(itemTwo.activityPrice || itemTwo.productPrice || 0).divide(100).format() }}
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
              <div>
                <h3 class="text-[14px] font-bold text-gray-800 flex items-center" style="padding: 0 10px;">Create Inquiry</h3>
                <div class="enquiry-box">
                  <EnquiryView :wrapFlag="true" :startObj="item" :key="refreshFormKey" @refreshMessageForm="refreshMessageForm"></EnquiryView>
                </div>
              </div>
            </div>
          </div>
        </div>
      </van-checkbox-group>
    </div>
    <div class="footer">
      <div class="add-cart-btn-box">
        <el-button @click.stop="fnAddCart" style="width: 100%;" type="primary" size="large" color="#008016">Add to cart</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast } from "vant";
import { useI18n } from 'vue-i18n';
import NavBarView from "@/views/common/wrap/navBar.vue";
import { changeShoppingCartListPP, getProductList } from '@/api/shop/common';
import { trackCartAddClick } from '@/utils/track';
import EnquiryView from "@/views/shop/pc/matching/enquiry.vue";
import useUserStore from '@/store/modules/user';
import useAppStore from '@/store/modules/app';
const { t } = useI18n();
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
const fnAddCart = () => {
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
  changeShoppingCartListPP(subArr).then((res) => {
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
.footer {
  position: fixed !important;
  bottom: calc(env(safe-area-inset-bottom) + 50px) !important;
  left: 0 !important;
  width: 100% !important;
  z-index: 9 !important;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.1) !important;
  background-color: #fff !important;
}
:deep.matching-layout {
  box-sizing: border-box;
  padding-bottom: 70px;
  .add-cart-btn-box {
    width: 100%;
    box-sizing: border-box;
    padding: 10px;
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
        position: relative;
        .icon-box-right {
          position: absolute;
          right: 0;
          top: 0;
          font-size: 16px;
          color: #000;
        }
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
  .matching-main-box {
    position: relative;
    z-index: 9;
    box-sizing: border-box;
    padding: 0 10px;
    height: 0;
    overflow: hidden;
    border-bottom: 1px solid #f9fafb;
    &.active {
      padding: 10px;
      height: auto;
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
      padding: 6px;
      overflow: hidden;
      float: left;
      width: calc(100% - 110px);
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
      width: 108px;
      min-height: 108px;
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
}
</style>
