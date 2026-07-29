<template>
  <!-- join - pc -->
  <div class="swiper-box">
    <swiper
      :modules="joinPcKeyModules"
      :slides-per-view="numVal || 3"
      :space-between="0"
      :loop="false"
      :navigation="{ nextEl: '.swiper-btn.next',prevEl: '.swiper-btn.prev' }"
      class="swiper-wrap joinPc"
      ref="joinPc"
      :key="joinPcKey"
      :lazy="{
        loadPrevNext: true,
        loadPrevNextAmount: 2,
        loadOnTransitionStart: true
      }"
      :watchSlidesProgress="true"
      :watchSlidesVisibility="true"
    >
      <swiper-slide v-for="item in bannerList" :key="item?.value">
        <div class="join-img-box" @click="fnGoUrl(item?.remark)">
          <imageCom :src="item?.label" :resizeFlag="[ 330 ]" :srcList="[]" fit="contain" :lazy="false" />
        </div>
      </swiper-slide>
    </swiper>
    <template v-if="bannerList.length > numVal">
      <div class="swiper-btn prev">
        <el-icon><ArrowLeft /></el-icon>
      </div>
      <div class="swiper-btn next">
        <el-icon><ArrowRight /></el-icon>
      </div>
    </template>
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

export default {
  components: {
    Swiper,
    SwiperSlide,
  },
  props: {
    bannerList: {
      type: Object,
      default: () => []
    },
    numVal: {
      type: Number,
      default: () => 3
    },
  },
  data() {
    return {
      joinPcKey: 0,
    };
  },
  setup() {
    return {
      joinPcKeyModules: [Lazy, Navigation, Pagination, Scrollbar, A11y, Grid],
    };
  },
  watch: {
    bannerList: {
      handler(val) {
        this.joinPcKey++
      },
      deep: true
    }
  },
  methods: {
    fnGoUrl(url) {
      if (url) window.open(url, '_blank')
    }
  }
};
</script>

<style scoped lang="scss">
:deep.swiper-box {
  position: relative;
  overflow: visible;
  height: 100%;
  .swiper-btn {
    position: absolute;
    z-index: 3;
    top: 50%;
    margin-top: -12px;
    left: 0;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    overflow: hidden;
    background: rgba(0,0,0,0.32);
    display: flex;
    justify-content: center;
    align-items: center;
    &.next {
      left: auto;
      right: 0;
    }
    i {
      font-size: 15px;
      color: #fff;
    }
    &.swiper-button-disabled {
      cursor: no-drop;
      opacity: 0.3;
    }
    &.swiper-button-lock {
      opacity: 0;
      display: none;
    }
  }
  .join-img-box {
    cursor: pointer;
    height: 1.66rem;
    background-color: #fff;
  }
}
//
:deep.joinPc {
  width: 100%;
  .swiper-slide {
    box-sizing: border-box;
    padding: 0;
  }
}
</style>
