<template>
  <!-- 账户信息 - pc -->
  <div class="message-pc-form-box">
    <div class="com-form-box lable-green message-form">
      <el-form ref="myinfoRef" :model="myInfoForm" :rules="myInfoRules" label-position="top">
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item prop="bankName" label="Bank Name">
              <el-input v-model="myInfoForm.bankName" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="swiftBic" label="SWIFT/BIC Code">
              <el-input v-model="myInfoForm.swiftBic" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="accountUserName" label="Account Holder's Name">
              <el-input v-model="myInfoForm.accountUserName" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="bankAccount" label="Account Number">
              <el-input v-model="myInfoForm.bankAccount" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <div class="btn-box">
              <van-button
                class="com-van-btn round-four freedom"
                style="min-width: 200px; margin-left: calc(100% - 200px); margin-top: 10px;"
                type="primary"
                size="normal"
                @click.prevent="fnSave"
              >
                SAVE
              </van-button>
            </div>
          </el-col>
        </el-row>
      </el-form>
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
const myInfoRules = {
  bankName: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  accountUserName: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  bankAccount: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
};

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
  myinfoRef.value?.validate(async (valid: boolean, fields: any) => {
    if (valid) {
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
    }
  });
}

onMounted(() => {
  if(props?.mainId) fnDetail(props?.mainId);
});
</script>

<style lang="scss" scoped>
.message-pc-form-box {
  box-sizing: border-box;
  padding: 30px 40px 12px;
}
:deep.message-form {
  .el-input__prefix {
    height: 40px;
  }
}
@media (max-width: 850px) {
  .message-pc-form-box {
    padding-left: 10px;
    padding-right: 10px;
  }
}
</style>
