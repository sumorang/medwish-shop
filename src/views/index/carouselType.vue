<template>
  <!-- pc端和h5公用 -->
  <div class="swiper-box" v-if="bannerList && bannerList.length > 0">
    <swiper
      class="swiperType"
      ref="swiperType"
      :modules="swiperTypeModules"
      :slides-per-view="1"
      :space-between="3"
      :loop="true"
      :key="swiperTypeKey"
      :lazy="true"
    >
      <swiper-slide v-for="item in bannerList" :key="item.id" @click="fnGoBack(item.activityUrl)">
        <div class="item-img">
          <imageCom :src="item?.bgImgUrl" :resizeFlag="[]" errorFlag="2" :srcList="[]" fit="contain" :lazy="true" :swiperFlag="true" />
        </div>
      </swiper-slide>
    </swiper>
  </div>
</template>

<script>
import { getActivityListIndex } from '@/api/shop/common'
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
  data() {
    return {
      bannerList: [],
      swiperTypeKey: 0,
    };
  },
  setup() {
    return {
      swiperTypeModules: [Lazy, Navigation, Pagination, Scrollbar, A11y],
    };
  },
  created() {
    this.fnGetBannerList();
  },
  watch: {
    bannerList: {
      handler(val) {
        this.swiperTypeKey++
      },
      deep: true
    }
  },
  methods: {
    fnGetBannerList() {
      getActivityListIndex({ activityAttr: 2 }).then(res => {
        this.bannerList = res.data || []
      })
    },
    fnGoBack(url) {
      if(url) window.open(url, '_blank')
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
}
.item-img {
  position: relative;
  width: 100%;
  // 定尺寸
  height: 173px;
  overflow: hidden;
  img {
    width: 100%;
  }
}
@media (max-width: $winWS) {
  .item-img {
    // 定尺寸
    height: 2.1rem;
  }
}
@media (max-width: $winW) {
  .item-img {
    height: 0.9rem;
  }
}
</style>
