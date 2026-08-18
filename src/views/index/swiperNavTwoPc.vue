<template>
  <!-- 二级分类轮播 - pc端 -->
  <div class="swiper-box" v-if="bannerList && bannerList.length > 0">
    <swiper
      :modules="swiperNavTwoModules"
      :slides-per-view="'auto'"
      :grid="{ fill: 'row', rows: 2 }"
      :space-between="0"
      :loop="false"
      class="swiper-wrap swiperNavTwo"
      :class="bannerList.length > 14 ? '' : 'swiper-center'"
      ref="swiperNavTwo"
      v-if="bannerList.length > 14"
      :key="swiperNavTwoKey"
      :lazy="{
        loadPrevNext: true,
        loadPrevNextAmount: 2,
        loadOnTransitionStart: true
      }"
      :watchSlidesProgress="true"
      :watchSlidesVisibility="true"
    >
      <swiper-slide v-for="(item, index) in bannerList" :key="item">
        <div class="cursor flex-center classify-item" @click="fnItemClick(item, item?.id)">
          <div class="transition-3 img">
            <imageCom :src="item?.imgUrl" :resizeFlag="[]" :srcList="[]" fit="cover" :lazy="true" :swiperFlag="true" />
          </div>
          <div class="transition-3 text-uniline-two text">{{ item?.label }}</div>
        </div>
      </swiper-slide>
    </swiper>
    <swiper
      :modules="swiperNavTwoModules"
      :slides-per-view="'auto'"
      :space-between="0"
      :loop="false"
      class="swiper-wrap swiperNavTwo"
      :class="bannerList.length > 7 ? '' : 'swiper-center'"
      ref="swiperNavTwo"
      v-else
      :key="swiperNavTwoKeyTwo"
      :lazy="{
        loadPrevNext: true,
        loadPrevNextAmount: 2,
        loadOnTransitionStart: true
      }"
      :watchSlidesProgress="true"
      :watchSlidesVisibility="true"
    >
      <swiper-slide v-for="(item, index) in bannerList" :key="item">
        <div class="cursor flex-center classify-item" @click="fnItemClick(item, item?.id)">
          <div class="transition-3 img">
            <imageCom :src="item?.imgUrl" :resizeFlag="[]" :srcList="[]" fit="cover" :lazy="true" :swiperFlag="true" />
          </div>
          <div class="transition-3 text-uniline-two text">{{ item?.label }}</div>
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
import { trackCategoryClick } from '@/utils/track';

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
      swiperNavTwoKey: 0,
      swiperNavTwoKeyTwo: 0,
    };
  },
  setup() {
    return {
      swiperNavTwoModules: [Lazy, Navigation, Pagination, Scrollbar, A11y, Grid],
    };
  },
  watch: {
    bannerList: {
      handler(val) {
        this.swiperNavTwoKey++;
        this.swiperNavTwoKeyTwo++;
      },
      deep: true
    }
  },
  methods: {
    fnItemClick(item, crumbs) {
      if(item && item?.id) {
        let id = item.id + '';
        id = this.fnArrDispose(item?.children, id);
        trackCategoryClick(item?.id || '', id || ''); // 埋点 - 大分类点击
        this.$router.push({ path: "/product", query: { id: id, titleName: item?.label, crumbs: crumbs } })
      }
    },
    fnArrDispose(arr, ids) {
      if(arr && arr.length > 0) {
        arr.forEach(item => {
          if(item?.id) ids += ',' + item?.id;
          if(item?.children && Array.isArray(item?.children)) ids = this.fnArrDispose(item?.children, ids);
        });
        return ids;
      }
      return ids;
    },
  }
};
</script>

<style scoped lang="scss">
:deep.swiperNavTwo { // swiper auto
  .swiper-slide {
    width: 192px;
    height: auto;
  }
}
@media (max-width: $winWS) {
  :deep.swiperNavTwo { // swiper auto
    .swiper-slide {
      width: 2.33rem;
      height: auto;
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
  }
  &:hover {
    .img img {
      transform: scale(1.1);
      -webkit-transform: scale(1.1);
      -moz-transform: scale(1.1);
      -ms-transform: scale(1.1);
      -o-transform: scale(1.1);
    }
    .text {
      color: var(--theme-green);
    }
  }
}
@media (max-width: $winWS) {
  .classify-item {
    width: 1.99rem;
    height: auto;
    padding: 0.29rem 0.12rem;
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
    padding-bottom: 0.24rem;
    text-align: left;
  }
  .classify-item {
    width: 1.6rem;
    height: 2.01rem;
    margin: 0 0.07rem;
    padding: 0.21rem 0.07rem 0;
    .img {
      width: 1.19rem;
      height: 1.19rem;
      margin-bottom: 0.14rem;
    }
    .text {
      font-size: 0.21rem;
      line-height: 1.1;
    }
  }
}
</style>
