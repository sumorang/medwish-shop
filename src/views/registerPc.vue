<template>
  <!-- 注册页 - pc端 -->
  <div class="clearfix register-pc" :class="dialogStore?.dialogPares?.dialogFlag ? 'register-pc-dialog-box': 'register-pc-page'">
    <div class="register-left-text" v-if="!dialogStore?.dialogPares?.dialogFlag">
      <h5>MedWish.com</h5>
      <h3>Make Medical Care Easier</h3>
      <p>Register to get started.</p>
    </div>
    <div class="register-content">
      <div class="logo-box">
        <img src="@/assets/images/pc/logoLogin.png" />
      </div>
      <div class="register-title">
        <h3>{{ $t('register.titleStr') }}</h3>
      </div>
      <div class="com-form-box register-form">
        <el-form ref="registerRef" :model="registerForm" :rules="registerRules" label-position="top">
          <el-form-item prop="firstName" :label="$t('register.firstNameForm')">
            <el-input v-model="registerForm.firstName" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
          </el-form-item>
          <el-form-item prop="lastName" :label="$t('register.lastNameForm')">
            <el-input v-model="registerForm.lastName" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
          </el-form-item>
          <el-form-item prop="companyName" label="Company Name">
            <el-input v-model="registerForm.companyName" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
          </el-form-item>
          <el-form-item prop="companyPosition" label="Job title">
            <el-input v-model="registerForm.companyPosition" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
          </el-form-item>
          <el-form-item prop="nation" :label="$t('register.nationForm')">
            <el-select v-model="registerForm.nation" size="large" filterable clearable placeholder=" " style="width: 100%">
              <el-option v-for="item in flagIconList" :key="item.countryId" :label="item.countryEnglishName" :value="item.countryEnglishName">
                <span class="flag-icon" :class="'flag-icon-' + item?.countryDomainName?.toLowerCase()"></span> {{ item?.countryEnglishName }}
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item prop="phonenumber" :label="$t('register.phoneForm')">
            <el-input v-model="registerForm.phonenumber" size="large" auto-complete="off">
              <template #prepend>
                <el-select v-model="registerForm.countryPhonenumber" size="large" filterable placeholder=" " style="width: 93px">
                  <el-option
                    v-for="item in flagIconList"
                    :key="item.countryId"
                    :label="item.countryPhoneNumber ? '+' + item.countryPhoneNumber : ''"
                    :value="item.countryPhoneNumber"
                  >
                    <span class="flag-icon" :class="'flag-icon-' + item?.countryDomainName?.toLowerCase()"></span>
                    {{ item.countryPhoneNumber ? '+' + item.countryPhoneNumber : '' }}
                  </el-option>
                </el-select>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item prop="email" :label="$t('register.emailForm')">
            <el-input v-model="registerForm.email" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
          </el-form-item>
          <el-form-item prop="password" :label="$t('register.passwordForm')">
            <el-input v-model="registerForm.password" type="password" show-password size="large" auto-complete="off" placeholder=" "></el-input>
          </el-form-item>
          <el-form-item prop="confirmPassword" :label="$t('register.passwordTwoForm')">
            <el-input
              v-model="registerForm.confirmPassword"
              type="password"
              show-password
              size="large"
              auto-complete="off"
              placeholder=" "
            ></el-input>
          </el-form-item>
          <el-form-item prop="identityType" :label="$t('register.identityTypeForm')">
            <el-select v-model="registerForm.identityType" size="large" filterable clearable placeholder=" " style="width: 100%">
              <el-option v-for="item in shop_identity_type" :key="item.value" :label="item.label" :value="item.value"></el-option>
            </el-select>
          </el-form-item>
          <!-- 推荐人 -->
          <el-form-item prop="recommender" :label="$t('register.referrerForm')">
            <el-input
              v-model="registerForm.recommender"
              type="text"
              size="large"
              auto-complete="off"
              placeholder="who invite you register?"
            ></el-input>
          </el-form-item>
          <div class="btn-box">
            <van-button
              class="com-van-btn round-four"
              style="width: 100%; margin-top: 10px;"
              type="primary"
              size="normal"
              @click.prevent="handleRegister"
            >
              {{ $t("common.registerStr") }}
            </van-button>
          </div>
        </el-form>
        <el-form ref="ruleRef" label-position="top">
          <el-form-item :rules="registerRules.ruleFlag">
            <el-checkbox-group v-model="ruleFlag">
              <el-checkbox label="1" value="1" class="checkbox-green-box">
                {{ $t('register.rulesLeftForm') }}
                <!-- router.push('/terms-and-conditions') -->
                <span class="green" @click="dialogComStore.fnDialogComTermsConditions">{{ $t('register.rulesOneForm') }}</span>
                {{ $t('register.rulesAndForm') }}
                <!-- router.push('/privacy-policy') -->
                <span class="green" @click="dialogComStore.fnDialogComPrivacyPolicy">{{ $t('register.rulesTwoForm') }}</span>
              </el-checkbox>
            </el-checkbox-group>
          </el-form-item>
        </el-form>
      </div>
      <div class="cursor transition-3 register-box" @click="fnLogin">Already a member? Log in</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast } from 'vant';
import { useI18n } from 'vue-i18n';
import { getFlagIconData } from '@/api/shop/flagIcon'
import { getCodeImg, register, getTenantList } from '@/api/login';
import { RegisterForm, TenantVO, FlagIconInfo } from '@/api/types';
import useUserStore from '@/store/modules/user';
import useAppStore from '@/store/modules/app';
import useDialogStore from '@/store/modules/dialog';
import useDialogComStore from '@/store/modules/dialogCom';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const dialogStore = useDialogStore();
const dialogComStore = useDialogComStore();
const route = useRoute();
const router = useRouter();
//
const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
const { shop_identity_type } = toRefs<any>(proxy?.useDict("shop_identity_type"));

const registerForm = ref<RegisterForm>({
  tenantId: "",
  firstName: "",
  lastName: "",
  companyName: "",
  companyPosition: "",
  nation: "",
  nationStr: "",
  countryPhonenumber: "1",
  countryPhonenumberStr: "",
  phonenumber: "",
  email: "",
  password: "",
  confirmPassword: "",
  identityType: "",
  identityTypeStr: "",
  recommender: "",
  code: "",
  uuid: "",
  // userType: "sys_user"
  userType: "shop_user"
});

const equalToPassword = (rule: any, value: string, callback: any) => {
  if (registerForm.value.password !== value) {
    callback(new Error(proxy?.$commonTitObj?.common?.passwordHint || ''));
  } else {
    callback();
  }
};
const registerRules = {
  firstName: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  lastName: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  companyName: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  // companyPosition: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  phonenumber: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  email: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  password: [
    { required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' },
    { pattern: /^.{5,20}$/, message: 'The value contains 5 to 20 characters' }
  ],
  confirmPassword: [
    { required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '', },
    { required: true, validator: equalToPassword, trigger: "blur" }
  ],
  identityType: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.selectHint || '' }],
  ruleFlag: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.selectHint || '' }],
};

// 租户开关 - 暂没用
const tenantEnabled = ref(false);

const codeUrl = ref("");
const captchaEnabled = ref(false);
// 租户列表
const tenantList = ref<TenantVO[]>([]);

// 所有国家list
const flagIconList = ref<FlagIconInfo[]>([]);
  const fnGetFlagIconData = async () => {
  const { data } = await getFlagIconData();
  flagIconList.value = data || [];
}
// 注册
const registerRef = ref<ElFormInstance>();
const ruleRef = ref();
const ruleFlag = ref([]);
const handleRegister = () => {
  registerRef.value?.validate(async (valid: boolean) => {
    if(valid) {
      if (ruleFlag.value && ruleFlag.value.length > 0) {
        Toast.loading({
          className: 'hierarchy',
          duration: 0,
          forbidClick: true,
          // message: "loading...",
        });
        await register({
          ...registerForm.value,
          userName: registerForm.value.email,
          inviteForRewardsCode: route?.query?.inviteForRewardsCode || '',
          recommenderCode: route?.query?.recommenderCode || ''
        }).then(async() => {
          // 注意注意：注册直接登录功能
          // if(registerForm.value?.email && registerForm.value?.password) {
          //   await handleLogin({
          //     tenantId: '000000',
          //     username: registerForm.value?.email,
          //     password: registerForm.value?.password,
          //     rememberMe: false,
          //     code: '',
          //     uuid: ''
          //   });
          // } else {
            // 之前的事件
            Toast({
              className: 'hierarchy com-toast-text-left',
              type: 'success',
              message: t('register.registeSuccessrHint'),
              onClose: () => {
                if(dialogStore?.dialogPares?.dialogFlag) {
                  dialogStore?.closeDialog();
                }else {
                  router.push("/login");
                }
              }
            });
          // }
        }).catch(() => {
          Toast.clear();
          if (captchaEnabled) getCode();
        })
      } else {
        Toast({
          className: 'hierarchy',
          message: t('register.rulesHint')
        });
        ruleRef.value?.validate();
      }
    }
  });
}

const handleLogin = async (obj: any = {}) => {
  if(!(obj?.username && obj?.password)) return;
  Toast.loading({
    className: 'hierarchy',
    duration: 0,
    forbidClick: true,
    // message: "loading...",
  });
  // 调用action的登录方法
  await userStore.login({ ...obj }).then(res => {
    Toast({
      className: 'hierarchy',
      type: 'success',
      message: t('login.loginSuccessHint'),
      onClose: async () => {
        const firstUrl = appStore.firstUrl || '/index';
        appStore.changeFirstUrl('/index'); // 清除登录url标识
        if(dialogStore?.dialogPares?.dialogFlag) {
          userStore.getInfo(); // 记录个人信息
          userStore.fnCartCount(); // 记录购物车数量
          userStore.fnCollectCount(); // 记录收藏数量
          userStore.fnOrderAllCount(); // 记录订单数量
          userStore.fnAfterSaleCount(); // 记录售后数量
          dialogStore?.closeDialog();
        }else {
          router.push({ path: firstUrl || '/index' });
        }
        await userStore?.loginAfter();
      }
    });
  }).catch((err) => {
    Toast.clear();
    // 如果没有账号引导注册
    if(err?.message.indexOf('Sorry, your account') !== -1) {
      dialogStore.fnDialogRegister({ dialogParentFlag: 'login' })
    }
    // 重新获取验证码
    if (captchaEnabled.value) getCode();
  })
}

const getCode = async () => {
  const res = await getCodeImg();
  const { data } = res;
  captchaEnabled.value = data.captchaEnabled === undefined ? true : data.captchaEnabled;
  if (captchaEnabled.value) {
    codeUrl.value = 'data:image/gif;base64,' + data.img;
    registerForm.value.uuid = data.uuid;
  }
};

const initTenantList = async () => {
  const { data } = await getTenantList();
  tenantEnabled.value = data.tenantEnabled === undefined ? true : data.tenantEnabled;
  if (tenantEnabled.value) {
    tenantList.value = data.voList;
    if (tenantList.value != null && tenantList.value.length !== 0) {
      registerForm.value.tenantId = tenantList.value[0].tenantId;
    }
  }
}

// 登录
const fnLogin = () => {
  const urlArr = ['/profiles-add', '/register'];
  if(urlArr.indexOf(route.path) === -1) {
    if(dialogStore?.dialogPares?.dialogFlag) {
      dialogStore.fnDialogLogin({ dialogParentFlag: 'register' });
    } else {
      dialogStore.fnDialogLogin();
    }
  } else {
    router.push('/index');
  }
}

onMounted(() => {
  // getCode();
  // initTenantList();
  fnGetFlagIconData();
})
</script>

<style lang="scss" scoped>
.green {
  color: var(--theme-green);
}
:deep.register-pc {
  width: 100%;
  min-height: 100%;
  .register-content {
    background-color: #fff;
    width: 400px;
    margin: 0 auto;
    padding: 25px 25px 5px 25px;
  }
  .el-checkbox {
    white-space: normal;
  }
  &.register-pc-dialog-box {
    .register-content {
      padding-top: 0;
      padding-bottom: 20px;
    }
  }
}
:deep.checkbox-green-box {
  .el-checkbox__input.is-checked+.el-checkbox__label {
    color: var(--el-checkbox-text-color);;
  }
  .el-checkbox__input.is-checked .el-checkbox__inner {
    background-color: var(--theme-green);
    border-color: var(--theme-green);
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
.register-box {
  margin-top: 24px;
  font-weight: 500;
  font-size: 12px;
  color: #000000;
  line-height: 20px;
  text-align: center;
  &:hover {
    color: var(--theme-green);
    transform: scale(1.1);
    -webkit-transform: scale(1.1);
    -moz-transform: scale(1.1);
    -ms-transform: scale(1.1);
    -o-transform: scale(1.1);
  }
}
:deep.register-pc.register-pc-page {
  min-height: 100vh;
  background: #b9cce0 url(@/assets/images/pc/bg.jpg) center no-repeat;
  background-size: cover;
  display: flex;
  align-items: center;
  box-sizing: border-box;
  padding: 10px 12.5%;
  .register-left-text {
    width: calc(100% - 500px);
    padding-bottom: 30px;
    h5 {
      font-weight: 600;
      font-size: 36px;
      line-height: 2;
      color: #4c4b4b;
    }
    h3 {
      font-weight: bold;
      font-size: 60px;
      line-height: 1.3;
      color: #21801e;
      padding: 10px 0;
    }
    p {
      font-size: 26px;
      line-height: 1.6;
      color: #525254;
    }
  }
  .register-content {
    width: 500px;
    border-radius: 8px;
    padding: 25px 70px;
  }
}
@media (max-width: 1200px) {
  .register-pc.register-pc-page {
    .register-left-text {
      display: none;
    }
  }
}
</style>
