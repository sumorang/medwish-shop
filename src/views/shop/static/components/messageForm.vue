<template>
  <!-- 关于我们表单 - pc -->
  <div class="message-pc-form-box">
    <div class="com-form-box lable-green message-form">
      <el-form ref="myinfoRef" :model="myInfoForm" :rules="myInfoRules" label-position="top">
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item prop="firstName" :label="$t('contactUs.firstNameForm')">
              <el-input v-model="myInfoForm.firstName" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="lastName" :label="$t('contactUs.lastNameForm')">
              <el-input v-model="myInfoForm.lastName" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="jobTitle" :label="$t('contactUs.jobTitleForm')">
              <el-input v-model="myInfoForm.jobTitle" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="email" :label="$t('contactUs.emailForm')">
              <el-input v-model="myInfoForm.email" type="text" size="large" auto-complete="off" placeholder=" "></el-input> </el-form-item
          ></el-col>
          <el-col :span="12">
            <el-form-item prop="nation" :label="$t('contactUs.nationStr')">
              <el-select v-model="myInfoForm.nation" size="large" filterable clearable placeholder=" " style="width: 100%">
                <el-option v-for="item in flagIconList" :key="item.countryId" :label="item.countryEnglishName" :value="item.countryEnglishName">
                  <span class="flag-icon" :class="'flag-icon-' + item?.countryDomainName?.toLowerCase()"></span> {{ item?.countryEnglishName }}
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="organizationName" :label="$t('contactUs.companyNameForm')">
              <el-input v-model="myInfoForm.organizationName" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item prop="phonenumber" :label="$t('contactUs.phoneForm')">
              <el-input v-model="myInfoForm.phonenumber" size="large" auto-complete="off">
                <template #prepend>
                  <el-select v-model="myInfoForm.countryPhonenumber" size="large" filterable placeholder=" " style="width: 93px">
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
          </el-col>
          <el-col :span="24">
            <el-form-item prop="message" :label="$t('contactUs.messageForm')">
              <el-input v-model="myInfoForm.message" type="textarea" :rows="3" size="large" auto-complete="off" placeholder=" "></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <p style="font-size: 12px;color: #999999;line-height: 20px;text-align: left;padding: 0;">Reply within 12 hours</p>
            <div class="btn-box">
              <van-button
                class="com-van-btn round-four freedom"
                style="min-width: 200px; margin-left: calc(100% - 200px); margin-top: 10px;"
                type="primary"
                size="normal"
                @click.prevent="fnSave"
              >
                {{ $t("common.sendMessageStr") }}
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
import { getFlagIconData } from '@/api/shop/flagIcon'
import { messageFormSub } from '@/api/shop/common';
import { FlagIconInfo } from '@/api/types';
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const router = useRouter();
const emit = defineEmits(['refreshMessageForm']);

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

const myInfoForm = ref({
  firstName: "",
  lastName: "",
  jobTitle: "",
  email: "",
  nation: "",
  nationStr: "",
  countryPhonenumber: "1",
  countryPhonenumberStr: "",
  phonenumber: "",
  organizationName: "",
  message: "",
});
const myInfoRules = {
  firstName: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  lastName: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  email: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  phonenumber: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  organizationName: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  message: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
};

// 所有国家list
const flagIconList = ref<FlagIconInfo[]>([]);
  const fnGetFlagIconData = async () => {
  const { data } = await getFlagIconData();
  flagIconList.value = data || [];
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
      await messageFormSub({
        ...myInfoForm.value
      }).then(() => {
        Toast.clear();
        Toast({
          className: 'hierarchy',
          type: 'success',
          message: proxy?.$commonTitObj?.common?.formSuccessHint || '',
          onClose: () => {
            emit("refreshMessageForm"); // 清除数据
          }
        });
      }).catch(() => {
        Toast.clear();
      })
    }
  });
}
onMounted(() => {
  fnGetFlagIconData();
})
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
