<template>
  <div class="my-info">
    <NavBarView :title="$t('myInfo.titleNavStr')"></NavBarView>
    <div class="photo">
      <div class="photo-box">
        <!-- 300M限制 -->
        <van-uploader
          preview-size="115"
          v-model="fileList"
          :max-size="314572800"
          accept="image/*"
          :max-count="2"
          :preview-full-image="false"
          :deletable="false"
          multiple
          :before-read="fnFileBeforeRead"
          :after-read="fnFileAfterRead"
          :before-delete="fnFileBeforeDelete"
          @oversize="fnFileOversize"
        >
          <div class="uploader-box">
            <div class="uploader-img" :style="userStore.userInfo?.avatar ? `background-image: url(${userStore.userInfo?.avatar});` : ''"></div>
            <span class="flex-center edit">
              <img src="@/assets/images/wrap/img/icon_edit.png" />
            </span>
          </div>
        </van-uploader>
      </div>
    </div>
    <div class="name">{{ (userStore.userInfo?.firstName || '') + ' ' + (userStore.userInfo?.lastName || '') }}</div>
    <div class="nav">
      <div class="nav-li" @click="router.push({ path: '/my-info-edit' })">
        <div class="li-left">
          <img src="@/assets/images/wrap/img/icon_menu1.png" />
          {{ $t('myInfo.profileStr') }}
        </div>
        <div class="li-right"></div>
      </div>
      <!-- <div class="nav-li">
        <div class="li-left">
          <img src="@/assets/images/wrap/img/icon_menu2.png" />
          Payment Methods
        </div>
        <div class="li-right"></div>
      </div> -->
      <div class="nav-li" @click="router.push({ path: '/address-edit' })">
        <div class="li-left">
          <img src="@/assets/images/wrap/img/icon_menu3.png" />
          {{ $t('myInfo.transportationStr') }}
        </div>
        <div class="li-right"></div>
      </div>
      <div class="nav-li" @click="router.push({ path: '/forgot' })">
        <div class="li-left">
          <img src="@/assets/images/wrap/img/icon_menu4.png" />
          {{ $t('myInfo.passwordStr') }}
        </div>
        <div class="li-right"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast } from 'vant';
import { useI18n } from 'vue-i18n';
import { uploadFile, editUserInfo } from '@/api/shop/common';
import NavBarView from "@/views/common/wrap/navBar.vue";
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

// 获取个人信息
const fnGetUserInfo = () => {
  if (!userStore.token) return;
  userStore.getInfo();
}
// 头像
const fileList = ref([]);
const fnFileBeforeRead = (file: any) => { // 文件读取完成之前
  if (file.length > 1) {
    Toast({
      className: 'hierarchy',
      message: proxy?.$commonTitObj?.common?.fileAstrictHint || ''
    });
    return false;
  }
  // 文件限制校验
  let type = file.type || '';
  if(!(type && (type.split("/")[0] === "image"))) {
    Toast({
      className: 'hierarchy',
      message: proxy?.$commonTitObj?.common?.fileFormatAstrictHint || ''
    });
    return false;
  }
  return true;
}
const fnFileAfterRead = async (file: any) => { // 文件读取完成之后
  Toast.loading({
    className: 'hierarchy',
    duration: 0,
    forbidClick: true,
    // message: "loading...",
  });
  // 文件上传接口
  let that = this;
  let flag = false, resObj = {} as any;
  await uploadFile(file.file).then((res) => {
    if(res.data) {
      resObj = res.data || {};
    }
  });
  if(resObj?.url) {
    await editUserInfo({
      avatar: resObj.url
    }).then((res) => {
      flag = true;
      fnGetUserInfo();
    })
  }
  Toast.clear();
  if(flag) {
    file.url = resObj.url || '';
    file.name = resObj.fileName || '';
    file.content = "";
    fileList.value = [];
    Toast({
      className: 'hierarchy',
      type: 'success',
      message: proxy?.$commonTitObj?.common?.fileSuccessTextHint || ''
    });
  }else {
    fileList.value = [];
    Toast({
      className: 'hierarchy',
      type: 'fail',
      message: proxy?.$commonTitObj?.common?.fileFailTextHint || ''
    });
  }
}
const fnFileBeforeDelete = (files, item) => { // 文件删除前
  fileList.value = [];
}
const fnFileOversize = () => { // 文件大小超出限制时
  Toast({
    className: 'hierarchy',
    message: proxy?.$commonTitObj?.common?.fileSizeAstrictHint || ''
  });
}
</script>

<style lang="scss" scoped>
:deep.my-info {
  padding-top: 0.56rem;
  .photo-box {
    width: 100%;
    height: 100%;
    overflow: hidden;
    // border-radius: 50%;
    // background-position: center;
    // background-repeat: no-repeat;
    // background-size: cover;
    &.img {
      .van-uploader {
        opacity: 0;
      }
    }
  }
  .uploader-box {
    width: 115px;
    height: 115px;
    overflow: hidden;
    position: relative;
    .uploader-img {
      width: 100%;
      height: 100%;
      overflow: hidden;
      border-radius: 50%;
      background-image: url('@/assets/images/avatar.png');
      background-position: center;
      background-repeat: no-repeat;
      background-size: cover;
    }
  }
  .van-uploader__preview {
    border-radius: 50%;
    overflow: hidden;
  }
  .photo {
    margin: 0 auto;
    width: 115px;
    height: 115px;
    overflow: visible;
    position: relative;
    .edit {
      position: absolute;
      bottom: 0;
      right: 0;
      width: 39px;
      height: 39px;
      background: #008016;
      border-radius: 50%;
      border: 2px solid #FFFFFF;
      box-sizing: border-box;
      overflow: hidden;
      img {
        width: 21px;
      }
    }
  }
}
//
.name {
  margin-top: 0.42rem;
  font-size: 0.35rem;
  color: #000000;
  line-height: 41px;
  text-align: center;
}
.nav {
  padding: 0.7em 0.42rem;
}
.nav .nav-li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 1.26rem;
  font-size: 0.28rem;
  color: #000000;
  line-height: 0.33rem;
  border-bottom: 1px solid #ddd;
}
.nav .nav-li .li-left {
  display: flex;
  align-items: center;
}
.nav .nav-li .li-left img {
  width: 0.42rem;
  height: 0.42rem;
  margin-right: 0.14rem;
}
.li-right::after {
  content: "";
  width: 0.16rem;
  height: 0.16rem;
  display: inline-block;
  border-right: 0.05rem solid #008016;
  border-top: 0.05rem solid #008016;
  -webkit-transform: rotate(45deg);
  transform: rotate(45deg);
}
</style>
