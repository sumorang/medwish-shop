<template>
  <!-- 登录页 - pc端 -->
  <div class="login" :class="{ 'login-dialog-box': dialogStore?.dialogPares?.dialogFlag }">
    <el-form ref="loginRef" :model="loginForm" :rules="loginRules" class="login-form" label-position="top">
      <div class="logo-box">
        <img src="@/assets/logo/icon_logo@2x.png" />
      </div>
      <div class="logo-box-bot">—— Make medical care easier</div>
      <div class="logo-box-content">
        <div class="form-tit-cont">
          <!-- <h3>{{ $t('login.titleStr') }}</h3> -->
          <h6 v-html="$t('login.introduceStr')"></h6>
        </div>
        <el-form-item prop="username" :label="$t('login.usernameForm')">
          <el-input v-model="loginForm.username" type="text" size="large" auto-complete="off" :placeholder="$t('login.usernameForm')"></el-input>
        </el-form-item>
        <el-form-item prop="password" :label="$t('login.passwordForm')">
          <el-input
            v-model="loginForm.password"
            type="password"
            show-password
            size="large"
            auto-complete="off"
            :placeholder="$t('login.passwordForm')"
            @keyup.enter="handleLogin"
          ></el-input>
        </el-form-item>
        <el-checkbox class="remember-box" v-model="loginForm.rememberMe" style="margin:0px 0px 20px 0px;">{{ $t('login.rememberForm') }}</el-checkbox>
        <div class="cursor transition-3 forgot-box" @click="dialogStore.fnDialogForgot({ dialogParentFlag: 'login' })">
          {{ $t('login.forgotStr') }}
        </div>
        <div class="btn-box">
          <van-button class="com-van-btn round-four" style="width: 100%;" type="primary" size="normal" @click.prevent="handleLogin">
            {{ $t('common.loginStr') }}
          </van-button>
        </div>
        <van-divider :style="{ color: '#999999', borderColor: '#DDDDDD', padding: '0' }">
          {{ $t('login.dividerStr') }}
        </van-divider>
        <!-- 注意老功能：第三方登录没写完 -->
        <div class="other-login-cont">
          <div class="cursor flex-center other-login-item" style="width: 100%;" @click="doSocialLogin('google')">
            <img src="@/assets/images/wrap/Login_icon_google@2x.png" alt="" />
          </div>
          <div class="cursor flex-center other-login-item" style="width: 100%;margin-top: 10px;" @click="doSocialLogin('facebook')">
            <img src="@/assets/images/wrap/Login_icon_facebook@2x.png" alt="" />
          </div>
          <!-- <div class="cursor flex-center other-login-item">
            <img src="@/assets/images/wrap/Login_icon_apple@2x.png" alt="" />
          </div> -->
        </div>
        <div class="cursor transition-3 register-box" @click="dialogStore.fnDialogRegister({ dialogParentFlag: 'login' })">
          Not on MedWish.com yet? Register
        </div>
      </div>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { fnLocalCacheSet, fnLocalCacheGet, fnLocalCacheRemove } from '@/store/index';
import { Toast } from 'vant';
import { useI18n } from 'vue-i18n';
import { getCodeImg, getTenantList } from '@/api/login';
import { authBinding } from '@/api/system/social/auth';
import { useUserStore } from '@/store/modules/user';
import { LoginData, TenantVO } from '@/api/types';
import { HttpStatus } from "@/enums/RespEnum";
import useAppStore from '@/store/modules/app';
import useDialogStore from '@/store/modules/dialog';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const dialogStore = useDialogStore();
const route = useRoute();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

const loginForm = ref<LoginData>({
  tenantId: '000000',
  username: '',
  password: '',
  rememberMe: false,
  code: '',
  uuid: ''
} as LoginData);
const loginRules: ElFormRules = {
  username: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  password: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }]
};

const codeUrl = ref('');
// 验证码开关
const captchaEnabled = ref(false);
// 租户开关
const tenantEnabled = ref(false);
// 注册开关
const redirect = ref(undefined);
const loginRef = ref<ElFormInstance>();
// 租户列表
const tenantList = ref<TenantVO[]>([]);

watch(() => router.currentRoute.value, (newRoute: any) => {
  redirect.value = newRoute.query && newRoute.query.redirect;
}, { immediate: true });

const handleLogin = () => {
  loginRef.value?.validate(async (valid: boolean, fields: any) => {
    if (valid) {
      Toast.loading({
        className: 'hierarchy',
        duration: 0,
        forbidClick: true,
        // message: "loading...",
      });
      // 勾选了需要记住密码设置在 local 中设置记住用户名和密码
      if (loginForm.value.rememberMe) {
        fnLocalCacheSet("tenantId", String(loginForm.value.tenantId));
        fnLocalCacheSet('username', String(loginForm.value.username));
        fnLocalCacheSet('password', String(loginForm.value.password));
        fnLocalCacheSet('rememberMe', String(loginForm.value.rememberMe));
      } else {
        // 否则移除
        fnLocalCacheRemove("tenantId");
        fnLocalCacheRemove('username');
        fnLocalCacheRemove('password');
        fnLocalCacheRemove('rememberMe');
      }
      // 调用action的登录方法
      await userStore.login(loginForm.value).then(res => {
        Toast({
          className: 'hierarchy',
          type: 'success',
          message: t('login.loginSuccessHint'),
          onClose: async () => {
            const firstUrl = appStore.firstUrl || '/index';
            const firstUrlObj = appStore.firstUrlObj || {};
            appStore.changeFirstUrl('/index'); // 清除登录url标识
            if(dialogStore?.dialogPares?.dialogFlag) {
              userStore.getInfo(); // 记录个人信息
              userStore.fnCartCount(); // 记录购物车数量
              userStore.fnCollectCount(); // 记录收藏数量
              userStore.fnOrderAllCount(); // 记录订单数量
              userStore.fnAfterSaleCount(); // 记录售后数量
              dialogStore?.closeDialog();
              // 如果是分享购物车链接则要跳转
              if(firstUrl == '/cartshare') router.push({ path: firstUrl, query: firstUrlObj || {} });
            }else {
              router.push({ path: firstUrl || '/index', query: firstUrlObj || {} });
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
  });
};

/**
 * 获取验证码
 */
const getCode = async () => {
  const res = await getCodeImg();
  const { data } = res;
  captchaEnabled.value = data.captchaEnabled === undefined ? true : data.captchaEnabled;
  if (captchaEnabled.value) {
    codeUrl.value = 'data:image/gif;base64,' + data.img;
    loginForm.value.uuid = data.uuid;
  }
};

const getLoginData = () => {
  const tenantId = fnLocalCacheGet("tenantId");
  const username = fnLocalCacheGet('username');
  const password = fnLocalCacheGet('password');
  const rememberMe = fnLocalCacheGet('rememberMe');
  loginForm.value = {
    tenantId: tenantId === null ? String(loginForm.value.tenantId) : tenantId,
    username: username === null ? String(loginForm.value.username) : username,
    password: password === null ? String(loginForm.value.password) : String(password),
    rememberMe: rememberMe === null ? false : Boolean(rememberMe)
  } as LoginData;
}


/**
 * 获取租户列表
 */
const initTenantList = async () => {
  const { data } = await getTenantList();
  tenantEnabled.value = data.tenantEnabled === undefined ? true : data.tenantEnabled;
  if (tenantEnabled.value) {
    tenantList.value = data.voList;
    if (tenantList.value != null && tenantList.value.length !== 0) {
      loginForm.value.tenantId = tenantList.value[0].tenantId;
    }
  }
}

//检测租户选择框的变化
watch(() => loginForm.value.tenantId, () => {
  fnLocalCacheSet("tenantId", String(loginForm.value.tenantId));
});

/**
 * 第三方登录
 * @param type
 */
const doSocialLogin = (type: string) => {
  authBinding(type).then((res: any) => {
    if (res.code === HttpStatus.SUCCESS) {
      // 获取授权地址跳转
      window.location.href = res.data;
    } else {
      ElMessage.error(res.msg);
    }
  });
};
//
onMounted(() => {
  // getCode();
  // initTenantList();
  getLoginData();
});
</script>

<style lang="scss" scoped>
.logo-box {
  width: 214px;
  margin: 0 auto;
  height: auto;
  margin-bottom: 12px;
  img {
    width: 100%;
  }
}
.logo-box-bot {
  color: #fff;
  font-style: italic;
  display: block;
  margin-top: 0px;
  font-size: 16px;
  width: 100%;
  text-align: right;
  padding: 0 24px 26px;
}
.form-tit-cont {
  padding-bottom: 22px;
  h3 {
    font-weight: bold;
    font-size: 24px;
    color: #0B1527;
    line-height: 1.1;
    text-align: center;
    margin-bottom: 10px;
  }
  h6 {
    font-size: 15px;
    color: #0B1527;
    line-height: 20px;
    text-align: center;
  }
}
:deep.remember-box {
  .el-checkbox__input.is-checked+.el-checkbox__label {
    color: var(--theme-green);
  }
  .el-checkbox__input.is-checked .el-checkbox__inner {
    background-color: var(--theme-green);
    border-color: var(--theme-green);
  }
}
.forgot-box {
  float: right;
  font-size: 14px;
  color: var(--theme-green);
  line-height: 32px;
  &:hover {
    transform: scale(1.1);
    -webkit-transform: scale(1.1);
    -moz-transform: scale(1.1);
    -ms-transform: scale(1.1);
    -o-transform: scale(1.1);
  }
}
.other-login-cont {
  overflow: hidden;
  box-sizing: border-box;
  padding-bottom: 20px;

  .other-login-item {
    float: left;
    width: calc((100% - 36px) / 3);
    height: 50px;
    border-radius: 8px;
    border: 1px solid #DDDDDD;
    box-sizing: border-box;
    margin-right: 18px;
    display: flex;
    justify-content: center;
    align-items: center;

    &:nth-child(3n) {
      margin-right: 0;
    }

    img {
      height: 24px;
    }
  }
}
.register-box {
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
//
.login {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  background-image: url("@/assets/images/pc/bg.jpg");
  background-size: cover;
}

.title {
  margin: 0px auto 30px auto;
  text-align: center;
  color: #707070;
}

.login-form {
  border-radius: 6px;
  background: #ffffff;
  width: 400px;
  padding: 25px 25px 5px 25px;

  .el-input {
    height: 40px;

    input {
      height: 40px;
    }
  }

  .input-icon {
    height: 39px;
    width: 14px;
    margin-left: 0px;
  }
}

.login-tip {
  font-size: 13px;
  text-align: center;
  color: #bfbfbf;
}

.login-code {
  width: 33%;
  height: 40px;
  float: right;

  img {
    cursor: pointer;
    vertical-align: middle;
  }
}

.el-login-footer {
  height: 40px;
  line-height: 40px;
  position: fixed;
  bottom: 0;
  width: 100%;
  text-align: center;
  color: #fff;
  font-family: Arial, serif;
  font-size: 12px;
  letter-spacing: 1px;
}

.login-code-img {
  height: 40px;
  padding-left: 12px;
}
//
.login.login-dialog-box {
  background: var(--theme-green);
  padding: 0;
  .login-form {
    background: var(--theme-green) url(@/assets/images/wrap/Slice7@2x.png) top 5px center no-repeat;
    background-size: 70% auto;
    width: 100%;
    padding: 0;
    padding-top: 50px;
  }
  .logo-box-content {
    background-color: #fff;
    padding: 40px;
  }
}
</style>
