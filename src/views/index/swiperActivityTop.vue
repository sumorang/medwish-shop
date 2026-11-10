<template>
  <!-- pc端和h5公用 -->
  <!-- 活动轮播 -->
  <div class="swiper-box">
    <swiper
      :modules="swiperActivityTopKeyModules"
      :slides-per-view="'auto'"
      :space-between="0"
      :loop="false"
      :autoplay="{ delay: 3000, stopOnLastSlide: false, disableOnInteraction: false }"
      navigation
      class="swiper-wrap swiperActivityTop"
      ref="swiperActivityTop"
      :key="swiperActivityTopKey"
      :lazy="{
        loadPrevNext: true,
        loadPrevNextAmount: 2,
        loadOnTransitionStart: true
      }"
      :watchSlidesProgress="true"
      :watchSlidesVisibility="true"
    >
      <swiper-slide v-for="item in bannerList" :key="item.id" @click="fnProductDetailClick(item)">
        <div class="activity-item">
          <div class="transition-3 img">
            <imageCom
              :src="item?.mainImgUrl"
              :resizeFlag="[ 230 ]"
              :srcList="[]"
              fit="contain"
              :lazy="true"
              :swiperFlag="true"
              :watermarkFlag="true"
            />
            <!-- 注意409价格 -->
            <div class="flex-center top-icon-box" v-if="bannerObj?.discount">
              <div class="icon-img"><img src="@/assets/images/icon/Frame.png" /></div>
              <div class="text">-{{ bannerObj?.discount }}%</div>
            </div>
          </div>
          <!-- 注意409价格 -->
          <div class="text-uniline text-box notranslate" v-if="item?.activityPrice">
            {{ item?.activityPrice ? fnComCurrency(item?.activityPrice).divide(100).format() : '0' }}
          </div>
          <div class="btn-box quotation-btn-box" style="padding-top: 4px;padding-bottom: 0;" v-else>
            <van-button
              class="com-van-btn"
              round
              style="width: 100%;"
              type="primary"
              :size="appStore.winW > $winW ? 'small' : 'mini'"
              @click.stop="fnQuotation(item)"
            >
              {{ proxy?.$commonTitObj?.quotationText }}
            </van-button>
          </div>
        </div>
      </swiper-slide>
    </swiper>
  </div>
</template>

<script>
import { Lazy, Autoplay, Navigation, Pagination, Scrollbar, A11y, Grid } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/lazy';
// import 'swiper/css/Direction';
import { useI18n } from 'vue-i18n';
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
import useDialogStore from '@/store/modules/dialog';
import { useProductDetailClick } from '@/composables/useProductDetailPageturns';
export default {
  components: {
    Swiper,
    SwiperSlide,
  },
  props: {
    winW: {
      type: Number,
      default: 1920
    },
    token: {
      type: String,
      default: ""
    },
    bannerObj: {
      type: Object,
      default: () => {}
    },
    bannerList: {
      type: Object,
      default: () => []
    }
  },
  data() {
    return {
      // bannerList: [],
      swiperActivityTopKey: 0,
    };
  },
  setup() {
    const { t } = useI18n();
    const appStore = useAppStore();
    const userStore = useUserStore();
    const dialogStore = useDialogStore();
    const { fnProductDetailClick } = useProductDetailClick();
    const instance = getCurrentInstance();
    const proxy = instance.proxy;
    return {
      swiperActivityTopKeyModules: [Lazy, Autoplay, Navigation, Pagination, Scrollbar, A11y, Grid],
      t,
      appStore,
      userStore,
      dialogStore,
      fnProductDetailClick,
      proxy,
    };
  },
  watch: {
    bannerList: {
      handler(val) {
        this.swiperActivityTopKey++
      },
      deep: true
    }
  },
  methods: {
    fnQuotation(item) {
      this.dialogStore.openDialog({
        title: this.proxy?.$commonTitObj?.quotationText,
        class: "com-dialog-box com-dialog-title com-dialog-pull",
        router: "quotationView",
        width: "500px",
        pares: item || {}
      });
    }
  }
};
</script>

<style scoped lang="scss">
:deep.swiperActivityTop { // swiper auto
  .swiper-slide {
    width: 226px;
    height: auto;
  }
}
@media (max-width: $winWS) {
  :deep.swiperActivityTop { // swiper auto
    .swiper-slide {
      width: 2.75rem;
      height: auto;
    }
  }
}
@media (max-width: $winW) {
  :deep.swiperActivityTop { // swiper auto
    .swiper-slide {
      width: 1.67rem;
      height: auto;
    }
  }
  :deep.swiper-box {
    .swiper-button-prev,
    .swiper-button-next {
      left: 0;
      &::after {
        font-size: 20px;
      }
    }
    .swiper-button-next {
      left: auto;
      right: 0;
    }
  }
}
:deep.swiper-box {
  text-align: left;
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
.top-icon-box {
  position: absolute;
  top: 0;
  left: 0;
  background: var(--theme-green);
  width: auto;
  flex-direction: column;
  .icon-img {
    width: 36px;
    height: auto;
    img {
      display: block;
      width: 100%;
    }
  }
  .text {
    box-sizing: border-box;
    padding: 0 5px;
    font-size: 12px;
    color: #FFFFFF;
    line-height: 15px;
    text-align: center;
  }
}
// 活动位top - pc已适配 - 手机端
:deep.activity-item {
  cursor: pointer;
  display: inline-block;
  vertical-align: top;
  width: 214px;
  height: auto;
  margin: 0 6px;
  .img {
    position: relative;
    height: 290px;
    background: #FFFFFF;
    overflow: hidden;
  }
  &:hover {
    .img {
      img {
        transform: scale(1.1);
        -webkit-transform: scale(1.1);
        -moz-transform: scale(1.1);
        -ms-transform: scale(1.1);
        -o-transform: scale(1.1);
      }
    }
  }
  .text-box {
    box-sizing: border-box;
    padding: 0 8px;
    font-weight: bold;
    font-size: 24px;
    color: #F86339;
    line-height: 40px;
    text-align: left;
    &>span {
      font-size: 16px;
    }
  }
  // &:hover {
  //   .img {
  //     &::before {
  //       content: "";
  //       position: absolute;
  //       z-index: 3;
  //       top: 0;
  //       left: 0;
  //       right: 0;
  //       bottom: 0;
  //       border: 2px solid var(--theme-green);
  //       animation: div5Ani 3s infinite linear;
  //     }
  //   }
  // }
}

@media (max-width: $winWS) {
  .activity-top-box {
    .activity-cont {
      padding-left: 0.1rem;
    }
  }
  .activity-item {
    width: 2.6rem;
    height: auto;
    padding-bottom: 0.01rem;
    margin: 0 0.075rem;
    .img {
      height: 3.52rem;
    }
  }
}
@media (max-width: $winW) {
  .top-icon-box {
    .icon-img {
      width: 0.42rem;
      height: 0.42rem;
    }
    .text {
      padding: 0 0.05rem;
      font-size: 0.18rem;
      line-height: 1.6;
    }
  }
  .activity-top-box {
    width: 7.22rem;
    margin: 0 auto;
    overflow: hidden;
    margin-bottom: 0.21rem;
    .activity-cont {
      padding-left: 0.035rem;
    }
  }
  .activity-item {
    width: 1.6rem;
    height: auto;
    overflow: hidden;
    margin: 0 0.035rem;
    padding-bottom: 0.06rem;
    .img {
      height: 2.16rem;
    }
    .text-box {
      padding: 0;
      font-size: 0.3rem;
      line-height: 2;
      &>span {
        font-size: 0.22rem;
      }
    }
  }
}
</style>
