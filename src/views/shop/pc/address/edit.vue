<template>
  <!-- 地址编辑页面 - pc -->
  <div class="adress-edit-pc" :class="{ 'navBarViewNo': dialogStore?.dialogPares?.dialogFlag }">
    <div class="clearfix com-leftnav-cont">
      <div class="leftnav-box" v-if="!dialogStore?.dialogPares?.dialogFlag">
        <LeftNavView :navActive="4"></LeftNavView>
      </div>
      <div class="right-content">
        <div class="com-form-box adress-edit-form">
          <el-form ref="adressRef" :model="adressForm" :rules="adressRules" label-position="top">
            <el-form-item prop="recipientFirstName" :label="$t('addressEdit.firstNameForm')">
              <el-input v-model="adressForm.recipientFirstName" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
            </el-form-item>
            <el-form-item prop="recipientLastName" :label="$t('addressEdit.lastNameForm')">
              <el-input v-model="adressForm.recipientLastName" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
            </el-form-item>
            <el-form-item prop="nation" :label="$t('addressEdit.nationForm')">
              <el-select v-model="adressForm.nation" size="large" filterable clearable placeholder=" " style="width: 100%">
                <el-option v-for="item in flagIconList" :key="item.countryId" :label="item.countryEnglishName" :value="item.countryEnglishName">
                  <span class="flag-icon" :class="'flag-icon-' + item?.countryDomainName?.toLowerCase()"></span> {{ item?.countryEnglishName }}
                </el-option>
              </el-select>
            </el-form-item>
            <!--  -->
            <el-form-item prop="recipientPhonenumber" :label="$t('addressEdit.phoneForm')">
              <el-input v-model="adressForm.recipientPhonenumber" size="large" auto-complete="off">
                <template #prepend>
                  <el-select v-model="adressForm.countryPhonenumber" size="large" filterable placeholder=" " style="width: 93px">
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
            <el-form-item prop="address1" :label="$t('addressEdit.addressForm1')">
              <el-input v-model="adressForm.address1" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
            </el-form-item>
            <el-form-item prop="address2" :label="$t('addressEdit.addressForm2')">
              <el-input v-model="adressForm.address2" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
            </el-form-item>
            <el-form-item prop="stateProvince" :label="$t('addressEdit.provinceForm')">
              <el-input v-model="adressForm.stateProvince" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
            </el-form-item>
            <el-form-item prop="city" :label="$t('addressEdit.cityForm')">
              <el-input v-model="adressForm.city" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
            </el-form-item>
            <el-form-item prop="port" :label="$t('addressEdit.portForm')">
              <el-input v-model="adressForm.port" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
            </el-form-item>
            <el-form-item prop="postCode" :label="$t('addressEdit.postalcodeForm')">
              <el-input v-model="adressForm.postCode" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
            </el-form-item>
            <div class="btn-box">
              <van-button class="com-van-btn round-four" style="width: 100%;" type="primary" size="normal" @click.prevent="fnSave">
                {{ proxy?.$commonTitObj?.common?.saveText || '' }}
              </van-button>
            </div>
          </el-form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast } from 'vant';
import { useI18n } from 'vue-i18n';
import { getFlagIconData } from '@/api/shop/flagIcon';
import { editAddress, getDefaultAddress } from '@/api/shop/common';
import { FlagIconInfo } from '@/api/types';
import LeftNavView from "@/views/common/pc/leftNav.vue";
import useUserStore from '@/store/modules/user';
import useAppStore from '@/store/modules/app';
import useDialogStore from '@/store/modules/dialog';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const dialogStore = useDialogStore();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
//
const adressForm = ref({
  recipientFirstName: userStore?.userInfo?.firstName || "",
  recipientLastName: userStore?.userInfo?.lastName || "",
  countryPhonenumber: userStore?.userInfo?.countryPhonenumber || "",
  countryPhonenumberStr: "",
  recipientPhonenumber: userStore?.userInfo?.phonenumber || "",
  nation: userStore?.userInfo?.nation || "",
  nationStr: userStore?.userInfo?.nation || "",
  address1: "",
  address2: "",
  stateProvince: "",
  city: "",
  port: "",
  postCode: "",
} as any);
const adressRules = {
  recipientFirstName: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  recipientLastName: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  nation: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.selectHint || '' }],
  recipientPhonenumber: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  address1: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  address2: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  stateProvince: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  city: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  postCode: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
};

// 所有国家list
const flagIconList = ref<FlagIconInfo[]>([]);
const fnGetFlagIconData = async () => {
  const { data } = await getFlagIconData();
  flagIconList.value = data || [];
}
// 提交
const adressRef = ref();
const fnSave = () => {
  adressRef.value?.validate(async (valid: boolean) => {
    if(valid) {
      Toast.loading({
        className: 'hierarchy',
        duration: 0,
        forbidClick: true,
        // message: "loading...",
      });
      await editAddress({
        ...adressForm.value,
      }).then(() => {
        Toast.clear();
        Toast({
          className: 'hierarchy',
          type: 'success',
          message: adressForm.value?.id ? t('addressEdit.editSuccessrHint') : t('addressEdit.editSuccessrHint'),
          onClose: () => {
            // 弹框情况点击判断
            if(dialogStore?.dialogPares?.dialogFlag) {
              dialogStore?.closeDialog({ flag: true });
            }else {
              // router.go(-1);
            }
          }
        });
      }).catch(() => {
        Toast.clear();
      })
    }
  })
}
// 获取默认地址
const fnGetDefaultAddress = () => {
  Toast.loading({
    className: 'hierarchy',
    duration: 0,
    forbidClick: true
  });
  getDefaultAddress().then(res => {
    Toast.clear();
    if(res?.data && res.data.id) {
      adressForm.value = res.data || {};
      // let phoneNationObj = flagIconList.value.find(item => item.countryPhoneNumber == adressForm.value.countryPhonenumber);
      // adressForm.value.countryPhonenumber = phoneNationObj?.countryPhoneNumber || "";
      // adressForm.value.countryPhonenumberStr = phoneNationObj?.countryEnglishName || "";
      // let nationObj = flagIconList.value.find(item => item.countryEnglishName == adressForm.value.nation);
      // adressForm.value.nation = nationObj?.countryEnglishName || "";
      // adressForm.value.nationStr = nationObj?.countryEnglishName || "";
    }
    // else {
    //   if(adressForm.value.countryPhonenumber) {
    //     let phoneNationObj = flagIconList.value.find(item => item.countryPhoneNumber == adressForm.value.countryPhonenumber);
    //     adressForm.value.countryPhonenumber = phoneNationObj?.countryPhoneNumber || "";
    //     adressForm.value.countryPhonenumberStr = phoneNationObj?.countryEnglishName || "";
    //   }
    // }
  }).catch(() => {
    Toast.clear();
  })
}

onMounted(async () => {
  await fnGetFlagIconData();
  await fnGetDefaultAddress();
})
</script>

<style lang="scss" scoped>
.adress-edit-pc.navBarViewNo {
  .right-content {
    width: 100%;
  }
  .com-leftnav-cont {
    padding-top: 0;
    padding-bottom: 0;
  }
}
</style>
