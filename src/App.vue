<template>
  <div>
    <div class="liuhai-placeholder"></div>
    <metainfo></metainfo>
    <el-config-provider v-cloak :locale="appStore.locale" :size="size">
      <router-view />
    </el-config-provider>
    <!-- 直播 -->
    <!-- isPc && appStore?.winW > proxy?.$winW &&  -->
    <template v-if="false">
      <div
        class="iframe-live-box-all"
        :class="{ 'warp-live': !isPc }"
        v-if="cmef_live_href?.length > 0 && hiddenLive && !(route?.path == '/register' || route?.path == '/profiles-add')"
      >
        <el-icon class="btn-close" v-if="!isPc" style="font-size: 20px;float: right;" @click.stop="hiddenLive = false"><CircleCloseFilled /></el-icon>
        <div style="clear: both;"></div>
        <div class="live-bg" v-if="!userStore?.token && liveBgClickCount <= 0" @click.stop="liveBgClickCount++;router.push('/profiles-add')">
          Register to view more
        </div>
        <div style="display: flex;">
          <template v-for="(dict, index) in cmef_live_href" :key="index">
            <template v-if="dict?.value?.indexOf('show') !== -1 && dict?.remark && !dict.hiddenLive">
              <div class="iframe-live-box">
                <el-icon class="btn-close" @click.stop="dict.hiddenLive = true"><CircleCloseFilled /></el-icon>
                <div class="iframe-cont-box" v-if="dict?.label == 'ytb'">
                  <iframe
                    width="134"
                    height="238"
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
                    width="134"
                    height="238"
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
        </div>
        <!-- TK按钮 -->
        <div class="live-btn-all-box" v-if="cmef_live_href_own?.length > 0">
          <template v-for="(dict, index) in cmef_live_href_own" :key="index">
            <div class="live-btn-el-box" v-if="dict?.value?.indexOf('show') !== -1 && dict?.remark && dict?.label" @click="fnGoUrl(dict?.remark)">
              <img
                v-if="dict?.label === 'fb'"
                src="@/assets/icons/png/livebtn-fb.png"
                alt=""
                style="width: 100%; height: 100%; object-fit: contain;"
              />
              <img
                v-if="dict?.label === 'tk'"
                src="@/assets/icons/png/livebtn-tk.png"
                alt=""
                style="width: 100%; height: 100%; object-fit: contain;"
              />
              <img
                v-if="dict?.label === 'ytb'"
                src="@/assets/icons/png/livebtn-ytb.png"
                alt=""
                style="width: 100%; height: 100%; object-fit: contain;"
              />
            </div>
          </template>
        </div>
      </div>
    </template>
    <PwaInstallProvider />
  </div>
</template>

<script setup lang="ts">
import { getAddr } from "@/api/shop/common";
import { useI18n } from 'vue-i18n';
import useSettingsStore from '@/store/modules/settings';
import { handleThemeStyle } from '@/utils/theme';
import { getCurrentInstance } from 'vue';
import { trackSource } from '@/utils/track';
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
import useDialogStore from '@/store/modules/dialog';
import useDialogComStore from '@/store/modules/dialogCom';
const { locale } = useI18n();
const route = useRoute() as any;
import router from './router';
const appStore = useAppStore() as any;
const userStore = useUserStore() as any;
const dialogStore = useDialogStore() as any;
const dialogComStore = useDialogComStore() as any;
const size = computed(() => appStore.size as any);

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
const { cmef_live_href } = toRefs<any>(proxy?.useDict("cmef_live_href"));
const { cmef_live_href_own } = toRefs<any>(proxy?.useDict("cmef_live_href_own"));
const liveBgClickCount = ref(0 as number);
const hiddenLive = ref(true as boolean);

// 跳转
const fnGoUrl = (url) => {
  if (url) window.open(url, '_blank')
}

const pcNoList = ['/search', '/Search', '/login', '/forgot', '/my-info', '/confirm', '/settings', '/after-sale-detail', '/product-solution', '/withdraw-list', '/share'];
const fnWinWChange = () => {
  dialogStore?.closeDialog();
  dialogComStore?.closeDialog();
  appStore.changeWinW(document.body.getBoundingClientRect().width);
  if(appStore.winW > instance?.appContext.config.globalProperties.$winW && pcNoList.indexOf(route.path) !== -1) router.push('/index');
};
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
const showLive = ref('' as any);
// 专属站点
// const fnGetAddr = async () => {
//   if(route?.query?.cityflag == "main") return;
//   await getAddr().then((res: any) => {
//     if(res?.data?.loginLocation && res?.data?.loginLocation?.indexOf('墨西哥') !== -1) {
//       window.location.href = 'https://www.medwish.com/mx/index';
//     }
//   })
// }
// fnGetAddr();

// 路由问题处理
function getQueryParam(paramName) {
  let search = window.location.search.slice(1);
  if (!search) return null;
  const params = {};
  search.split('&').forEach(item => {
    const arr = item.split('=');
    const key = decodeURIComponent(arr[0]);
    const val = decodeURIComponent(arr.slice(1).join('='));
    params[key] = val;
  });
  return params[paramName] ?? null;
}
// 注册关闭/离开事件
const handleBeforeUnload = (e) => {
  const data = {
    page: appStore?.timeObj?.page || '',
    durationMs: Date.now() - (appStore?.timeObj?.num || 0)
  };
  const blob = new Blob([JSON.stringify(data)], { type: 'text/plain' })
  navigator.sendBeacon('/system/monitor/track/leave', blob);
}

onMounted(() => {
  const utmsource = getQueryParam('utmsource');
  const utmmedium = getQueryParam('utmmedium');
  const utmcampaign = getQueryParam('utmcampaign');
  trackSource(window?.location?.pathname || route?.path || '', {
    utmSource: route?.query?.utmsource || utmsource || '',
    utmMedium: route?.query?.utmmedium || utmmedium || '',
    utmCampaign: route?.query?.utmcampaign || utmcampaign || '',
  }, route?.query || {});
  //
  appStore.changeRegisterShow(true)
  // 通过winW判断pc和h5
  fnWinWChange();
  window.addEventListener('resize', fnWinWChange);
  window.addEventListener('beforeunload', handleBeforeUnload);

  nextTick(() => {
    // 初始化主题样式
    handleThemeStyle(useSettingsStore().theme);
  })
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', fnWinWChange);
  window.removeEventListener('beforeunload', handleBeforeUnload);
})
</script>

<style lang="scss" scoped>
:deep.iframe-live-box-all {
  position: fixed;
  z-index: 999999;
  right: 3px;
  bottom: 10px;
  width: auto;
  height: auto;
  &.warp-live {
    bottom: 56px;
  }
  .live-bg {
    cursor: pointer;
    position: absolute;
    z-index: 99999999;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.6);
    font-size: 24px;
    color: #FFF;
    display: flex;
    justify-content: center;
    align-items: center;
    opacity: 0;
  }
  &:hover {
    .live-bg {
      opacity: 1;
    }
  }
}
:deep.iframe-live-box {
  // position: fixed;
  // z-index: 999999;
  // right: 3px;
  // bottom: 10px;
  position: relative;
  // width: 300px;
  // height: 200px;
  width: 134px;
  height: 238px;
  overflow: hidden;
  margin-left: 10px;
  &:first-child {
    margin-left: 0;
  }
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
