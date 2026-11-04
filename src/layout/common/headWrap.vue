<template>
  <!-- h5端导航 -->
  <div class="transition-3 com-head-warp" :class="{ 'white': (scrollY === 0 && headWrapObj?.homeFlag) }">
    <!-- 头部信息 -->
    <div class="clearfix head-top">
      <div v-if="headWrapObj?.backBtnShow" class="cursor img icon-head-item" @click="router.go(-1)">
        <img src="@/assets/images/wrap/icon/pc_icon_arrow_lift@2x.png" alt="" />
      </div>
      <div v-if="headWrapObj?.navStairShow" class="cursor img icon-head-item" @click="fnNavAllShow">
        <img src="@/assets/images/wrap/icon/icon_category@2x.png" alt="" />
      </div>
      <div
        v-if="headWrapObj?.wathsappBtnShow"
        class="cursor img icon-head-item"
        @click="() => {
          trackWhatsAppClick(); // 埋点 - WhatsApp点击
          fnGoUrl(proxy?.comLinkOutObj[0]?.dictValue)
        }"
      >
        <img src="@/assets/images/wrap/icon/icon_email@2x.png" alt="" />
      </div>
      <div class="logo-box" @click="router.push({ path: '/index' });"></div>
      <div class="cursor img icon-head-item right" @click="translatejsShow = true">
        <img src="@/assets/images/wrap/icon/Slice5@2x.png" alt="" />
      </div>
      <div class="cursor img icon-head-item right" @click="currencyShow = true">
        <img src="@/assets/images/wrap/icon/Slice6@2x.png" alt="" />
      </div>
      <div class="cursor img icon-head-item right" @click="router.push({ path: '/search' });">
        <img src="@/assets/images/wrap/icon/icon_search@2x.png" alt="" />
      </div>
    </div>
    <!-- 导航信息 -->
    <div class="nav-box" v-show="headWrapObj?.navBtnShow">
      <!-- :class="{ 'active': 0 == appStore.navAloneId }" -->
      <!-- @click="fnNavAloneIdChange({ id: 0, label: 'All' })" -->
      <div
        class="cursor transition-3 nav-item"
        @click="() => {
          trackCategoryClick(); // 埋点 - 大分类点击
          router.push({ path: '/product' });
        }"
      >
        All
      </div>
      <!-- :class="{ 'active': item.id == appStore.navAloneId }" -->
      <!-- @click="fnNavAloneIdChange(item)" -->
      <div
        class="cursor transition-3 nav-item"
        v-for="item in appStore.navTreeList"
        :key="item.id"
        @click="() => {
          if(item?.langCode) {
            fnCategoryClick([item?.langCode], item);
          } else {
            fnNavItemClick(item, `${item?.id}`)
          }
        }"
      >
        {{ item.label }}
      </div>
    </div>
  </div>
  <div class="com-head-warp-perch" :class="{ 'nav-show' : headWrapObj?.navBtnShow }" v-show="headWrapObj?.headWrapPerch"></div>
  <!-- 弹框 - 全部导航 -->
  <van-popup v-model:show="navAllShow" position="left" :style="{ width: '80%', height: '100%' }">
    <div class="liuhai-placeholder"></div>
    <!-- 一级 -->
    <div class="nav-all-box" v-if="!navShowTwo">
      <div class="nav-all-top">
        <div class="cursor nav-all-top-item active">All</div>
      </div>
      <div class="nav-all-cont">
        <div class="clearfix flex-center nav-all-item" v-for="item in appStore.navTreeList" :key="item.id" @click="fnNavShowTwoChange(item)">
          <div class="img">
            <imageCom :src="item?.imgUrl" :resizeFlag="[ 80 ]" :srcList="[]" fit="cover" :lazy="true" />
          </div>
          <div class="text-uniline-two text-cont">{{ item.label }}</div>
          <van-icon name="arrow" />
        </div>
      </div>
    </div>
    <!-- 二级 -->
    <div class="nav-all-box nav-all-box-two" v-else>
      <div class="nav-all-top">
        <van-icon @click="fnNavShowTwoChange" class="back" name="arrow-left" />
        <div class="cursor text-uniline nav-all-top-item">
          {{ navTwoObj.label }}
        </div>
      </div>
      <div class="nav-all-cont">
        <div class="nav-all-item-two" v-for="item in navTwoObj.children || []" :key="item.id">
          <div class="cursor title-box">{{ item.label }}</div>
          <div class="nav-all-item-two-box">
            <div
              class="cursor nav-all-item-two-item"
              @click="() => {
                fnNavAllShow();
                if(item?.langCode) {
                  fnCategoryClick([navTwoObj?.langCode, item?.langCode], item);
                } else {
                  fnNavItemClick(item, `${navTwoObj?.id},${item?.id}`)
                }
              }"
            >
              <div class="img">
                <imageCom :src="item?.imgUrl" :resizeFlag="[ 140 ]" errorFlag="5" :srcList="[]" fit="cover" :lazy="true" />
                <!-- <img style="object-fit: contain;" src="@/assets/images/navAll.webp" /> -->
              </div>
              <div class="text-uniline-two text">View all</div>
            </div>
            <div
              class="cursor nav-all-item-two-item"
              v-for="itemTwo in item.children || []"
              :key="itemTwo.id"
              @click="() => {
                fnNavAllShow();
                if(item?.langCode) {
                  fnCategoryClick([navTwoObj?.langCode, item?.langCode, itemTwo?.langCode], itemTwo);
                } else {
                  fnNavItemClick(itemTwo, `${navTwoObj?.id},${item?.id},${itemTwo?.id}`)
                }
              }"
            >
              <div class="img">
                <imageCom :src="itemTwo?.imgUrl" :resizeFlag="[ 140 ]" :srcList="[]" fit="cover" :lazy="true" />
              </div>
              <div class="text-uniline-two text">{{ itemTwo.label }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </van-popup>
  <!-- 动作面板 - 货币 -->
  <van-action-sheet
    v-model:show="currencyShow"
    :actions="currencyList"
    :cancel-text="proxy?.$commonTitObj?.actionCancelBtnText"
    close-on-click-action
    @cancel="currencyShow = false"
  />
  <!-- 动作面板 - 语言 -->
  <!-- <van-action-sheet
    v-model:show="translatejsShow"
    :actions="translatejsList"
    :cancel-text="proxy?.$commonTitObj?.actionCancelBtnText"
    close-on-click-action
    @cancel="translatejsShow = false"
    @select="fnTranslatejsActSelect"
  /> -->
  <van-action-sheet v-model:show="translatejsShow" :cancel-text="proxy?.$commonTitObj?.actionCancelBtnText" @cancel="translatejsShow = false">
    <div class="notranslate content">
      <div v-for="(item, index) in translatejsList" :key="index" @click="fnTranslatejsActSelect(item)">
        <a class="ignore" href="#">
          <button type="button" class="van-action-sheet__item" :style="item?.color ? `color: ${ item?.color }` : ''">
            <span class="van-action-sheet__name">{{ item?.name || '' }}</span>
          </button>
        </a>
      </div>
    </div>
  </van-action-sheet>

  <!--  -->
  <div class="scroll-top-box">
    <template v-if="route?.name != 'purchase'">
      <div
        class="cursor scroll-top"
        style="margin-bottom: 8px;width: 60px;height: auto;background-color: transparent;margin-left: -10px;position: relative;"
        v-if="cgjFlag"
      >
        <el-icon @click.stop="cgjFlag = false" class="transition-3 close-btn"><CloseBold /></el-icon>
        <img @click.stop="router.push('/purchase')" style="width: 100%;" src="@/assets/images/cgj.png" />
      </div>
    </template>
    <!-- <div class="cursor scroll-top" style="margin-bottom: 8px;" v-if="canInstall" @click="install">
      <el-icon><Menu /></el-icon>
    </div> -->
    <div
      class="cursor scroll-top"
      @click="() => {
        trackWhatsAppClick(); // 埋点 - WhatsApp点击
        fnGoUrl(proxy?.comLinkOutObj[0]?.dictValue)
      }"
    >
      <i class="icon-shop icon-shop-whatsapp"></i>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast } from 'vant';
import { useI18n } from 'vue-i18n';
import { onMounted, onUnmounted } from 'vue';
import { trackWhatsAppClick, trackCategoryClick, trackLanguageSwitch } from "@/utils/track";
import useAppStore from '@/store/modules/app';
import { useCategoryClick, useNavItemClick } from '@/composables/useCategoryClick';
const { fnCategoryClick } = useCategoryClick();
const { fnNavItemClick } = useNavItemClick();
const { locale } = useI18n();
const appStore = useAppStore();
const route = useRoute();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
// 控制各个组件的显示隐藏
const props = defineProps({
  headWrapObj: {
    type: Object,
    default: () => { }
  },
})

// 滚动控制导航背景
const scrollY = ref(0);
const handleScroll = () => {
  scrollY.value = window.scrollY;
};
onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});
onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});

// 全部导航
const fnNavAloneIdChange = (item: any) => {
  if(item.id == 0 && item.label == 'All') { // 一级分类
    appStore.changeNavAloneTwoList(appStore.navTreeList || []);
    appStore.changeNavAloneId(item.id || 0);
  }else {
    appStore.changeNavAloneTwoList(item.children || []);
    appStore.changeNavAloneId(item.id || 0);
  }
}
const navAllShow = ref(false);
const fnNavAllShow = () => {
  navAllShow.value = !navAllShow.value;
}
const navShowTwo = ref(false);
const navTwoObj = ref({} as any);
const fnNavShowTwoChange = (obj: object) => {
  navShowTwo.value = !navShowTwo.value;
  if (obj) navTwoObj.value = obj || {}
}
// 跳转
const fnGoUrl = (url) => {
  if (url) window.open(url, '_blank')
}
// 货币
const currencyShow = ref(false);
const currencyList = ref([
  { name: 'U.S. dollar', color: '#008016' },
]);
// 语言
const translatejsShow = ref(false);
const translatejsListStart = [
  {
    name: 'English',
    value: 0,
    lang: 'english',
    gglang: 'en'
  },
  {
    name: 'Español',
    value: 1,
    lang: 'spanish',
    gglang: 'es'
  },
  {
    name: 'Français',
    value: 2,
    lang: 'french',
    gglang: 'fr'
  },
  {
    name: 'Português',
    value: 3,
    lang: 'portuguese',
    gglang: 'pt'
  },
  {
    name: '简体中文',
    value: 4,
    lang: 'chinese_simplified',
    gglang: 'zh-CN'
  },
] as any;
const translatejsList = ref(JSON.parse(JSON.stringify(translatejsListStart)) as any);
const fnGetTranslatejsActStart = () => {
  let lang = localStorage.getItem('translateLang') || 'english'; // 从本地存储获取当前语言，默认英语
  let langIndex = translatejsList.value.findIndex((item: any) => item.lang == lang); // 查找语言索引
  if(langIndex == -1) langIndex = 0; // 未找到则默认使用第一个
  translatejsList.value[langIndex].color = '#008016'; // 设置选中项颜色
  fnTranslatejsActSelect(translatejsList.value[langIndex || 0]); // 执行选中逻辑
}
const fnTranslatejsActSelect = (item: any, start: any = '') => {
  let langIndex = item?.value || 0;
  window.localStorage.setItem('translateLang', item?.lang || translatejsList.value[0]?.lang);
  translatejsList.value = JSON.parse(JSON.stringify(translatejsListStart));
  translatejsList.value[langIndex].color = '#008016';
  translatejsShow.value = false;
  changeLang(translatejsList.value[langIndex || 0]?.gglang, start);
}
const changeLang = (lang: any, start: any = '') => {
  const combo = document.querySelector('.goog-te-combo') as HTMLSelectElement;
  if (!combo) return;
  if(!start) trackLanguageSwitch(lang);

  combo.value = lang;
  combo.dispatchEvent(new Event('change'));
};
// 采购节
const cgjFlag = ref(true as boolean);

onMounted(() => {
  // 语言
  fnGetTranslatejsActStart();
});
</script>

<style scoped lang="scss">
:deep.com-head-warp {
  position: fixed;
  z-index: 1999;
  top: env(safe-area-inset-top, 0);
  left: 0;
  width: 100%;
  height: auto;
  background-color: var(--theme-green);

  &.white {
    background-color: transparent;
  }

  .head-top {
    box-sizing: border-box;
    padding: 0 0.32rem;

    .icon-head-item {
      float: left;
      width: 0.42rem;
      height: 0.42rem;
      overflow: hidden;
      box-sizing: content-box;
      padding: 0.21rem 0.1rem;

      &.right {
        float: right;
      }
    }

    .logo-box {
      position: absolute;
      top: 0;
      left: 50%;
      margin-left: -1.08rem;
      width: 2.16rem;
      height: 0.84rem;
      background: url(@/assets/logo/icon_logo@2x.png) center no-repeat;
      background-size: 100% auto;
    }
  }

  .nav-box {
    width: 100%;
    height: 0.84rem;
    line-height: 0.84rem;
    box-sizing: border-box;
    padding: 0 0.12rem;
    overflow-y: hidden;
    overflow-x: auto;
    display: flex;
    white-space: nowrap;

    .nav-item {
      display: inline-block;
      vertical-align: top;
      font-size: 0.24rem;
      font-weight: 500;
      color: #fff;
      white-space: nowrap;
      opacity: 0.72;
      box-sizing: border-box;
      margin: 0 0.18rem;
      position: relative;

      &::after {
        content: "";
        position: absolute;
        bottom: 0.14rem;
        left: 0;
        width: 100%;
        height: 1px;
        background-color: #fff;
        transition: all ease-out 0.3s;
        -webkit-transition: all ease-out 0.3s;
        -moz-transition: all ease-out 0.3s;
        -ms-transition: all ease-out 0.3s;
        -o-transition: all ease-out 0.3s;
        opacity: 0;
      }

      &.active {
        opacity: 1;

        &::after {
          opacity: 1;
        }
      }
    }
  }
}

.nav-all-box {
  position: relative;
  background-color: #fff;

  .nav-all-top {
    height: 0.84rem;
    line-height: 0.84rem;
    border-bottom: 1px solid #e5e5e5;
    color: #000;
  }

  .nav-all-top-item {
    display: inline-block;
    vertical-align: top;
    height: 100%;
    font-size: 0.24rem;
    font-weight: 600;
    box-sizing: border-box;
    margin: 0 0.24rem;
    position: relative;

    &::before {
      content: "";
      position: absolute;
      bottom: 0.13rem;
      left: 0;
      width: 100%;
      height: 2px;
      background-color: #000;
      opacity: 0;
      transition: all ease-out 0.3s;
      -webkit-transition: all ease-out 0.3s;
      -moz-transition: all ease-out 0.3s;
      -ms-transition: all ease-out 0.3s;
      -o-transition: all ease-out 0.3s;
    }

    &.active {
      &::before {
        opacity: 1;
      }
    }
  }

  .nav-all-cont {
    height: calc(100vh - 0.84rem - 1px);
    overflow-x: hidden;
    overflow-y: auto
  }

  .nav-all-item {
    box-sizing: border-box;
    padding: 0.15rem 0.2rem 0.15rem 0.4rem;
    height: 1.2rem;
    justify-content: flex-start;

    .img {
      float: left;
      width: 0.8rem;
      height: 0.8rem;
      border: 1px solid #e5e5e5;
      border-radius: 50%;
      background-color: #fafafa;
      overflow: hidden;
      margin-right: 0.12rem;

      img {
        height: 100%;
      }
    }

    .text-cont {
      float: left;
      width: calc(100% - 1.15rem - 20px);
      margin-right: 5px;
      max-height: 0.8rem;
      font-size: 0.28rem;
      line-height: 0.4rem;
      -webkit-line-clamp: 2;
      line-clamp: 2;
    }

    &>i {
      float: right;
    }
  }

  &.nav-all-box-two {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;

    .nav-all-top {
      box-sizing: border-box;
      padding: 0 0.22rem;
      justify-content: flex-start;
    }

    i.back {
      font-size: 0.42rem;
      line-height: 0.84rem;
    }

    .nav-all-top-item {
      width: calc(100% - 1.28rem);
      text-align: center;
      box-sizing: border-box;
      padding: 0 0.1rem;
    }
  }

  .nav-all-item-two {
    box-sizing: border-box;
    padding: 0 0.12rem 0.24rem;

    &:first-child {
      padding-top: 0.24rem;
    }

    .title-box {
      font-size: 0.24rem;
      line-height: 1.5;
      box-sizing: border-box;
      padding: 0.1rem 0.2rem;
    }

    .nav-all-item-two-box {
      display: flex;
      justify-content: flex-start;
      justify-items: flex-start;
      flex-direction: row;
      flex-wrap: wrap;
      border-bottom: 1px solid #e5e5e5;
    }

    .nav-all-item-two-item {
      width: 1.7rem;
      margin: 0 0.1rem 0.13rem;

      .img {
        margin: 0 auto;
        width: 1.32rem;
        height: 1.32rem;
        background-color: #f3f3f3;
        border-radius: 50%;
        overflow: hidden;
        margin-bottom: 0.04rem;
        box-shadow: 0 0 3px rgba(0, 0, 0, 0.2);

        img {
          height: 100%;
        }
      }

      .text {
        height: 0.6rem;
        overflow: hidden;
        font-size: 0.24rem;
        line-height: 0.3rem;
        text-align: center;
        word-break: break-word;
      }
    }
  }
}
.com-head-warp-perch {
  height: 0.84rem;
  &.nav-show {
    height: 1.68rem;
  }
}
.scroll-top-box {
  position: fixed;
  z-index: 1998;
  bottom: calc(env(safe-area-inset-bottom) + 160px);
  right: 27px;
  width: 36px;
  height: auto;
}
.scroll-top {
  width: 36px;
  height: 36px;
  background: #fff;
  border-radius: 50%;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  font-size: 20px;
  color: #666666;
  display: flex;
  justify-content: center;
  align-items: center;
}
.close-btn {
  position: absolute;
  z-index: 99;
  top: 0;
  right: 0;
  font-size: 16px;
  color: #000;
  opacity: 0.6;
}
</style>
