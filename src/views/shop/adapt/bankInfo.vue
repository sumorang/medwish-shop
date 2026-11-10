<template>
  <!-- 银行信息 - 弹框 -->
  <div v-if="appStore.winW > proxy?.$winW" style="font-size: 14px;line-height: 2;color: #000;">
    BANK INFORMATION<br />Bank Name: Agricultural Bank of China, Suzhou Branch<br />Address: 17-18/F, 21 Shishan Road, Suzhou, China<br />Account No.:
    10525814040047938<br />SWIFT Bic: ABOCCNBJ103<br />Beneficiary: Jiangsu Medwish.com Network Technology Co., Ltd <br />
  </div>
  <div class="com-price-popup-box" v-else style="min-height: 68vh;">
    <div class="popup-title" v-if="dialogStore?.dialogTitle || popupTitle">{{ dialogStore?.dialogTitle || popupTitle }}</div>
    <div class="com-price-popup-cont">
      <div style="padding: 10px 0;font-size: 12px;line-height: 1.6;color: #000;">
        BANK INFORMATION<br />Bank Name: Agricultural Bank of China, Suzhou Branch<br />Address: 17-18/F, 21 Shishan Road, Suzhou, China<br />Account
        No.: 10525814040047938<br />SWIFT Bic: ABOCCNBJ103<br />Beneficiary: Jiangsu Medwish.com Network Technology Co., Ltd <br />
      </div>
    </div>
    <div class="btn-box com-price-popup-btn">
      <van-button class="com-van-btn" round style="width: 100%;" type="primary" size="small" @click="emit('fnCloseDialog')">
        {{ proxy?.$commonTitObj?.common?.confirmText || '' }}
      </van-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import useUserStore from '@/store/modules/user';
import useAppStore from '@/store/modules/app';
import useDialogStore from '@/store/modules/dialog';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const dialogStore = useDialogStore();
const emit = defineEmits(['fnCloseDialog']);

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
//
const props = defineProps({
  popupTitle: {
    type: String,
    default: ""
  }
})
</script>
