<template>
  <!-- pc端和h5公用 -->
  <div class="swiper-box" v-if="bannerList && bannerList.length > 0">
    <swiper
      class="swiperTop"
      ref="swiperTop"
      :modules="swiperTopModules"
      :slides-per-view="1"
      :space-between="3"
      :loop="true"
      :autoplay="{ delay: 3000, stopOnLastSlide: false, disableOnInteraction: false }"
      navigation
      :pagination="{ clickable: true }"
      :key="swiperTopKey"
      :lazy="{
        loadPrevNext: true,
        loadPrevNextAmount: 2,
        loadOnTransitionStart: true
      }"
      :watchSlidesProgress="true"
      :watchSlidesVisibility="true"
    >
      <swiper-slide v-for="(item, index) in bannerList" :key="item.id" @click="() => fnImgClick(item)">
        <div class="item-img">
          <!-- 830 -->
          <imageCom :src="item?.imgUrl" :resizeFlag="[]" errorFlag="1" :srcList="[]" fit="cover" :lazy="!(index === 0)" :swiperFlag="true" />
        </div>
      </swiper-slide>
    </swiper>
  </div>
</template>

<script>
import { getBannerListIndex } from '@/api/shop/common';
import { Lazy, Autoplay, Navigation, Pagination, Scrollbar, A11y } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/lazy';
// import 'swiper/css/Direction';
import { getCurrentInstance } from 'vue';
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';

export default {
  components: {
    Swiper,
    SwiperSlide,
  },
  data() {
    return {
      bannerList: [],
    };
  },
  setup() {
    const instance = getCurrentInstance();
    const appStore = useAppStore();
    const userStore = useUserStore();
    watch(() => appStore.winW, (val, oldVal) => {
      let newPc = val > instance.appContext.config.globalProperties.$winW;
      let oldPc = oldVal > instance.appContext.config.globalProperties.$winW;
      if(newPc !== oldPc) {
        instance.ctx.fnGetBannerList();
      }
    });
    return {
      swiperTopModules: [Lazy, Autoplay, Navigation, Pagination, Scrollbar, A11y],
      appStore,
      userStore,
    };
  },
  created() {
    this.fnGetBannerList();
  },
  watch: {
    bannerList: {
      handler() {
        this.swiperTopKey++
      },
      deep: true
    },
  },
  methods: {
    fnGetBannerList() {
      getBannerListIndex({ type: 1, device: (this.appStore.winW > this.$winW ? 'pc' : 'mobile') }).then(res => {
        this.bannerList = res.data || []
      })
    },
    fnGoBack(url, pagePlusImage) {
      if(url) window.open(url + (pagePlusImage ? `&pagePlusImage=${pagePlusImage}` : ''), '_blank')
    },
    fnImgClick(item) {
      if(item?.url == "annualcard") {
        // 年卡
        this.userStore?.loginBefore();
      } else {
        this.fnGoBack(item?.url, item?.pagePlusImage);
      }
    }
  }
};
</script>

<style scoped lang="scss">
:deep.swiper-box {
  border-radius: 8px;
  overflow: hidden;
  .swiper-slide {
    height: auto;
    cursor: pointer;
  }
  .swiper-button-prev,
  .swiper-button-next {
    color: var(--theme-green);
  }
  .swiper-pagination-bullet-active {
    background: var(--theme-green);
  }
}
.item-img {
  position: relative;
  width: 100%;
  // height: 717px;
  height: 388px;
  overflow: hidden;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  img {
    width: 100%;
  }
}
@media (max-width: $winWS) {
  .item-img {
    // height: 8.72rem;
    // height: 4.71rem;
    height: 388px;
  }
}
@media (max-width: $winW) {
  :deep.swiper-box {
    border-radius: 0px;
    .swiper-button-prev,
    .swiper-button-next {
      display: none;
    }
    .swiper-pagination-bullet-active {
      background: var(--theme-green);
    }
  }
  .item-img {
    // 定尺寸
    height: 4.53rem;
  }
}
</style>
