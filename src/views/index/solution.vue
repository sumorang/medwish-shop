<template>
  <!-- 二级分类轮播 - h5 -->
  <div class="swiper-box" v-if="bannerList && bannerList.length > 0">
    <swiper
      :modules="solutionModules"
      :slides-per-view="'auto'"
      :space-between="0"
      :loop="false"
      class="swiper-wrap solution"
      :class="bannerList.length > 4 ? '' : 'swiper-center'"
      ref="solution"
      :key="solutionKey"
      :lazy="{
        loadPrevNext: true,
        loadPrevNextAmount: 2,
        loadOnTransitionStart: true
      }"
      :watchSlidesProgress="true"
      :watchSlidesVisibility="true"
    >
      <swiper-slide
        v-for="(item, index) in bannerList"
        :key="item?.solutionId"
        @click="$router.push({ path: '/product-solution', query: { id: item?.solutionId, titleName: item?.solutionTheme, solutionFlag: 1 } })"
      >
        <div class="cursor flex-center classify-item">
          <div class="img">
            <imageCom :src="item?.bgImgUrl" :resizeFlag="[ 150 ]" :srcList="[]" fit="cover" :lazy="true" :swiperFlag="true" />
          </div>
          <div class="text-uniline-two text">{{ item?.solutionTheme }}</div>
        </div>
      </swiper-slide>
    </swiper>
  </div>
</template>

<script>
import { Lazy, Navigation, Pagination, Scrollbar, A11y, Grid } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/lazy';
import 'swiper/css/grid';
// import 'swiper/css/Direction';

export default {
  components: {
    Swiper,
    SwiperSlide,
  },
  props: {
    bannerList: {
      type: Object,
      default: () => []
    }
  },
  data() {
    return {
      // bannerList: [],
      solutionKey: 0,
    };
  },
  setup() {
    return {
      solutionModules: [Lazy, Navigation, Pagination, Scrollbar, A11y, Grid],
    };
  },
  watch: {
    bannerList: {
      handler(val) {
        this.solutionKey++;
      },
      deep: true
    }
  },
  methods: {

  }
};
</script>

<style scoped lang="scss">
:deep.solution { // swiper auto
  .swiper-slide {
    width: 1.74rem;
    height: auto;
  }
  &.swiper-wrap {// 只有8个情况或4个情况
    &.swiper-center {
      width: 6.96rem;
      margin: 0 auto;
      .swiper-wrapper {
        margin: 0 auto;
      }
    }
  }
}
:deep.swiper-box {
  overflow: hidden;
  .swiper-slide {
    height: auto;
  }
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
    position: relative;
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
