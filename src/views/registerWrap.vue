<template>
  <!-- 注册页 - h5 -->
  <div class="register">
    <div class="register-title">
      <h3>{{ $t('register.titleStr') }}</h3>
      <h6>{{ $t('register.introduceStr') }}</h6>
      <h6>
        {{ $t('register.loginIntroduceStr') }}
        <router-link class="cursor link-type forgot-box" style="color: #fff;text-decoration: underline;" :to="'/login'">
          {{ $t('register.goLoginStr') }}
        </router-link>
      </h6>
    </div>
    <div class="com-vanform-box form-box">
      <div class="form-cont">
        <van-form ref="registerRef">
          <van-field
            v-model="registerForm.firstName"
            type="text"
            name="First Name"
            :label="$t('register.firstNameForm')"
            placeholder=" "
            required
            :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
          />
          <van-field
            v-model="registerForm.lastName"
            type="text"
            name="Last Name"
            :label="$t('register.lastNameForm')"
            placeholder=" "
            required
            :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
          />
          <van-field
            v-model="registerForm.companyName"
            type="text"
            name="companyName"
            label="Company Name"
            placeholder=" "
            required
            :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
          />
          <van-field v-model="registerForm.companyPosition" type="text" name="companyPosition" label="Job title" placeholder=" " />
          <van-field
            v-model="registerForm.nationStr"
            right-icon="arrow"
            readonly
            name="Nation"
            :label="$t('register.nationForm')"
            placeholder=" "
            @click="showCompanyPicker = true"
          />
          <!-- phone组合框 -->
          <van-field
            v-model="registerForm.countryPhonenumberStr"
            right-icon="arrow"
            readonly
            name="Phone"
            :label="$t('register.phoneForm')"
            placeholder=" "
            required
            :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.selectHint || '' }]"
            class="top-wide"
            @click="showCountryPhonenumberPicker = true"
          />
          <div class="bot-wide-box">
            <div class="van-field__control left" v-show="registerForm?.countryPhonenumber">+{{ registerForm?.countryPhonenumber }}</div>
            <van-field
              style="padding-top: 0;"
              v-model.trim="registerForm.phonenumber"
              type="text"
              name=" "
              label=" "
              placeholder=" "
              class="bot-wide"
              :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
            />
          </div>
          <!-- phone组合框结束 -->
          <van-field
            v-model.trim="registerForm.email"
            type="text"
            name="email"
            :label="$t('register.emailForm')"
            placeholder=" "
            required
            :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
          />
          <van-field
            v-model.trim="registerForm.password"
            type="password"
            name="password"
            :label="$t('register.passwordForm')"
            placeholder=" "
            required
            :rules="[ { required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }, { pattern: /^.{5,20}$/, message: 'The value contains 5 to 20 characters' } ]"
          />
          <van-field
            v-model.trim="registerForm.confirmPassword"
            type="password"
            name="confirmPassword"
            :label="$t('register.passwordTwoForm')"
            placeholder=" "
            required
            :rules="[
              { required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' },
              { validator: (value) => { return registerForm.password === value }, message: proxy?.$commonTitObj?.common?.passwordHint || '' }
            ]"
          />
          <van-field
            v-model="registerForm.identityTypeStr"
            right-icon="arrow"
            readonly
            name="identityType"
            :label="$t('register.identityTypeForm')"
            placeholder=" "
            required
            :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.selectHint || '' }]"
            @click="showIdentityTypePicker = true"
          />
          <van-popup v-model:show="showIdentityTypePicker" position="bottom">
            <van-picker
              :confirm-button-text="proxy?.$commonTitObj?.common?.confirmBtnText || ''"
              :cancel-button-text="proxy?.$commonTitObj?.common?.cancelBtnText|| ''"
              :columns="shop_identity_type"
              :columns-field-names="{ text: 'label' }"
              @confirm="onIdentityTypeConfirm"
              @cancel="showIdentityTypePicker = false"
            />
          </van-popup>
          <van-field
            v-model="registerForm.recommender"
            type="text"
            name="recommender"
            :label="$t('register.referrerForm')"
            placeholder="who invite you register?"
          />
        </van-form>
        <div class="btn-box com-vanform-btn-box" style="margin-top: 10px;">
          <van-button class="com-van-btn round-four" style="width: 100%;" type="primary" size="normal" @click.prevent="handleRegister">
            {{ $t("common.registerStr") }}
          </van-button>
        </div>
        <div class="com-vanform-btn-box rule-box">
          <van-form ref="ruleRef">
            <van-checkbox-group v-model="ruleFlag">
              <van-checkbox shape="square">
                {{ $t('register.rulesLeftForm') }}
                <span class="green" @click="dialogComStore.fnDialogComTermsConditions">{{ $t('register.rulesOneForm') }}</span>
                {{ $t('register.rulesAndForm') }}
                <span class="green" @click="dialogComStore.fnDialogComPrivacyPolicy">{{ $t('register.rulesTwoForm') }}</span>
              </van-checkbox>
            </van-checkbox-group>
            <van-field
              class="noneInput"
              v-model="ruleFlagStr"
              type="text"
              :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.selectHint || '' }]"
            />
          </van-form>
        </div>
      </div>
    </div>
  </div>
  <!-- 国家下拉框 -->
  <van-popup v-model:show="showCompanyPicker" position="bottom">
    <div class="search-popup-box">
      <div class="search-box">
        <van-search v-model="nationSearchVal" @search="onNationSearch" shape="round" background="transparent" placeholder=" " />
        <div class="search-btn" @click="onNationSearch(nationSearchVal)">{{ $t('search.searchBtnStr') }}</div>
      </div>
      <van-picker
        :confirm-button-text="proxy?.$commonTitObj?.common?.confirmBtnText || ''"
        :cancel-button-text="proxy?.$commonTitObj?.common?.cancelBtnText|| ''"
        :columns="nationShowList"
        :columns-field-names="{ text: 'countryEnglishName' }"
        @confirm="onCompanyConfirm"
        @cancel="showCompanyPicker = false"
      />
    </div>
  </van-popup>
  <!-- 国家phone下拉框 -->
  <van-popup v-model:show="showCountryPhonenumberPicker" position="bottom">
    <div class="search-popup-box">
      <div class="search-box">
        <van-search v-model="nationPhoneSearchVal" @search="onNationPhoneSearch" shape="round" background="transparent" placeholder=" " />
        <div class="search-btn" @click="onNationPhoneSearch(nationPhoneSearchVal)">{{ $t('search.searchBtnStr') }}</div>
      </div>
      <van-picker
        :confirm-button-text="proxy?.$commonTitObj?.common?.confirmBtnText || ''"
        :cancel-button-text="proxy?.$commonTitObj?.common?.cancelBtnText|| ''"
        :columns="nationPhoneShowList"
        :columns-field-names="{ text: 'countryEnglishName' }"
        @confirm="onCountryPhonenumberConfirm"
        @cancel="showCountryPhonenumberPicker = false"
      />
    </div>
  </van-popup>
</template>

<script setup lang="ts">
import { Toast } from 'vant';
import { useI18n } from 'vue-i18n';
import NavBarView from "@/views/common/wrap/navBar.vue";
import { getFlagIconData } from '@/api/shop/flagIcon'
import { getCodeImg, register, getTenantList } from '@/api/login';
import { RegisterForm, TenantVO, FlagIconInfo } from '@/api/types';
import useAppStore from '@/store/modules/app';
import { useUserStore } from '@/store/modules/user';
import useDialogComStore from '@/store/modules/dialogCom';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const dialogComStore = useDialogComStore();
const route = useRoute();
const router = useRouter();
//隐私form
const ruleFlag = ref([]);
const ruleFlagStr = ref("");
watch(ruleFlag, (val) => {
  if (val && val.length > 0) {
    ruleFlagStr.value = '1';
  } else {
    ruleFlagStr.value = '';
  }
})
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
  countryPhonenumber: "",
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

// 租户开关 - 暂没用
const tenantEnabled = ref(false);

const codeUrl = ref("");
const captchaEnabled = ref(false);
// 租户列表
const tenantList = ref<TenantVO[]>([]);


// 注册
const registerRef = ref<ElFormInstance>();
const ruleRef = ref();
const handleRegister = () => {
  registerRef.value?.validate().then(async () => {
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
      }).then(async () => {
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
              router.push("/login");
            }
          });
        // }
      }).catch(() => {
        Toast.clear();
        if (captchaEnabled) getCode();
      })
    } else {
      ruleRef.value?.validate()
      Toast({
        className: 'hierarchy',
        message: t('register.rulesHint')
      });
    }
  });
}

const handleLogin = async(obj: any = {}) => {
  if(!(obj?.username && obj?.password)) return;
  Toast.loading({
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
        router.push({ path: firstUrl || '/index' });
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

// 所有国家list
const flagIconList = ref<FlagIconInfo[]>([]);
const fnGetFlagIconData = async () => {
  const { data } = await getFlagIconData();
  flagIconList.value = data || [];
  nationShowList.value = [...flagIconList.value];
  nationPhoneShowList.value = [...flagIconList.value];
}
// 国家下拉框
const showCompanyPicker = ref(false);
const onCompanyConfirm = (value, index) => {
  registerForm.value.nation = value.countryEnglishName;
  registerForm.value.nationStr = value.countryEnglishName;
  // 联动国家phone下拉框
  registerForm.value.countryPhonenumber = value.countryPhoneNumber;
  registerForm.value.countryPhonenumberStr = value.countryEnglishName;
  showCompanyPicker.value = false;
}
// 国家下拉框搜索
const nationSearchVal = ref("");
const nationShowList = ref([] as any);
const onNationSearch = (val: any) => {
  if(val) {
    // 字母全小写过滤
    let arr = flagIconList.value.filter(item => item.countryEnglishName.toLowerCase().indexOf(val.toLowerCase()) === 0)
    nationShowList.value = [...arr];
  }else {
    nationShowList.value = [...flagIconList.value]
  }
}
// 手机号下拉框
const showCountryPhonenumberPicker = ref(false);
const onCountryPhonenumberConfirm = (value, index) => {
  registerForm.value.countryPhonenumber = value.countryPhoneNumber;
  registerForm.value.countryPhonenumberStr = value.countryEnglishName;
  // 联动国家下拉框
  registerForm.value.nation = value.countryEnglishName;
  registerForm.value.nationStr = value.countryEnglishName;
  showCountryPhonenumberPicker.value = false;

}
// 国家phone下拉框搜索
const nationPhoneSearchVal = ref("");
const nationPhoneShowList = ref([] as any);
const onNationPhoneSearch = (val: any) => {
  if(val) {
    // 字母全小写过滤
    let arr = flagIconList.value.filter(item => item.countryEnglishName.toLowerCase().indexOf(val.toLowerCase()) === 0)
    nationPhoneShowList.value = [...arr];
  }else {
    nationPhoneShowList.value = [...flagIconList.value]
  }
}
//类型下拉框
const showIdentityTypePicker = ref(false);
const onIdentityTypeConfirm = (value, index) => {
  registerForm.value.identityType = value.value;
  registerForm.value.identityTypeStr = value.label;
  showIdentityTypePicker.value = false;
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

.forgot-box {
  font-size: 14px;
  color: var(--theme-green);
  line-height: 32px;
}

.register {
  height: 100%;
  box-sizing: border-box;
  padding-top: 0.77rem;
  padding-left: 0.7rem;
  background-color: var(--theme-green);

  .register-title {
    text-align: left;

    h3 {
      font-weight: bold;
      font-size: 0.42rem;
      color: #FFFFFF;
      line-height: 1.17;
    }

    h6 {
      font-size: 0.28rem;
      color: #FFFFFF;
      line-height: 1.17;
    }
  }

  .form-box {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: calc(100% - 2.64rem);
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

    .form-cont {
      padding-top: 0.43rem;
      padding-bottom: 0.4rem;
    }
  }
}

// 之前的样式 - 别动
.register-form {
  width: 100%;
  box-sizing: border-box;
  padding: 0.5rem 0.42rem 0;

  .el-input {
    height: 40px;

    input {
      height: 40px;
    }
  }

  .input-icon {
    height: 39px;
    width: 14px;
    margin-left: 0;
  }
}

.register-tip {
  font-size: 13px;
  text-align: center;
  color: #bfbfbf;
}

.register-code {
  width: 33%;
  height: 40px;
  float: right;

  img {
    cursor: pointer;
    vertical-align: middle;
  }
}

.el-register-footer {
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

.register-code-img {
  height: 40px;
  padding-left: 12px;
}
</style>
