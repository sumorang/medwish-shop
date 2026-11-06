<template>
  <!-- 账户信息 - h5 -->
  <div class="contact-us-from">
    <div class="com-vanform-box contact-us-from-cont">
      <van-form ref="myinfoRef">
        <van-field
          v-model="myInfoForm.bankName"
          type="text"
          name="Bank Name"
          label="Bank Name"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
        />
        <van-field v-model="myInfoForm.swiftBic" type="text" name="SWIFT/BIC Code" label="SWIFT/BIC Code" placeholder=" " />
        <van-field
          v-model="myInfoForm.accountUserName"
          type="text"
          name="Account Holder's Name"
          label="Account Holder's Name"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
        />
        <van-field
          v-model="myInfoForm.bankAccount"
          type="text"
          name="Account Number"
          label="Account Number"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
        />
      </van-form>
      <div class="btn-box com-vanform-btn-box">
        <van-button class="com-van-btn round-four" style="width: 100%;" type="primary" size="normal" @click.prevent="fnSave"> SAVE </van-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast } from 'vant';
import { useI18n } from 'vue-i18n';
import { listbankInfoListDetail, listbankInfoListAdd, listbankInfoListEdit } from '@/api/shop/common';
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const router = useRouter();
const props = defineProps({
  mainId: null
})
const emit = defineEmits(['refreshList']);

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

const myInfoForm = ref({
  id: '',
  bankName: "",
  swiftBic: "",
  accountUserName: "",
  bankAccount: '',
});

// 详情
const fnDetail = (id) => {
  if(!id) return;
  listbankInfoListDetail(id).then(res => {
    myInfoForm.value = {
      ...res?.data || {},
    };
  })
}

// 提交
const myinfoRef = ref();
const fnSave = () => {
  myinfoRef.value?.validate().then(async () => {
    Toast.loading({
      className: 'hierarchy',
      duration: 0,
      forbidClick: true,
      // message: "loading...",
    });
    if(myInfoForm.value?.id) {
      await listbankInfoListEdit({
        ...myInfoForm.value
      }).then(() => {
        Toast.clear();
        Toast({
          type: 'success',
          className: 'hierarchy',
          message: proxy?.$commonTitObj?.common?.formSuccessHint || '',
          onClose: () => {
            emit("refreshList"); // 刷新数据
          }
        });
      }).catch(() => {
        Toast.clear();
      })
    } else {
      await listbankInfoListAdd({
        ...myInfoForm.value
      }).then(() => {
        Toast.clear();
        Toast({
          type: 'success',
          className: 'hierarchy',
          message: proxy?.$commonTitObj?.common?.formSuccessHint || '',
          onClose: () => {
            emit("refreshList"); // 刷新数据
          }
        });
      }).catch(() => {
        Toast.clear();
      })
    }
  })
}

onMounted(() => {
  if(props?.mainId) fnDetail(props?.mainId);
});
</script>

<style lang="scss" scoped>
.contact-us-from-cont {
  padding: 0;
  margin: 0;
}
</style>
