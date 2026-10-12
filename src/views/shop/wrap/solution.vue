<template>
  <div class="solution-h5">
    <div class="solution-cont">
      <div class="solution-box" v-for="item in solutionList" :key="item?.solutionId">
        <div
          class="cursor flex-center classify-item"
          @click="$router.push({ path: '/product-solution', query: { id: item?.solutionId, titleName: item?.solutionName, solutionFlag: 1, crumbsTit: 'solution' } })"
        >
          <div class="img">
            <imageCom :src="item?.imgUrl" :resizeFlag="[ 140 ]" :srcList="[]" fit="cover" :lazy="true" />
          </div>
          <div class="text-uniline-two text">{{ item?.solutionName }}</div>
        </div>
        <!-- <div class="cursor flex-center classify-item">
          <div class="img">
            <imageCom :src="item?.bgImgUrl" :resizeFlag="[ 140 ]" :srcList="[]" fit="cover" :lazy="true" />
          </div>
          <div class="text-uniline-two text">{{ item?.solutionTheme }}</div>
        </div> -->
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast } from "vant";
import { getSolutionListIndex } from '@/api/shop/common';
// solution
const solutionList = ref([] as any);
const fnGetSolutionList = () => {
  // Toast.loading({
  //   className: 'hierarchy',
  //   duration: 0,
  //   forbidClick: true,
  //   message: "loading...",
  // });
  getSolutionListIndex({}).then(res => {
    // Toast.clear();
    solutionList.value = res?.data || [];
  }).catch(() => {
    // Toast.clear();
  });
}
//
onMounted(() => {
  fnGetSolutionList();
});
</script>

<style lang="scss" scoped>
.solution-h5 {
  padding-top: 0.84rem;
  .solution-cont {
    width: 100%;
    box-sizing: border-box;
    padding: 10px 0.14rem 20px;
    overflow: hidden;
  }
}
.solution-box {
  float: left;
  width: 25%;
  padding-bottom: 10px;
}
// 二级分类轮播 - pc已适配 - 手机端适配
.classify-item {
  display: inline-block;
  vertical-align: top;
  width: 164px;
  height: 252px;
  margin: 0 14px;
  overflow: hidden;
  box-sizing: border-box;
  padding: 24px 8px 0;
  flex-direction: column;
  .img {
    width: 132px;
    height: 132px;
    background: #D9D9D9;
    border-radius: 50%;
    box-shadow: 0 0 3px rgba(0, 0, 0, 0.2);
    overflow: hidden;
    margin: 0 auto;
    margin-bottom: 24px;
  }
  .text {
    font-size: 20px;
    color: #000000;
    line-height: 1.1;
    text-align: center;
    width: 100%;
    word-break: break-word;
  }
}
@media (max-width: $winWS) {
  .classify-item {
    width: 1.99rem;
    height: auto;
    padding: 0.29rem 8px 0.097rem;
    padding-bottom: 0.36rem;
    margin: 0 0.17rem;
    .img {
      width: 1.6rem;
      height: 1.6rem;
    }
  }
}
@media (max-width: $winW) {
  .swiper-box {
    box-sizing: border-box;
    padding: 0 0.07rem;
    padding-bottom: 0;
    text-align: left;
  }
  .classify-item {
    width: 1.6rem;
    height: 2.01rem;
    margin: 0 0.07rem;
    padding: 0.12rem 0.07rem 0;
    .img {
      width: 1.32rem;
      height: 1.32rem;
      margin-bottom: 0.14rem;
    }
    .text {
      font-size: 0.21rem;
      line-height: 1.1;
    }
  }
}
</style>
