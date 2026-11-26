<template>
  <div class="swiper-all-box" ref="swiperAllBox">
    <div class="swiper-thumbs-box" :key="swiperDetailKey" v-if="bannerListNew && bannerListNew.length > 0">
      <div class="swiper-detail-box">
        <vue-photo-zoom-pro
          :disabled-event="!(bannerListNew[swiperThumbsIndex]?.fileUrl && bannerListNew[swiperThumbsIndex]?.fileType == 'image' )"
          :scale="2"
          :out-zoomer="outZoomer"
          :width="swiperWidth ? Number(swiperWidth / 2) :  208"
          :height="swiperWidth ? Number(swiperWidth / 2) :  208"
          :high-url="bannerListNew[swiperThumbsIndex]?.watermarkUrl"
        >
          <swiper
            @swiper="setSwiper"
            :thumbs="{ swiper: thumbsSwiper }"
            :modules="swiperDetailModules"
            :slides-per-view="1"
            :space-between="3"
            :loop="false"
            class="swiper-wrap swiperDetail"
            :style="`width: ${ swiperWidth || 520 }px; height: ${ swiperWidth || 520 }px;`"
            ref="swiperDetailRef"
            :lazy="{
            loadPrevNext: true,
            loadPrevNextAmount: 2,
            loadOnTransitionStart: true
          }"
            :watchSlidesProgress="true"
            :watchSlidesVisibility="true"
          >
            <swiper-slide v-for="(item, index) in bannerListNew" :key="item.id">
              <div class="detail-item" :style="`height: ${ swiperWidth || 520 }px;`">
                <iframe
                  :style="`height: ${ swiperWidth || 520 }px;`"
                  :src="item?.fileUrl"
                  allowfullscreen="1"
                  frameborder="0"
                  v-if="item?.fileType == 'video'"
                ></iframe>
                <iframe
                  :style="`height: ${ swiperWidth || 520 }px;`"
                  :src="item?.fileUrl"
                  allowfullscreen="1"
                  frameborder="0"
                  v-else-if="item?.fileType == 'iframe' && fnIsIframeLink(item?.fileUrl)"
                ></iframe>
                <imageCom
                  v-else
                  :src="item?.fileUrl"
                  :resizeFlag="[ 600 ]"
                  :srcList="[]"
                  fit="contain"
                  :lazy="!(index === 0)"
                  :watermarkFlag="true"
                  :swiperFlag="true"
                />
              </div>
            </swiper-slide>
          </swiper>
        </vue-photo-zoom-pro>
      </div>
      <div class="swiper-detail-thumb-box">
        <div class="thumb-btn prev" v-show="bannerListNew && bannerListNew.length > 6">
          <van-icon name="arrow-left" />
        </div>
        <div class="thumb-cont" :class="{ 'thumb-center': bannerListNew && bannerListNew.length < 6 }">
          <swiper
            @swiper="setThumbsSwiper"
            direction="horizontal"
            :navigation="{ nextEl: '.thumb-btn.next',prevEl: '.thumb-btn.prev' }"
            :modules="swiperDetailModules"
            :slides-per-view="6"
            :space-between="0"
            :loop="false"
            class="swiper-wrap swiperDetailthumb"
            ref="swiperDetailthumbRef"
            :lazy="{
            loadPrevNext: true,
            loadPrevNextAmount: 2,
            loadOnTransitionStart: true
          }"
            :watchSlidesProgress="true"
            :watchSlidesVisibility="true"
          >
            <swiper-slide v-for="(item, index) in bannerListNew" :key="item.id">
              <div
                class="thumb-item"
                :class="{ 'active': swiperThumbsIndex === index }"
                :style="`width: ${Math.floor((swiperWidth - 74)/6)}px; height: ${Math.floor((swiperWidth - 74)/6)}px;`"
              >
                <div class="thumb-video" v-if="item?.fileType == 'video' || item?.fileType == 'iframe'">
                  <van-icon name="play" />
                </div>
                <imageCom
                  v-else
                  :src="item?.fileUrl"
                  :resizeFlag="[ 600 ]"
                  :srcList="[]"
                  fit="contain"
                  :lazy="false"
                  :watermarkFlag="true"
                  :swiperFlag="true"
                />
              </div>
            </swiper-slide>
          </swiper>
        </div>
        <div class="thumb-btn next" v-show="bannerListNew && bannerListNew.length > 6">
          <van-icon name="arrow" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { fnWatermarkImg } from "@/utils/index";
import { isIframeLink } from '@/utils/validate';
import { Lazy, Thumbs, Navigation, Pagination, Scrollbar, A11y, Grid } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/lazy';
// import 'swiper/css/Direction';
import VuePhotoZoomPro from 'vue-photo-zoom-pro';
import 'vue-photo-zoom-pro/dist/style/vue-photo-zoom-pro.css';

export default {
  components: {
    Swiper,
    SwiperSlide,
    VuePhotoZoomPro
  },
  props: {
    bannerList: {
      type: Object,
      default: () => []
    },
    outZoomer: {
      type: Boolean,
      default: true
    },
  },
  computed: {
    bannerListNew() {
      let listArr = [ ...this.bannerList ];
      // 图片加水印
      listArr.forEach(item => {
        fnWatermarkImg(item?.fileUrl, 'MedWish.com', (res) => {
          item.watermarkUrl = res || '';
        });
      });
      return listArr || [];
    }
  },
  data() {
    return {
      // bannerListNew: [],
      swiperDetailKey: 0,
      bigSwiper: null,
      thumbsSwiper: null,
      swiperThumbsIndex: 0,
      swiperWidth: 520,
      //
    };
  },
  mounted() {
    this.updateSwiperWidth();
    window.addEventListener('resize', this.updateSwiperWidth);
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.updateSwiperWidth);
  },
  setup() {
    return {
      swiperDetailModules: [Lazy, Thumbs, Navigation, Pagination, Scrollbar, A11y, Grid],
    };
  },
  watch: {
    bannerListNew: {
      handler(val) {
        // this.swiperDetailKey++; // 会出现问题
      },
      deep: true
    },
  },
  methods: {
    updateSwiperWidth() {
      this.$nextTick(() => {
        const width = this.$refs.swiperAllBox?.offsetWidth;
        if (width) {
          this.swiperWidth = Math.min(width, 520);
        }
      });
    },
    setThumbsSwiper(swiper) {
      this.thumbsSwiper = swiper;
      //
      let that = this;
      this.thumbsSwiper.on('slideClick', function () {
        that.swiperThumbsIndex = this.clickedSlideIndex || 0;
      });
    },
    setSwiper(swiper) {
      this.bigSwiper = swiper;
      //
      let that = this;
      this.bigSwiper.on('slideChange', function () {
        that.swiperThumbsIndex = this.realIndex || 0;
      });
    },
    fnIsIframeLink(path) {
      return path ? isIframeLink(path) : false;
    }
  }
};
</script>

<style scoped lang="scss">
:deep.swiper-thumbs-box {
  box-sizing: border-box;
  // padding-left: 18px;
  position: relative;
  overflow: visible;
  .swiper-detail-box {
    position: relative;
    width: 100%;
  }
  .swiper-detail-thumb-box {
    margin-top: 10px;
    width: 100%;
    max-width: 520px;
    margin: 0 auto;
    height: auto;
    background-color: #fff;
    position: relative;
    .thumb-btn {
      cursor: pointer;
      position: absolute;
      top: 0;
      left: 2px;
      width: 20px;
      height: 63px;
      margin: 4px 0;
      background: transparent;
      border-radius: 5px;
      overflow: hidden;
      display: flex;
      justify-content: center;
      align-items: center;
      &.next {
        left: auto;
        right: 2px;
      }
      i {
        font-size: 24px;
        color: #333;
      }
      &.swiper-button-disabled {
        opacity: 0.3;
        cursor: not-allowed;
      }
    }
  }
  .vue-photo-zoom-pro .out-zoomer {
    z-index: 99;
  }
}
:deep.thumb-cont {
  width: calc(100% - 50px);
  margin: 0 auto;
  height: auto;
  box-sizing: border-box;
  // padding-left: 10px;
  // padding-right: 10px;
  overflow: hidden;
  &.thumb-center {
    .swiper-wrapper {
      justify-content: center;
    }
  }
}
:deep.swiperDetailthumb {
  width: 100%;
  height: 100%;
  overflow: visible;
  .swiper-slide {
    height: 75px;
    box-sizing: border-box;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .thumb-item {
    position: relative;
    cursor: pointer;
    width: 63px;
    height: 63px;
    border-radius: 8px;
    margin: 4px 0;
    overflow: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
    box-sizing: border-box;
    border: 1px solid #F1F1F1;
    &.active {
      border: 1px solid var(--theme-green);
    }
    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  }
}
:deep.swiperDetail {
  width: 520px; // 自适应
  .detail-item {
    position: relative;
    cursor: pointer;
    width: 100%;
    height: 520px;
    border-radius: 8px;
    overflow: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
    box-sizing: border-box;
    border: 1px solid #F1F1F1;
    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
    iframe, video {
      width: 100%;
      height: 100%;
    }
  }
}
:deep.swiper-detail-box {
  text-align: center;
  .vue-photo-zoom-pro {
    .selector {
      z-index: 2;
    }
  }
}
.thumb-video {
  width: 56px;
  height: 33px;
  border-radius: 8px;
  overflow: hidden;
  background-color: red;
  font-size: 20px;
  color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
