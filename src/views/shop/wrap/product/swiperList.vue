<template>
  <!-- 分类轮播 -->
  <div class="swiper-box">
    <swiper
      :modules="swiperProductTopModules"
      :slides-per-view="'auto'"
      :space-between="0"
      :loop="false"
      class="swiper-wrap swiperProductTop"
      ref="swiperProductTop"
      :key="swiperProductTopKey"
      :lazy="{
        loadPrevNext: true,
        loadPrevNextAmount: 2,
        loadOnTransitionStart: true
      }"
      :watchSlidesProgress="true"
      :watchSlidesVisibility="true"
    >
      <swiper-slide v-for="(item, index) in bannerList" :key="item.id">
        <div class="product-top-item" :class="{ 'active': item.id == navActiveId }" @click="fnNavClick(item)">
          <div class="flex-center img">
            <imageCom
              :src="item?.imgUrl"
              :resizeFlag="[ 120 ]"
              :srcList="[]"
              fit="contain"
              :lazy="!([0, 1, 2, 3, 4].indexOf(index) !== -1)"
              :swiperFlag="true"
            />
          </div>
          <div class="text-uniline-two text-box">{{ item.label }}</div>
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
// import 'swiper/css/Direction';
import { trackCategoryClick } from "@/utils/track";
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
      // navActiveId: 0,
      swiperProductTopKey: 0,
    };
  },
  computed: {
    navActiveId() {
      let id = 0;
      if(this.$route?.query?.id) {
        id = this.$route?.query?.id.split(',')[0];
      }
      return id || 0;
    }
  },
  setup() {
    return {
      swiperProductTopModules: [Lazy, Navigation, Pagination, Scrollbar, A11y, Grid],
    };
  },
  watch: {
    bannerList: {
      handler(val) {
        this.swiperProductTopKey++;
      },
      deep: true
    },
  },
  created() {
  },
  methods: {
    fnNavClick(item) {
      let ids = item?.id + '';
      ids = this.fnArrDispose(item?.children, ids);
      trackCategoryClick(item?.id || '', ids || ''); // 埋点 - 大分类点击
      this.$router.push({
        path: '/product',
        query: {
          id: ids,
          titleName: item?.label || ''
        }
      })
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
    }
  }
};
</script>

<style scoped lang="scss">
.swiper {
  overflow: visible !important;
}
:deep.swiperProductTop { // swiper auto
  .swiper-slide {
    width: 1.67rem;
    height: auto;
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
    position: relative;
    margin: 0 auto;
    width: 1.2rem;
    height: 1.2rem;
    background: rgba(217, 217, 217, 0.5);
    border-radius: 50%;
    box-shadow: 0 0 3px rgba(0, 0, 0, 0.2);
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
    word-break: break-word;
  }
}
</style>
