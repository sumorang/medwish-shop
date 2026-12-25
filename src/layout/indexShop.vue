<template>
  <!-- 商城公共页面 -->
  <div class="layout-box" :class="route?.meta?.layoutBg || ''">
    <!-- 头部 -->
    <HeadView v-if="appStore.winW > proxy?.$winW"></HeadView>
    <HeadWrap v-if="appStore.winW <= proxy?.$winW && headWrapShow" :headWrapObj="headWrapObj"></HeadWrap>
    <NavBarView v-else-if="appStore.winW <= proxy?.$winW && headWrapNavBarStr" :title="headWrapNavBarStr"></NavBarView>
    <!-- 内容 -->
    <div class="content-box" :style="route?.meta?.bgColor ? `background-color: ${route?.meta?.bgColor}` : ''">
      <!-- 分类图片 - 暂时用于文章和产品列表 -->
      <div class="nav-img-box" v-if="appStore?.navImgObj?.imgSrc">
        <template v-if="appStore.winW > proxy?.$winW">
          <imageCom :src="appStore?.navImgObj?.imgSrc" :resizeFlag="[]" :srcList="[]" fit="cover" :lazy="true" />
        </template>
        <template v-else>
          <imageCom :src="appStore?.navImgObj?.imgSrc" :resizeFlag="[ 750 ]" :srcList="[]" fit="cover" :lazy="true" />
        </template>
      </div>
      <!-- 面包屑 -->
      <div class="crumbs-cont" v-if="appStore.winW > proxy?.$winW">
        <crumbsCom v-if="route?.meta?.crumbsTit"></crumbsCom>
      </div>
      <router-view />
    </div>
    <!-- 尾部 -->
    <FooterView v-if="appStore.winW > proxy?.$winW"></FooterView>
    <FooterWrap v-else></FooterWrap>
    <!-- 回到顶部 -->
    <div class="top-fixed-cont" :class="{ 'show-none': !pcTopShow }" v-if="appStore.winW > proxy?.$winW">
      <div class="transition-3 show-box" :class="{ 'btn-none': pcTopShow }" @click="pcTopShow = !pcTopShow">
        <el-icon v-show="!pcTopShow"><DArrowLeft /></el-icon>
        <el-icon v-show="pcTopShow"><DArrowRight /></el-icon>
      </div>
      <div class="top-fixed-box">
        <div class="transition-3 top-fixed-item" @click="fnDialogSubscribe">
          <div class="icon">
            <i class="transition-3 icon-shop icon-shop-subscribe"></i>
          </div>
          <div class="text-cont">Subscribe</div>
        </div>
        <router-link to="/contact-us" target="_blank" class="transition-3 top-fixed-item">
          <div class="icon">
            <i class="transition-3 icon-shop icon-shop-inquiry"></i>
          </div>
          <div class="text-cont">Contact Us</div>
        </router-link>
        <div
          class="transition-3 top-fixed-item"
          @click="() => {
            trackWhatsAppClick(); // 埋点 - WhatsApp点击
            fnGoUrl(proxy?.comLinkOutObj[0]?.dictValue);
          }"
        >
          <div class="icon">
            <i class="transition-3 icon-shop icon-shop-whatsapp"></i>
          </div>
          <div class="text-cont">WhatsApp</div>
        </div>
        <div class="transition-3 top-fixed-item" @click="fnGoUrl('https://www.medwish.com/gys/login')">
          <div class="icon">
            <i class="transition-3 icon-shop icon-shop-tianjiagongyingshang"></i>
          </div>
          <div class="text-cont">Supplier</div>
        </div>
        <div
          class="transition-3 top-fixed-item"
          @click="fnDownloadLink('https://medwish.oss-us-west-1.aliyuncs.com/2025/03/11/99e2eb3716ae40b180a45bf125ce1bb0.pdf', 'MedWish.com medical service technology platform Operation manual MedWish.com.pdf')"
        >
          <div class="icon">
            <i class="transition-3 icon-shop icon-shop-info"></i>
          </div>
          <div class="text-cont">Document</div>
        </div>
        <div class="transition-3 top-fixed-item" @click="fnScrollTop">
          <div class="icon">
            <i class="transition-3 icon-shop icon-shop-top"></i>
          </div>
        </div>
      </div>
    </div>
    <div
      v-else
      class="cursor scroll-top"
      :class="{ 'product-detail': (route?.meta?.scrollTop && appStore.winW <= proxy?.$winW) }"
      v-show="scrollY > 0"
      @click="fnScrollTop"
    ></div>
    <!-- 采购节 - 主站活动 -->
    <!-- city国家站点 -->
    <!-- <template v-if="site.id == 0">
      <template v-if="route?.name != 'purchase' && appStore.winW > proxy?.$winW">
        <div class="top-fixed-cont-left" v-if="cgjFlag">
          <el-icon @click.stop="cgjFlag = false" class="transition-3 close-btn"><CloseBold /></el-icon>
          <img @click.stop="router.push('/purchase')" src="@/assets/images/cgj.png" />
        </div>
      </template>
    </template> -->
  </div>
</template>

<script setup lang="ts">
import site from '@/config/site';
import { Toast } from 'vant';
import { blobValidate } from '@/utils/ruoyi';
import { trackWhatsAppClick } from '@/utils/track';
import FileSaver from 'file-saver';
import HeadView from './common/head.vue';
import HeadWrap from './common/headWrap.vue';
import NavBarView from "@/views/common/wrap/navBar.vue";
import crumbsCom from "@/views/common/crumbsCom.vue";
import FooterView from "./common/footer.vue";
import FooterWrap from "./common/footerWrap.vue";
import useAppStore from '@/store/modules/app';
import useDialogStore from '@/store/modules/dialog';
const appStore = useAppStore();
const dialogStore = useDialogStore();
const route = useRoute();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
// 移动端逻辑
const headWrapShow = ref(route?.meta?.headWrap || false);
const headWrapObj = ref(route?.meta?.headWrapObj || {} as object);
const headWrapNavBarStr = ref(route?.meta?.headWrapNavBarStr || '' as any);
watch(route, () => {
  headWrapShow.value = route?.meta?.headWrap || false;
  headWrapObj.value = route?.meta?.headWrapObj || {};
  headWrapNavBarStr.value = route?.meta?.headWrapNavBarStr || '';
  fnbubbleShow();
}, { deep: true })
// 回到顶部
const pcTopShow = ref(true as boolean);
const fnScrollTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth' // 平滑滚动
  });
}
const scrollY = ref(0);
const handleScroll = () => {
  scrollY.value = window.scrollY;
};
// 气泡推送消息
const msgArr = ['just placed an order', 'has submitted a quotation', 'payment successful'];
const getCharacter = (flag) => { //返回一个大写或者小写字母的方法
  var character = "";
  if(flag === "lower"){
    character = String.fromCharCode(Math.floor( Math.random() * 26) + "a".charCodeAt(0));
  }
  if(flag === "upper"){
    character = String.fromCharCode(Math.floor( Math.random() * 26) + "A".charCodeAt(0));
  }
  return character;
}
let ElNotificationHtml = ref(null as any);
let timeOut = ref(null as any);
const onUnmountedFlag = ref(false);
const fnbubbleShow = () => {
  // console.log(ElNotificationHtml.value, timeOut.value)
  if(timeOut.value) clearTimeout(timeOut.value);
  if(ElNotificationHtml.value) ElNotificationHtml.value?.close();
  if(route?.meta?.bubbleFlag) {
    let timeCount = Math.floor( Math.random() * 30000);
    timeOut = setTimeout(() => {
      if(timeOut.value) clearTimeout(timeOut.value);
      if(ElNotificationHtml.value) ElNotificationHtml.value?.close();
      ElNotificationHtml.value = ElNotification({
        title: `${getCharacter('upper')}${getCharacter('lower')}***${getCharacter('lower')}${getCharacter('lower')} ${msgArr[Math.floor( Math.random() * 3)]}`,
        position: 'bottom-left',
        showClose: false,
        customClass: `com-bubble-box ${route?.meta?.bubbleFlag ? '' : 'none'}`,
        duration: 3000,
        onClose: () => {
          if(route?.meta?.bubbleFlag && !onUnmountedFlag.value) fnbubbleShow();
        }
      });
    }, timeCount);
  }
};
fnbubbleShow();
// 跳转
const fnGoUrl = (url) => {
  if (url) window.open(url, '_blank')
}
// 下载介绍文件
function urlToBlob(url: any) {
  if(!url) return;
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', url);
    xhr.responseType = 'blob';
    xhr.onload = function() {
      if (this.status === 200) {
        resolve(this.response);
      } else {
        reject(new Error('Error fetching the resource'));
      }
    };
    xhr.onerror = function() {
      reject(new Error('Network error'));
    };
    xhr.send();
  });
}
const fnDownloadLink = async(fileUrl: any, fileName: any) => {
  if (!(fileUrl && fileName)) return;
  const res = await urlToBlob(fileUrl);
  const isBlob = blobValidate(res);
  if(res && isBlob) {
    // @ts-ignore
    const blob = new Blob([res], { type: 'application/octet-stream' });
    FileSaver.saveAs(blob, fileName);
    //
    fnGoUrl(fileUrl);
  }else {
    Toast({
      className: 'hierarchy',
      type: 'fail',
      message: proxy?.$commonTitObj?.common?.failOperationText || ''
    });
  }
}
// subscribe弹框
const fnDialogSubscribe = () => {
  dialogStore.openDialog({
    title: " ",
    class: "com-dialog-box subscribe-dialog",
    router: "subscriptionView",
    width: "624px",
  })
}
// 采购节
const cgjFlag = ref(true as boolean);

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});
onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
  // 清除气泡
  onUnmountedFlag.value = true;
  if(timeOut.value) clearTimeout(timeOut.value);
  if(ElNotificationHtml.value) ElNotificationHtml.value?.close();
});
</script>

<style scoped lang="scss">
.layout-box {
  background-color: #fff;
  &.layout-grey {
    background-color: #F9F9F9;
  }
}
@media (max-width: $winW) {
  .layout-box {
    box-sizing: border-box;
    padding-bottom: calc(env(safe-area-inset-bottom) + 50px);
    &.layout-grey {
      background-color: #fff;
    }
  }
}

//
.scroll-top {
  position: fixed;
  z-index: 1998;
  bottom: calc(env(safe-area-inset-bottom) + 110px);
  right: 20px;
  width: 50px;
  height: 50px;
  background: url(@/assets/images/Frame5046@2x.png) center no-repeat;
  background-size: cover;
  &.product-detail {
    bottom: calc(env(safe-area-inset-bottom) + 1.8rem + 90px);
  }
}
.top-fixed-cont {
  position: fixed;
  z-index: 999;
  top: 50%;
  right: 0;
  margin-top: -208px;
  min-height: 332px;
  display: flex;
  justify-content: center;
  align-items: center;
  .show-box {
    cursor: pointer;
    width: 30px;
    height: 30px;
    background-color: rgba(0, 0, 0, 0.1);
    display: flex;
    justify-content: center;
    align-items: center;
    border-top-left-radius: 8px;
    border-bottom-left-radius: 8px;
    i {
      font-size: 16px;
      color: #333;
      animation: leftAfter linear 0.8s infinite;
    }
    &.btn-none {
      opacity: 0;
      width: 0;
      i {
        opacity: 0;
        animation: none;
      }
    }
  }
  &:hover {
    .show-box {
      &.btn-none {
        opacity: 1;
        width: 30px;
        i {
          opacity: 1;
        }
      }
    }
  }
  &.show-none {
    transform: translateX(78px);
    -webkit-transform: translateX(78px);
    -moz-transform: translateX(78px);
    -ms-transform: translateX(78px);
    -o-transform: translateX(78px);
  }
}
.top-fixed-box {
  width: 83px;
  border-top-left-radius: 8px;
  border-bottom-left-radius: 8px;
  background-color: #fff;
  box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.2);
  .top-fixed-item {
    cursor: pointer;
    height: 83px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    font-weight: 500;
    font-size: 12px;
    color: #000000;
    line-height: 1.1;
    text-align: center;
    .icon {
      width: 24px;
      height: 24px;
      i {
        font-size: 24px;
        color: #000000;
      }
    }
    .text-cont {
      margin-top: 5px;
    }
    &:hover {
      background: #F4F7FB;
      color: var(--theme-green);
      .icon {
        i {
          color: var(--theme-green);
        }
      }
    }
  }
}
.top-fixed-cont-left {
  cursor: pointer;
  position: fixed;
  z-index: 999;
  bottom: 10%;
  left: 5px;
  width: 120px;
  height: auto;
  img {
    width: 100%;
  }
  .close-btn {
    position: absolute;
    z-index: 99;
    top: 0;
    right: 0;
    font-size: 16px;
    color: #000;
    opacity: 0;
  }
  &:hover {
    .close-btn {
      opacity: 0.6;
    }
  }
}
</style>
