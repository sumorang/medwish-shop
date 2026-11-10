<template>
  <div class="setting">
    <NavBarView :title="$t('setting.titleNavStr')"></NavBarView>
    <div class="setting-box">
      <div class="text-uniline setting-item" @click="router.push('/about-medwish')">
        {{ $t('setting.aboutMedWishStr') }}
        <van-icon class="icon-right" name="arrow" />
      </div>
      <div class="text-uniline setting-item" @click="router.push('/contact-us')">
        {{ $t('setting.contactUsStr') }}
        <van-icon class="icon-right" name="arrow" />
      </div>
      <div class="text-uniline setting-item" @click="router.push('/return-and-refund-policy')">
        {{ $t('setting.returnAndRefundPolicyStr') }}
        <van-icon class="icon-right" name="arrow" />
      </div>
      <div class="text-uniline setting-item" @click="router.push('/privacy-policy')">
        {{ $t('setting.privacyPolicyStr') }}
        <van-icon class="icon-right" name="arrow" />
      </div>
      <div class="text-uniline setting-item" @click="router.push('/transaction-rules')">
        {{ $t('setting.transactionRulesStr') }}
        <van-icon class="icon-right" name="arrow" />
      </div>
      <div class="text-uniline setting-item" @click="router.push('/certifications')">
        {{ $t('setting.certificationsStr') }}
        <van-icon class="icon-right" name="arrow" />
      </div>
      <div class="text-uniline setting-item" @click="router.push('/shipping-policy')">
        {{ $t('setting.shippingPolicyStr') }}
        <van-icon class="icon-right" name="arrow" />
      </div>
      <div class="text-uniline setting-item" @click="router.push('/terms-and-conditions')">
        {{ $t('setting.termsConditionsStr') }}
        <van-icon class="icon-right" name="arrow" />
      </div>
      <div class="text-uniline setting-item" @click="router.push('/financing-services')">
        {{ $t('setting.financingServiceStr') }}
        <van-icon class="icon-right" name="arrow" />
      </div>
      <!-- 退出登录 -->
      <div class="text-uniline setting-item" v-if="userStore.token" @click="fnLogOut">
        {{ $t('setting.signOutStr') }}
        <van-icon class="icon-right" name="arrow" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Dialog } from "vant";
import { useI18n } from 'vue-i18n';
import NavBarView from "@/views/common/wrap/navBar.vue";
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

// 注销
const fnLogOut = () => {
  Dialog.confirm({
    className: 'com-logout-dialog',
    title: proxy?.$commonTitObj?.common?.logoutTitleText || '',
    message: proxy?.$commonTitObj?.common?.logoutContText || '',
    confirmButtonText: proxy?.$commonTitObj?.common?.logoutConfirmText || '',
    cancelButtonText: proxy?.$commonTitObj?.common?.logoutCancelText || '',
  }).then(() => {
    userStore.logout();
    router.push('/index');
  })
}
</script>

<style lang="scss" scoped>
.setting-box {
  box-sizing: border-box;
  padding: 0 21px;
}

.setting-item {
  box-sizing: border-box;
  padding: 22px 0;
  border-bottom: 1px solid #DDDDDD;
  font-weight: 400;
  font-size: 14px;
  color: #000000;
  line-height: 17px;
  text-align: left;
  box-sizing: border-box;
  padding-right: 30px;
  position: relative;

  .icon-right {
    position: absolute;
    top: 22px;
    right: 5px;
    font-size: 18px;
    color: var(--theme-green);
  }

  &:last-child {
    border: 0;
  }
}
</style>
