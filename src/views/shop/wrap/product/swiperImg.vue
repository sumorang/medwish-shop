<template>
  <div class="swiper-box" v-if="bannerList && bannerList.length > 0">
    <!-- :navigation="{ nextEl: '.bus-next',prevEl: '.bus-prev' }" -->
    <!-- :scrollbar="{ draggable: true }" -->
    <!-- 设置key值，为了swiper初始化 -->
    <swiper
      class="swiperImg"
      ref="swiperImg"
      :modules="swiperImgModules"
      :slides-per-view="1"
      :space-between="0"
      :loop="true"
      :autoplay="{ delay: 3000, stopOnLastSlide: false, disableOnInteraction: false }"
      :pagination="{ clickable: true,  }"
      :key="swiperImgKey"
      :lazy="{
        loadPrevNext: true,
        loadPrevNextAmount: 2,
        loadOnTransitionStart: true
      }"
      :watchSlidesProgress="true"
      :watchSlidesVisibility="true"
    >
      <swiper-slide v-for="item in bannerList" :key="item.id">
        <div class="item-img">
          <!-- <video v-else-if="item?.fileType == 'video'" :src="item.fileUrl"></video> -->
          <iframe
            v-if="item?.fileType == 'video'"
            style="width: 100%;height: 3.3rem;"
            :src="item.fileUrl"
            allowfullscreen="1"
            frameborder="0"
          ></iframe>
          <iframe
            v-else-if="item?.fileType == 'iframe' && fnIsIframeLink(item?.fileUrl)"
            style="width: 100%;height: 3.3rem;"
            :src="item.fileUrl"
            allowfullscreen="1"
            frameborder="0"
          ></iframe>
          <imageCom
            v-else="item?.fileType == 'image'"
            :src="item?.fileUrl"
            :resizeFlag="[ 740 ]"
            :srcList="[]"
            fit="contain"
            :lazy="true"
            :watermarkFlag="true"
            :swiperFlag="true"
          />
        </div>
      </swiper-slide>
    </swiper>
  </div>
</template>

<script>
import { isIframeLink } from '@/utils/validate';
import { Lazy, Navigation, Pagination, Scrollbar, A11y } from 'swiper';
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
    }
  },
  data() {
    return {
      // bannerList: []
    };
  },
  setup() {
    return {
      swiperImgModules: [Lazy, Navigation, Pagination, Scrollbar, A11y],
    };
  },
  watch: {
    bannerList: {
      handler(val) {
        this.swiperImgKey++
      },
      deep: true
    }
  },
  methods: {
    fnGoBack(url) {
      if(url) window.open(url, '_blank')
    },
    fnIsIframeLink(path) {
      return path ? isIframeLink(path) : false;
    }
  }
};
</script>

<style scoped lang="scss">
:deep.swiper-box {
  // width: 89%;
  width: 100%;
  margin: 0 auto;
  background-color: #fff;
  // box-shadow: 0px 0 10px rgba(0, 0, 0, 0.3);
  // border-radius: 8px;
  // border: 1px solid #F4F8FB;
  overflow: hidden;
  .swiper-slide {
    height: auto;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  // .swiper {
  //   overflow: visible;
  // }
  // .swiper-pagination {
  //   bottom: -10px;
  // }
}
.item-img {
  position: relative;
  width: 100%;
  height: 5.9rem;
  background-color: #fff;
  img,
  video {
    display: block;
    width: 100%;
    max-width: 100%;
    min-height: 100%;
  }
}
@media (max-width: $winW) {
  :deep.swiper-box {
    .swiper-button-prev,
    .swiper-button-next {
      display: none;
    }
    .swiper-pagination-bullet-active {
      background: var(--theme-green);
    }
  }
}
</style>
