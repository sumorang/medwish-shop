<template>
  <!-- 文章 - h5 -->
  <div class="swiper-box">
    <swiper
      :modules="newsModules"
      :slides-per-view="'auto'"
      :space-between="0"
      :loop="false"
      class="swiper-wrap news"
      ref="newsRef"
      :key="newsKey"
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
        :key="item?.articleId"
        @click="() => {
          if(item?.webUrl) {
            fnGoUrl(item?.webUrl);
          } else {
            $router.push({ path: '/news-detail', query: { id: item?.articleId } })
          }
        }"
      >
        <div class="news-item">
          <div class="flex-center img">
            <imageCom
              :src="item?.mainImgUrl"
              :resizeFlag="[ 440 ]"
              :srcList="[]"
              fit="cover"
              :lazy="!(index === 0 || index === 1)"
              :swiperFlag="true"
            />
          </div>
          <div class="text-uniline-two text-box">
            {{ item?.title }}
            <span class="icon-box">
              <i class="icon-shop icon-shop-fly"></i>
            </span>
          </div>
        </div>
      </swiper-slide>
    </swiper>
  </div>
</template>

<script>
import { getNewsList } from '@/api/shop/common';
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
  props: ["articleType"],
  data() {
    return {
      bannerList: [],
      newsKey: 0,
    };
  },
  setup() {
    return {
      newsModules: [Lazy, Navigation, Pagination, Scrollbar, A11y, Grid],
    };
  },
  watch: {
    bannerList: {
      handler(val) {
        this.newsKey++;
      },
      deep: true
    }
  },
  created() {
    this.fnGetBannerList();
  },
  methods: {
    fnGetBannerList() {
      let that = this;
      getNewsList({
        pageNum: 1,
        pageSize: 6,
        articleType: this.articleType || ''
      }).then(res => {
        that.bannerList = res?.rows || [];
      })
    },
    fnGoUrl(url) {
      if (url) window.open(url, '_blank')
    }
  }
};
</script>

<style scoped lang="scss">
:deep.news { // swiper auto
  .swiper-slide {
    width: 4.32rem;
    margin: 0 0.1rem;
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
//
.news-item {
  cursor: pointer;
  width: 100%;
  .img {
    position: relative;
    background-color: #fff;
    height: 2.56rem;
    border-radius: 16px;
    overflow: hidden;
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
  .text-box {
    box-sizing: border-box;
    padding: 0 0.07rem;
    margin: 0.07rem 0;
    font-size: 12px;
    color: #000000;
    line-height: 15px;
    text-align: left;
    word-break: break-word;
    min-height: 30px;
    position: relative;
    padding-right: calc(0.14rem + 30px);
    .icon-box {
      position: absolute;
      right: 0.07rem;
      top: 0;
      width: 30px;
      height: 30px;
      background: #EFF5F4;
      border-radius: 8px;
      overflow: hidden;
      display: flex;
      justify-content: center;
      align-items: center;
      i {
        font-size: 21px;
        color: var(--theme-green);
      }
    }
  }
}
</style>
