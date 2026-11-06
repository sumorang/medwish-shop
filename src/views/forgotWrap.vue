<template>
  <!-- 忘记密码 - h5 -->
  <div class="forgot">
    <NavBarView :title="$t('forgot.titleStr')"></NavBarView>
    <div class="com-vanform-box forgot-cont">
      <van-form ref="forgotRef">
        <div class="forgot-send-box">
          <van-field
            v-model="forgotForm.email"
            type="text"
            name="Email"
            :label="$t('forgot.emailForm')"
            placeholder=" "
            :readonly="userStore?.userInfo?.userName"
            :disabled="codeLoading"
            required
            :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
          />
          <div class="cursor send-box" :class="{ 'disabled': codeLoading }" @click="fnGetCode">
            {{ (codeLoadingTime && codeLoadingTime >= 0) ? (codeLoadingTime + 's') : $t('forgot.codeStr') }}
          </div>
        </div>
        <van-field
          v-model="forgotForm.password"
          type="password"
          name="New Password"
          :label="$t('forgot.passwordForm')"
          placeholder=" "
          required
          :rules="[
            { required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' },
            { pattern: /^.{5,20}$/, message: $t('common.passwordLengthHint') }
          ]"
        />
        <van-field
          v-model="forgotForm.confirmPassword"
          type="password"
          name="Confirm New Password"
          :label="$t('forgot.passwordTwoForm')"
          placeholder=" "
          required
          :rules="[
            { required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' },
            { validator: (value) => { return forgotForm.password === value }, message: $t('common.passwordHint') }
          ]"
        />
        <van-field
          v-model="forgotForm.code"
          type="text"
          name="Code"
          :label="$t('forgot.codeForm')"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
        />
      </van-form>
      <div class="btn-box com-vanform-btn-box">
        <van-button class="com-van-btn round-four" style="width: 100%;" type="primary" size="normal" @click.prevent="handleForgot">
          {{ $t('common.changePasswordStr') }}
        </van-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast } from 'vant';
import { useI18n } from 'vue-i18n';
import NavBarView from "@/views/common/wrap/navBar.vue";
import { getForgotPasswordCode, forgotPassword } from '@/api/shop/common';
import useUserStore from '@/store/modules/user';
const { t } = useI18n();
const userStore = useUserStore();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

const forgotForm = ref({
  email: "",
  password: "",
  confirmPassword: "",
  code: ""
})
if(userStore?.userInfo?.userName) forgotForm.value.email = userStore?.userInfo?.userName;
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
  forgotRef.value?.validate().then(async () => {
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
          router.push("/login");
        }
      });
    }).catch(() => {
      Toast.clear();
    })
  });
}
</script>

<style lang="scss" scoped>
.forgot-cont {
  box-sizing: border-box;
  padding: 10px 0 38px;
}
.com-vanform-btn-box {
  padding-top: 68px;
  padding-bottom: 68px;
}
</style>
