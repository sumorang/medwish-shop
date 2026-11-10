<template>
  <!-- quotation - pc -->
  <div class="quotation-pc">
    <div class="quotation-title" v-html="$t('quotation.infoStr')"></div>
    <div class="com-form-box quotation-form">
      <el-form ref="quotationFormRef" :model="quotationForm" :rules="quotationFormRules" label-position="top">
        <el-form-item prop="name" :label="$t('quotation.nameForm')">
          <el-input v-model="quotationForm.name" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
        </el-form-item>
        <el-form-item prop="email" :label="$t('quotation.emailForm')">
          <el-input v-model="quotationForm.email" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
        </el-form-item>
        <el-form-item prop="nation" :label="$t('quotation.nationForm')">
          <el-input v-model="quotationForm.nation" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
        </el-form-item>
        <el-form-item prop="phonenumber" :label="$t('quotation.phoneForm')">
          <el-input v-model="quotationForm.phonenumber" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
        </el-form-item>
        <el-form-item prop="organization" :label="$t('quotation.companyNameForm')">
          <el-input v-model="quotationForm.organization" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
        </el-form-item>
        <el-form-item prop="productName" :label="$t('quotation.productNameForm')">
          <el-input v-model="quotationForm.productName" disabled type="text" size="large" auto-complete="off" placeholder=" "></el-input>
        </el-form-item>
        <el-form-item prop="message" :label="$t('quotation.messageForm')">
          <el-input v-model="quotationForm.message" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
        </el-form-item>
        <div class="btn-box">
          <van-button class="com-van-btn round-four" style="width: 100%; margin-top: 10px;" type="primary" size="normal" @click.prevent="fnSave">
            {{ proxy?.$commonTitObj?.common?.saveText || '' }}
          </van-button>
        </div>
      </el-form>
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
const quotationFormRules = {
  name: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  email: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  nation: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  phonenumber: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  organization: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  message: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
};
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
  quotationFormRef.value?.validate(async (valid: boolean) => {
    if(valid) {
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
    }
  })
}
</script>
