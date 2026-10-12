<template>
  <div class="product-view solution">
    <div class="solution-nav-box">
      <el-scrollbar style="height: 100%" wrap-class="scrollbar-wrapper">
        <div class="solution-nav-cont">
          <div
            class="solution-nav-item"
            :class="{ 'active': item?.categoryId == solutionId }"
            v-for="item in solutionNavList"
            :key="item?.categoryId"
            @click="fnSolutionNavClick(item)"
          >
            {{ item?.categoryName }}
          </div>
        </div>
      </el-scrollbar>
    </div>
    <div class="product-list">
      <div class="clearfix product-list-cont" v-if="solutionId">
        <SolutionList :token="userStore.token" :productID="solutionId"></SolutionList>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { getSolutionDetail } from '@/api/shop/common';
import SolutionList from "./solutionList.vue";
import useUserStore from '@/store/modules/user';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
const userStore = useUserStore();
const route = useRoute();
//
const solutionNavList = ref([] as any);
const solutionId = ref(null as any);
const fnGetSolutionNavList = async () => {
  await getSolutionDetail(route?.query?.id).then((res) => {
    // if(res?.data?.productTypeVoList && res?.data?.productTypeVoList.length > 0) {
    //   solutionNavList.value = res?.data?.productTypeVoList;
    //   solutionId.value = res?.data?.productTypeVoList[0].typeId;
    // }
    if(res?.data?.categoryVoList && res?.data?.categoryVoList.length > 0) {
      solutionNavList.value = res?.data?.categoryVoList;
      solutionId.value = res?.data?.categoryVoList[0].categoryId;
    }
  });
};
fnGetSolutionNavList();
const fnSolutionNavClick = (item: any) => {
  if(item?.categoryId) {
    solutionId.value = item?.categoryId;
  }
}
</script>

<style lang="scss" scoped>
.product-view {
  padding-top: 0.84rem;
  background-color: #fff;
  overflow: hidden;
  position: relative;
  box-sizing: border-box;
  padding-left: 2.34rem;
  min-height: calc(100vh - 50px);
  .product-list {
    box-sizing: border-box;
    padding: 0 0.21rem;
  }
}
.solution-nav-box {
  position: fixed;
  z-index: 3;
  // top: 0.84rem;
  top: calc(env(safe-area-inset-top, 0) + 0.84rem);
  left: 0;
  width: 2.34rem;
  height: calc(100vh - 0.84rem - 50px);
  background-color: #F2F9F3;
}
.solution-nav-cont {
  .solution-nav-item {
    cursor: pointer;
    box-sizing: border-box;
    padding: 0.16rem 0.21rem;
    font-weight: 500;
    font-size: 0.21rem;
    color: #666666;
    line-height: 1.1;
    text-align: left;
    &.active {
      font-weight: bold;
      background-color: var(--theme-green);
      color: #FFFFFF;
    }
  }
}
</style>
