<template>
  <!-- quotation - h5 -->
  <div class="quotation">
    <div class="quotation-title" v-html="$t('quotation.infoStr')"></div>
    <div class="com-vanform-box quotation-cont">
      <van-form ref="quotationFormRef">
        <van-field
          v-model="quotationForm.name"
          type="text"
          name="name"
          :label="$t('quotation.nameForm')"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
          @focus="dialogStore?.fnIsKeyboardOpen(true)"
          @blur="dialogStore?.fnIsKeyboardOpen(false)"
        />
        <van-field
          v-model="quotationForm.email"
          type="text"
          name="email"
          :label="$t('quotation.emailForm')"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
          @focus="dialogStore?.fnIsKeyboardOpen(true)"
          @blur="dialogStore?.fnIsKeyboardOpen(false)"
        />
        <van-field
          v-model="quotationForm.nation"
          type="text"
          name="nation"
          :label="$t('quotation.nationForm')"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
          @focus="dialogStore?.fnIsKeyboardOpen(true)"
          @blur="dialogStore?.fnIsKeyboardOpen(false)"
        />
        <van-field
          v-model="quotationForm.phonenumber"
          type="text"
          name="phonenumber"
          :label="$t('quotation.phoneForm')"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
          @focus="dialogStore?.fnIsKeyboardOpen(true)"
          @blur="dialogStore?.fnIsKeyboardOpen(false)"
        />
        <van-field
          v-model="quotationForm.organization"
          type="text"
          name="organization"
          :label="$t('quotation.companyNameForm')"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
          @focus="dialogStore?.fnIsKeyboardOpen(true)"
          @blur="dialogStore?.fnIsKeyboardOpen(false)"
        />
        <van-field
          v-model="quotationForm.productName"
          disabled
          type="text"
          name="productName"
          :label="$t('quotation.productNameForm')"
          placeholder=" "
          @focus="dialogStore?.fnIsKeyboardOpen(true)"
          @blur="dialogStore?.fnIsKeyboardOpen(false)"
        />
        <van-field
          v-model="quotationForm.message"
          type="text"
          name="message"
          :label="$t('quotation.messageForm')"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
          @focus="dialogStore?.fnIsKeyboardOpen(true)"
          @blur="dialogStore?.fnIsKeyboardOpen(false)"
        />
      </van-form>
      <div class="btn-box com-vanform-btn-box">
        <van-button class="com-van-btn round-four" style="width: 100%;" type="primary" size="normal" @click.prevent="fnSave">
          {{ proxy?.$commonTitObj?.common?.saveText || '' }}
        </van-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast } from 'vant';
import { useI18n } from 'vue-i18n';
import { trackQuotationClick } from '@/utils/track';
import { quotationSubmit } from '@/api/shop/common';
import useDialogStore from '@/store/modules/dialog';
const { t } = useI18n();
const dialogStore = useDialogStore();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
//
const quotationForm = ref({
  productId: dialogStore?.dialogPares?.id || '',
  productModel: dialogStore?.dialogPares?.productModel || '',
  productName: dialogStore?.dialogPares?.productName || '',
  name: '',
  email: '',
  nation: '',
  phonenumber: '',
  organization: '',
  message: ''
});
// ip
const ipStr = ref('' as any);
const getUserIP = (onNewIP) => {
  let MyPeerConnection = (window as any)?.RTCPeerConnection || (window as any)?.mozRTCPeerConnection || (window as any)?.webkitRTCPeerConnection;
  let pc = new MyPeerConnection({
    iceServers: []
  });
  let noop = () => {
  };
  let localIPs = {};
  let ipRegex = /([0-9]{1,3}(\.[0-9]{1,3}){3}|[a-f0-9]{1,4}(:[a-f0-9]{1,4}){7})/g;
  let iterateIP = (ip) => {
    if (!localIPs[ip]) onNewIP(ip);
    localIPs[ip] = true;
  };
  pc.createDataChannel('');
  pc.createOffer().then((sdp: any) => {
    sdp.sdp.split('\n').forEach(function (line) {
      if (line.indexOf('candidate') < 0) return;
      line.match(ipRegex).forEach(iterateIP);
    });
    pc.setLocalDescription(sdp, noop, noop);
  }).catch((reason) => {
  });
  pc.onicecandidate = (ice: any) => {
    if (!ice || !ice.candidate || !ice.candidate.candidate || !ice.candidate.candidate.match(ipRegex)) return;
    ice.candidate.candidate.match(ipRegex).forEach(iterateIP);
  };
};
const fnGetIP = () => {
  getUserIP((ip) => {
    console.log(ip);
    ipStr.value = ip || '';
  })
}
onMounted(() => {
  fnGetIP();
})

// 提交
const quotationFormRef = ref();
const fnSave = () => {
  trackQuotationClick(quotationForm.value?.productId || ''); // 埋点 - quotation点击
  if(!quotationForm.value?.productId) return;
  quotationFormRef.value?.validate().then(async () => {
    Toast.loading({
      className: 'hierarchy',
      // message: 'loading...',
      forbidClick: true,
    });
    await quotationSubmit({
      ...quotationForm.value,
      ip: ipStr.value || ''
    }).then(() => {
      Toast({
        className: 'hierarchy',
        type: 'success',
        message: proxy?.$commonTitObj?.common?.formSuccessHint || '',
        onClose: () => {
          dialogStore.closeDialog();
        }
      });
    }).catch(() => {
      Toast.clear();
    })
  })
}
</script>

<style scoped lang="scss">
.quotation {
  .quotation-title {
    box-sizing: border-box;
    padding: 10px 20px 0;
    font-size: 12px;
    line-height: 1.6;
  }
}
</style>
