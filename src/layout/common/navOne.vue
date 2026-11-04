<template>
  <!-- pc端 - 一级导航 -->
  <div class="swiper-box nav-stair-cont">
    <swiper
      :modules="navStairKeyModules"
      :slides-per-view="'auto'"
      :space-between="0"
      :loop="false"
      :navigation="{ nextEl: '.nav-stair-btn.right', prevEl: '.nav-stair-btn.left' }"
      class="swiper-wrap navStair"
      ref="navStair"
      :key="navStairKey"
    >
      <swiper-slide>
        <!-- @click="fnNavAloneIdChange({ id: 0, label: 'All' })" -->
        <!-- :class="{ 'active': 0 == appStore.navAloneId }" navAct -->
        <div
          class="cursor nav-stair-li"
          :class="{ 'active': 'all' == navAct }"
          @click="() => {
            trackCategoryClick(); // 埋点 - 大分类点击
            $router.push({ path: '/product' })
          }"
        >
          All
        </div>
      </swiper-slide>
      <swiper-slide v-for="item in bannerList" :key="item.id">
        <!-- @click="fnNavAloneIdChange(item)" -->
        <!-- :class="{ 'active': item.id == appStore.navAloneId }" -->
        <!-- @mouseover="fnNavLiMouseover(item)" @mouseout="fnNavLiMouseout" -->
        <div
          class="cursor nav-stair-li"
          :class="{ 'active': item?.id == navAct }"
          @click="() => {
            if(item?.langCode) {
              fnCategoryClick([item?.langCode], item);
            } else {
              fnNavItemClick(item, `${item?.id}`)
            }
          }"
        >
          {{ item.label || '' }}
        </div>
      </swiper-slide>
    </swiper>
    <div class="nav-stair-btn left" v-if="bannerList && bannerList.length > 0">
      <el-icon><ArrowLeftBold /></el-icon>
    </div>
    <div class="nav-stair-btn right" v-if="bannerList && bannerList.length > 0">
      <el-icon><ArrowRightBold /></el-icon>
    </div>
  </div>
</template>

<script>
import { Navigation, Pagination, Scrollbar, A11y, Grid } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
// import 'swiper/css/Direction';
import useAppStore from '@/store/modules/app';
import { trackCategoryClick } from '@/utils/track';
import { useCategoryClick, useNavItemClick } from '@/composables/useCategoryClick';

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
      navStairKey: 0,
      listObj: {},
    };
  },
  computed: {
    navAct() {
      let id = '';
      if(this.$route.name === 'product') {
        if(this.$route?.query?.id) {
          id = this.$route?.query?.id?.split(',')[0];
        }else {
          id = 'all';
        }
      } else if(this.$route.name === 'product-pageResolver') {
        if(this.listObj?.typeId) {
          id = this.listObj?.typeId + '';
        } else {
          id = '';
        }
      }
      return id || '';
    },
  },
  setup() {
    const appStore = useAppStore();
    const instance = getCurrentInstance();
    const proxy = instance.proxy;
    const { fnCategoryClick } = useCategoryClick();
    const { fnNavItemClick } = useNavItemClick();
    return {
      navStairKeyModules: [Navigation, Pagination, Scrollbar, A11y, Grid],
      appStore,
      proxy,
      fnCategoryClick,
      fnNavItemClick,
    };
  },
  watch: {
    bannerList: {
      handler(val) {
        this.navStairKey++
      },
      deep: true
    }
  },
  mounted() {
    this.navStairKey++;
    // 从动态路由判断页面接值
    this.proxy?.mittBus.on('fnNavOneAct', (data = {}) => {
      this.listObj = data || {};
    });
  },
  methods: {
    fnNavAloneIdChange(item) {
      if(item.id == 0 && item.label == 'All') { // 一级分类
        this.appStore.changeNavAloneTwoList(this.appStore.navTreeList || []);
        this.appStore.changeNavAloneId(item.id || 0);
      }else {
        this.appStore.changeNavAloneTwoList(item.children || []);
        this.appStore.changeNavAloneId(item.id || 0);
      }
    },
    fnNavLiMouseover(item) {
      if(item && item?.id) this.appStore.changeNavLiItemHover(item);
    },
    fnNavLiMouseout(event) {
      const toElement = event.toElement;
      if (!(toElement && toElement.className === 'scroll-box')) {
        this.appStore.changeNavLiItemHover();
      }
    },
  }
};
</script>

<style scoped lang="scss">
:deep.navStair { // swiper auto
  .swiper-slide {
    width: auto !important;
    height: auto;
  }
}
:deep.nav-stair-cont {
  overflow: hidden;
  width: 100%;
  height: 100%;
  text-align: right;
  .swiper-wrap {
    width: calc(100% - 48px);
    float: left;
    box-shadow: inset -2px 0 0 0px rgba(0 , 0, 0, 0.2);
    text-align: left;
  }
  .nav-stair-btn {
    cursor: pointer;
    display: inline-block;
    vertical-align: top;
    margin-top: 6px;
    width: 24px;
    height: 24px;
    font-size: 20px;
    color: #FFFFFF;
    &.swiper-button-disabled {
      opacity: 0.5;
    }
  }
}
.nav-stair-li {
  display: inline-block;
  vertical-align: top;
  word-break: break-all;
  width: auto;
  height: 36px;
  font-weight: 500;
  font-size: 14px;
  color: #FFFFFF;
  line-height: 36px;
  text-align: center;
  box-sizing: border-box;
  padding: 0 12px;
  position: relative;
  &::after {
    content: "";
    display: block;
    position: absolute;
    bottom: 6px;
    left: 12px;
    right: 12px;
    width: calc(100% - 24px);
    height: 2px;
    background-color: #FFFFFF;
    border-radius: 2px;
    opacity: 0;
    transition: all ease-out .3s;
    -webkit-transition: all ease-out .3s;
    -moz-transition: all ease-out .3s;
    -ms-transition: all ease-out .3s;
    -o-transition: all ease-out .3s;
  }
  &.active {
    &::after {
      opacity: 1;
    }
  }
}
</style>
