<template>
  <div class="product-view">
    <div class="product-top" v-if="appStore.navTreeList && appStore.navTreeList.length > 0">
      <SwiperList :bannerList="appStore.navTreeList"></SwiperList>
    </div>
    <div class="product-list">
      <div class="product-list-title" style="margin-bottom: 0;">
        <crumbsView v-if="routeQueryCrumbs" :crumbsStr="routeQueryCrumbs || ''"></crumbsView>
      </div>
      <div class="product-list-title">
        {{ routeQueryTitleName || (routeQuerySearchVal == 'picSearch' && route?.query?.picSearchVal == 'picSearch' ? '' : routeQuerySearchVal) || '' }}
      </div>
      <!-- 以图搜图 -->
      <div v-if="routeQuerySearchVal == 'picSearch' && route?.query?.picSearchVal == 'picSearch'" style="margin-bottom: 10px;">
        <imagePreviewBase
          v-if="appStore?.filePicSearchObj?.url || appStore?.filePicSearchObj?.fileBlob"
          :width="80"
          :height="80"
          :src="appStore?.filePicSearchObj?.url || appStore?.filePicSearchObj?.fileBlob"
          :preview-src-list="[appStore?.filePicSearchObj?.url || appStore?.filePicSearchObj?.fileBlob]"
          fit="contain"
        />
      </div>
      <div class="clearfix product-list-cont">
        <!-- 排序 -->
        <template v-if="!(routeQuerySearchVal == 'picSearch' && route?.query?.picSearchVal == 'picSearch')">
          <div class="sort-box">
            <el-icon><Finished /></el-icon>
            <span class="sort-info">Sort by:</span>
            <el-dropdown trigger="hover">
              <div class="sort-dropdown-box">
                {{ sortObj?.lable }}<el-icon><ArrowDown /></el-icon>
              </div>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item
                    class="sort-dropdown-item"
                    :class="{ 'active': sortObj?.value == item.value }"
                    v-for="item in sortList"
                    :key="item.value"
                    @click="fnSortClick(item)"
                  >
                    {{ item?.lable }}
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </template>
        <ProductList :token="userStore.token" :sortObj="sortObj"></ProductList>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { removeEmptyValues } from '@/utils/index';
import productListObj from "@/api/productList.json";
import productListOneObj from "@/api/productListOne.json";
import SwiperList from "./swiperList.vue";
import crumbsView from "@/views/common/crumbs.vue";
import ProductList from "./list.vue";
import useUserStore from '@/store/modules/user';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
const userStore = useUserStore();
const route = useRoute();
const productListData = JSON.parse(JSON.stringify(productListObj));
const productListOneData = JSON.parse(JSON.stringify(productListOneObj));
// 备用路由
const routeQueryTitleName = computed(() => {
  let idJson = productListOneData[route?.path || ''] || '';
  let routeItem = appStore.navTreeObjId[idJson || ''] || {};
  // let routeStrArr = route?.path?.split('/') as any;
  // routeStrArr = removeEmptyValues(routeStrArr);
  // let routeStr = routeStrArr.pop();
  // if(routeStr && routeStr.indexOf('page') !== -1) {
  //   routeStr = routeStrArr.pop();
  // }
  // let routeItem = appStore.navTreeObj[routeStr] || {};
  // // json 对应数据
  // if(!routeItem?.id) {
  //   let idJson = productListData[routeStr] || '';
  //   if(idJson) routeItem = appStore.navTreeObjId[idJson] || {};
  // }
  //
  let specialStr = '';
  if(route?.path === '/fda-product') {
    specialStr = 'FDA Products';
  }else if(route?.path === '/ce-product') {
    specialStr = 'CE Products';
  }
  //
  return route?.query?.titleName || routeItem?.label || specialStr || '';
});
const routeQueryCrumbs = computed(() => {
  let idJson = productListOneData[route?.path || ''] || '';
  let routeItem = appStore.navTreeObjId[idJson || ''] || {};
  // let routeStrArr = route?.path?.split('/') as any;
  // routeStrArr = removeEmptyValues(routeStrArr);
  // let routeStr = routeStrArr.pop();
  // if(routeStr && routeStr.indexOf('page') !== -1) {
  //   routeStr = routeStrArr.pop();
  // }
  // let routeItem = appStore.navTreeObj[routeStr] || {};
  // // json 对应数据
  // if(!routeItem?.id) {
  //   let idJson = productListData[routeStr] || '';
  //   if(idJson) routeItem = appStore.navTreeObjId[idJson] || {};
  // }
  return route?.query?.crumbs || routeItem?.crumbsArr?.join(',') || '';
});
const routeQuerySearchVal = computed(() => {
  let routeStrArr = route?.path?.split('/') as any;
  routeStrArr = removeEmptyValues(routeStrArr);
  let routeStr = routeStrArr.pop();
  if(routeStr && routeStr.indexOf('page') !== -1) {
    routeStr = routeStrArr.pop();
  }
  let searchVal = '';
  if(routeStr === 'shtxc-medical-dialysis-scale' || routeStr === 'shtxc-medical-dialysis-scale-en') {
    searchVal = 'SHTXC Medical dialysis scale';
  }else if(routeStr === 'magnifying-glass') {
    searchVal = 'Magnifying glass';
  }
  return route?.query?.searchVal || searchVal || '';
});
//
appStore.changeNavImgObj({
  imgSrc: route?.query?.pagePlusImage || ''
});
// sort
const sortObj = ref((appStore.productSortObj || {}) as any);
const sortList = [
  {
    lable: 'Popular First',
    value: 0,
    orderByColumn: '',
    isAsc: ''
  },
  {
    lable: 'Newest Items First',
    value: 1,
    orderByColumn: 'create_time',
    isAsc: 'desc'
  },
  {
    lable: 'from A to Z',
    value: 2,
    orderByColumn: 'product_name',
    isAsc: 'asc'
  },
  {
    lable: 'from Z to A',
    value: 3,
    orderByColumn: 'product_name',
    isAsc: 'desc'
  },
  {
    lable: 'Price: Low to High',
    value: 4,
    orderByColumn: 'product_price',
    isAsc: 'asc'
  },
  {
    lable: 'Price: High to Low',
    value: 5,
    orderByColumn: 'product_price',
    isAsc: 'desc'
  }
];
sortObj.value = appStore?.productSortObj?.value ? appStore?.productSortObj : sortList[0];
const fnSortClick = (item: any) => {
  sortObj.value = item;
}
watch(() => sortObj.value, (val) => {
  appStore?.changeProductSortObj(val);
}), { deep: true };
</script>

<style lang="scss" scoped>
.banner-img {
  width: 100%;
  height: auto;
  img {
    width: 100%;
    height: auto;
  }
}
.product-view {
  background-color: #F4F8FB;
  overflow: hidden;
}
.product-top {
  background-color: #fff;
  box-sizing: border-box;
  padding: 0.14rem;
  width: 100%;
  height: auto;
  // overflow-y: hidden;
  // overflow-x: auto;
  overflow: visible;
  text-align: left;
  .product-top-cont {
    // display: flex;
    width: auto;
  }
}
.product-top-item {
  display: inline-block;
  width: 1.6rem;
  height: auto;
  border-radius: 5px;
  margin-right: 0.1rem;
  box-sizing: border-box;
  padding: 0.2rem 0 0.1rem;
  &.active {
    box-shadow: 0 0 0.15rem 0 rgba(0, 0, 0, 0.1);
  }
  .img {
    margin: 0 auto;
    width: 1.2rem;
    height: 1.2rem;
    background: rgba(217, 217, 217, 0.5);
    border-radius: 50%;
    margin-bottom: 0.14rem;
    overflow: hidden;
    img {
      height: 100%;
    }
  }
  .text-box {
    height: 0.54rem;
    font-size: 0.24rem;
    color: #000000;
    line-height: 0.27rem;
    text-align: center;
  }
}
.product-list {
  padding: 0.35rem 0.14rem 0.1rem;
  .product-list-title {
    box-sizing: border-box;
    padding-left: 0.21rem;
    font-weight: bold;
    font-size: 0.32rem;
    line-height: 1.36;
    color: #000000;
  }
}
.sort-box {
  padding-left: 0.21rem;
  margin-bottom: 0.15rem;
}
</style>
