<template>
  <!-- 登录页 - h5 -->
  <div class="login">
    <div class="logo-box"></div>
    <div class="logo-box-bot">—— Make medical care easier</div>
    <div class="form-box">
      <div class="form-tit-cont">
        <h3>{{ $t('login.titleStr') }}</h3>
        <h6 v-html="$t('login.introduceStr')"></h6>
      </div>
      <div class="com-vanform-box form-cont">
        <van-form ref="loginRef">
          <van-field
            v-model.trim="loginForm.username"
            type="text"
            name="Your e-mail"
            :label="$t('login.usernameForm')"
            :placeholder="$t('login.usernameStr')"
            required
            :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
          />
          <van-field
            v-model.trim="loginForm.password"
            type="password"
            name="password"
            :label="$t('login.passwordForm')"
            :placeholder="$t('login.passwordStr')"
            required
            :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
          />
          <van-field name="checkbox" label=" " class="remember-box">
            <template #input>
              <van-checkbox v-model="loginForm.rememberMe" shape="square">{{ $t('login.rememberForm') }}</van-checkbox>
              <div class="cursor forgot-box" @click="router.push('/forgot')">{{ $t('login.forgotStr') }}</div>
            </template>
          </van-field>
        </van-form>
        <div class="btn-box com-vanform-btn-box">
          <van-button class="com-van-btn round-four" style="width: 100%;" type="primary" size="normal" @click.prevent="handleLogin">
            {{ $t('common.loginStr') }}
          </van-button>
        </div>
      </div>
      <van-divider :style="{ color: '#999999', borderColor: '#DDDDDD', padding: '0 0.51rem' }">
        {{ $t('login.dividerStr') }}
      </van-divider>
      <!-- 注意老功能：第三方登录没写完 -->
      <div class="other-login-cont">
        <div style="width: 100%;margin-right: 0;" class="cursor flex-center other-login-item" @click="doSocialLogin('google')">
          <img src="@/assets/images/wrap/Login_icon_google@2x.png" alt="" />
        </div>
        <div style="width: 100%;margin-right: 0;margin-top: 10px;" class="cursor flex-center other-login-item" @click="doSocialLogin('facebook')">
          <img src="@/assets/images/wrap/Login_icon_facebook@2x.png" alt="" />
        </div>
        <!-- <div class="cursor flex-center other-login-item">
          <img src="@/assets/images/wrap/Login_icon_apple@2x.png" alt="" />
        </div> -->
      </div>
      <div style="text-align: center">
        <router-link style="float: none;" class="cursor link-type forgot-box" :to="'/profiles-add'">
          {{ $t('login.registerStr') }}
        </router-link>
      </div>
    </div>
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
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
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
  loginRef.value?.validate().then(async () => {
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
          router.push({ path: firstUrl || '/index', query: firstUrlObj || {} });
          await userStore?.loginAfter();
        }
      });
    }).catch((err) => {
      Toast.clear();
      // 如果没有账号引导注册
      if(err?.message.indexOf('Sorry, your account') !== -1) {
        router.push('/profiles-add');
      }
      // 重新获取验证码
      if (captchaEnabled.value) getCode();
    })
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



onMounted(() => {
  // getCode();
  // initTenantList();
  getLoginData();
});
</script>

<style lang="scss" scoped>
.forgot-box {
  float: right;
  font-size: 14px;
  color: var(--theme-green);
  line-height: 32px;
}

.login {
  height: 100%;
  box-sizing: border-box;
  padding-top: 0.98rem;
  background: #008016 url(@/assets/images/wrap/Slice7@2x.png) top 0.3rem center no-repeat;
  background-size: 4.88rem auto;

  .logo-box {
    width: 100%;
    height: 0.49rem;
    background: url(@/assets/logo/icon_logo@2x.png) center no-repeat;
    background-size: auto 100%;
  }

  .logo-box-bot {
    color: #fff;
    font-style: italic;
    display: block;
    margin-top: 0.16rem;
    font-size: 0.24rem;
    width: 100%;
    text-align: right;
    padding: 0 0.48rem;
  }

  .form-box {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    // height: calc(100% - 2.64rem);
    height: calc(100% - 2.3rem);
    background: #FFFFFF;
    border-radius: 0.35rem 0.35rem 0 0;

    &::before {
      content: "";
      position: absolute;
      top: -0.19rem;
      left: 0.12rem;
      width: calc(100% - 0.24rem);
      height: 100%;
      border-radius: 0.35rem 0.35rem 0 0;
      background-color: rgba(255, 255, 255, 0.5);
    }

    &>div {
      position: relative;
      z-index: 9;
    }

    .form-tit-cont {
      box-sizing: border-box;
      padding-top: 0.6rem;
      padding-bottom: 0.25rem;
      text-align: center;

      h3 {
        font-weight: bold;
        font-size: 0.42rem;
        color: #0B1527;
        line-height: 1.3;
        margin-bottom: 0.28rem;
      }

      h6 {
        font-size: 0.26rem;
        color: #0B1527;
        line-height: 1.35;
      }
    }
  }
}

.other-login-cont {
  overflow: hidden;
  box-sizing: border-box;
  padding: 0 0.42rem 0.1rem;

  .other-login-item {
    float: left;
    width: 1.92rem;
    height: 0.87rem;
    border-radius: 0.14rem;
    border: 1px solid #DDDDDD;
    box-sizing: border-box;
    margin-right: 0.45rem;

    &:nth-child(3n) {
      margin-right: 0;
    }

    img {
      height: 0.42rem;
    }
  }
}

// 移动端样式
:deep.login {
  .remember-box {
    .van-cell__value.van-field__value {
      background: transparent;
      padding-left: 0;

      .van-field__control {
        justify-content: space-between;
      }
    }
  }
}

// 之前的样式 - 别动
.login-form {
  width: 100%;
  box-sizing: border-box;
  padding: 0 0.42rem;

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

.login-code-img {
  height: 40px;
  padding-left: 12px;
}
</style>
