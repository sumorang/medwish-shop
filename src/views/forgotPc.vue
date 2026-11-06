<template>
  <!-- 忘记密码 - pc端 -->
  <div class="forgot-pc" :class="{ 'forgot-pc-dialog-box': dialogStore?.dialogPares?.dialogFlag }">
    <div class="logo-box">
      <img src="@/assets/images/pc/logoLogin.png" />
    </div>
    <div class="register-title">
      <h3>{{ $t('forgot.titleStr') }}</h3>
    </div>
    <div class="com-form-box forgot-form">
      <el-form ref="forgotRef" :model="forgotForm" :rules="forgotRules" label-position="top">
        <el-form-item prop="email" :label="$t('forgot.emailForm')">
          <el-input v-model="forgotForm.email" :readonly="userStore?.userInfo?.userName" :disabled="codeLoading" size="large" auto-complete="off">
            <template #append>
              <el-button @click="fnGetCode">
                {{ (codeLoadingTime && codeLoadingTime >= 0) ? (codeLoadingTime + 's') : $t('forgot.codeStr') }}
              </el-button>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item prop="password" :label="$t('forgot.passwordForm')">
          <el-input v-model="forgotForm.password" type="password" show-password size="large" auto-complete="off" placeholder=" "></el-input>
        </el-form-item>
        <el-form-item prop="confirmPassword" :label="$t('forgot.passwordTwoForm')">
          <el-input v-model="forgotForm.confirmPassword" type="password" show-password size="large" auto-complete="off" placeholder=" "></el-input>
        </el-form-item>
        <el-form-item prop="code" :label="$t('forgot.codeForm')">
          <el-input v-model="forgotForm.code" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
        </el-form-item>
        <div class="btn-box">
          <van-button class="com-van-btn round-four" style="width:100%; margin-top: 10px;" type="primary" size="normal" @click.prevent="handleForgot">
            {{ $t('common.changePasswordStr') }}
          </van-button>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast } from 'vant';
import { useI18n } from 'vue-i18n';
import { getForgotPasswordCode, forgotPassword } from '@/api/shop/common';
import useUserStore from '@/store/modules/user';
import useDialogStore from '@/store/modules/dialog';
const { t } = useI18n();
const userStore = useUserStore();
const dialogStore = useDialogStore();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
//
const forgotForm = ref({
  email: "",
  password: "",
  confirmPassword: "",
  code: ""
})
if(userStore?.userInfo?.userName) forgotForm.value.email = userStore?.userInfo?.userName;

const equalToPassword = (rule: any, value: string, callback: any) => {
  if (forgotForm.value.password !== value) {
    callback(new Error(proxy?.$commonTitObj?.common?.passwordHint || ''));
  } else {
    callback();
  }
};
const forgotRules = {
  email: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  password: [
    { required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' },
    { pattern: /^.{5,20}$/, message: 'The value contains 5 to 20 characters' }
  ],
  confirmPassword: [
    { required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' },
    { required: true, validator: equalToPassword, trigger: "blur" }
  ],
  code: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
};
// 发送验证码
const codeLoading = ref(false);
const codeLoadingTime = ref(-1 as number);
const fnGetCode = async () => {
  if (!forgotForm.value.email) {
    Toast({
      className: 'hierarchy',
      type: 'fail',
      message: t('forgot.emailHint')
    });
    return;
  }
  // codeLoading.value = true;
  startCountdown();
  await getForgotPasswordCode({ email: forgotForm.value.email }).then(() => {
    // codeLoading.value = false;
    // Toast({
    //   className: 'hierarchy',
    //   type: 'success',
    //   message: t('forgot.codeSuccessHint')
    // });
  }).catch(() => {
    // codeLoading.value = false;
    Toast.clear();
  })
}
function startCountdown() {
  codeLoading.value = true;
  codeLoadingTime.value = 60;
  const intervalId = setInterval(() => {
    codeLoadingTime.value--;
    if (codeLoadingTime.value <= 0) {
      codeLoading.value = false;
      clearInterval(intervalId);
    }
  }, 1000); // 每秒更新一次
}
// 忘记密码
const forgotRef = ref<ElFormInstance>();
const handleForgot = () => {
  forgotRef.value?.validate(async (valid: boolean) => {
    if(valid) {
      Toast.loading({
        className: 'hierarchy',
        // message: 'loading...',
        forbidClick: true,
      });
      await forgotPassword(forgotForm.value).then(() => {
        Toast({
          className: 'hierarchy',
          type: 'success',
          message: t('forgot.passwordSuccessHint'),
          onClose: () => {
            if(dialogStore?.dialogPares?.dialogFlag) {
              dialogStore?.closeDialog();
            }else {
              router.push("/login");
            }
          }
        });
      }).catch(() => {
        Toast.clear();
      })
    }
  });
}
</script>

<style lang="scss" scoped>
:deep.forgot-pc {
  width: 400px;
  margin: 0 auto;
  padding: 25px 25px 5px 25px;
  &.forgot-pc-dialog-box {
    padding-top: 0;
    padding-bottom: 20px;
  }
}
.logo-box {
  width: 214px;
  margin: 0 auto;
  height: auto;
  margin-bottom: 20px;
  img {
    width: 100%;
  }
}
.register-title {
  font-weight: bold;
  font-size: 24px;
  color: #000000;
  line-height: 28px;
  text-align: center;
  margin-bottom: 20px;
}
:deep.forgot-form {
  .el-input-group__append {
    background-color: var(--theme-green);
    color: #fff;
  }
  .is-disabled {
    .el-input-group__append {
      background-color: var(--el-fill-color-light);
      color: var(--el-color-info);
    }
  }
}
</style>
