<template>
  <metainfo></metainfo>
  <el-config-provider v-cloak :locale="appStore.locale" :size="size">
    <router-view />
  </el-config-provider>
  <!-- 直播 -->
  <template v-if="isPc && appStore?.winW > proxy?.$winW && cmef_live_href?.length > 0 && showLive">
    <template v-for="(dict, index) in cmef_live_href" :key="index">
      <template v-if="dict?.value == 'show' && dict?.remark">
        <div class="iframe-live-box">
          <el-icon class="btn-close" @click.stop="showLive = false"><CircleCloseFilled /></el-icon>
          <div class="iframe-cont-box" v-if="dict?.label == 'ytb'">
            <iframe
              width="300"
              height="200"
              :src="dict.remark"
              frameborder="0"
              allowfullscreen
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              style="border:none;overflow:hidden;width:100%;height: 100%;"
              referrerpolicy="strict-origin-when-cross-origin"
              title="YouTube video player"
            ></iframe>
          </div>
          <div class="iframe-cont-box" v-else>
            <iframe
              width="300"
              height="200"
              :src="dict.remark"
              frameborder="0"
              allowfullscreen="true"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              style="border:none;overflow:hidden;width:100%;height: 100%;"
              allowFullScreen="true"
              scrolling="no"
            ></iframe>
          </div>
        </div>
      </template>
    </template>
  </template>
</template>

<script setup lang="ts">
import { getAddr } from "@/api/shop/common";
import { useI18n } from 'vue-i18n';
import useSettingsStore from '@/store/modules/settings';
import { handleThemeStyle } from '@/utils/theme';
import { getCurrentInstance } from 'vue';
import useAppStore from '@/store/modules/app';
import useDialogStore from '@/store/modules/dialog';
import useDialogComStore from '@/store/modules/dialogCom';
const { locale } = useI18n();
import router from './router';
const appStore = useAppStore();
const dialogStore = useDialogStore();
const dialogComStore = useDialogComStore();
const route = useRoute();
const size = computed(() => appStore.size as any);

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
const { cmef_live_href } = toRefs<any>(proxy?.useDict("cmef_live_href"));

const pcNoList = ['/search', '/Search', '/login', '/forgot', '/my-info', '/confirm', '/settings', '/after-sale-detail', '/product-solution', '/withdraw-list', '/share'];
const fnWinWChange = () => {
  dialogStore?.closeDialog();
  dialogComStore?.closeDialog();
  appStore.changeWinW(document.body.getBoundingClientRect().width);
  if(appStore.winW > instance?.appContext.config.globalProperties.$winW && pcNoList.indexOf(route.path) !== -1) router.push('/index');
};
// 系统语言 - 暂时默认为英语
const fnLanguageSelect = (item: any) => {
  if(item && item.value) {
    locale.value = item.value;
    appStore.changeLanguage(item.value);
  }
}
fnLanguageSelect(
  {
    name: 'English',
    value: 'en_US',
    color: locale.value == 'en_US' ? '#008016' : ''
  },
);
// 判断是否是手机端
const isPc = ref(false as boolean);
const fnJudgmentIsMobile = () => {
  const userAgent = navigator.userAgent.toLowerCase() as any;
  const isMobile = /iphone|ipad|ipod|android/.test(userAgent) as any;
  if(!isMobile) {
    isPc.value = true;
  } else {
    isPc.value = false;
  }
}
fnJudgmentIsMobile();
const showLive = ref(true as boolean);
// 专属站点
const fnGetAddr = async () => {
  await getAddr().then((res: any) => {
    if(res?.data?.loginLocation && res?.data?.loginLocation?.indexOf('墨西哥') !== -1) {
      window.location.href = 'https://www.medwish.com/mxg/index';
    }
  })
}
fnGetAddr();

onMounted(() => {
  appStore.changeRegisterShow(true)
  // 通过winW判断pc和h5
  fnWinWChange();
  window.addEventListener('resize', fnWinWChange);
  nextTick(() => {
    // 初始化主题样式
    handleThemeStyle(useSettingsStore().theme)
  })
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', fnWinWChange)
})
</script>

<style lang="scss" scoped>
:deep.iframe-live-box {
  position: fixed;
  z-index: 999999;
  right: 3px;
  bottom: 10px;
  width: 300px;
  height: 200px;
  overflow: hidden;
  .iframe-cont-box {
    position: relative;
    z-index: 111;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }
  .btn-close {
    cursor: pointer;
    position: absolute;
    top: 0;
    right: 0;
    z-index: -1;
    font-size: 36px;
    line-height: 1.1;
    opacity: 0;
  }
  &:hover {
    .btn-close {
      opacity: 1;
      z-index: 9999999;
    }
  }
  // 不让触摸
  // &::after {
  //   content: "";
  //   position: absolute;
  //   z-index: 999999;
  //   top: 0;
  //   bottom: 0;
  //   left: 0;
  //   right: 0;
  //   width: 100%;
  //   height: 100%;
  // }
}
</style>
