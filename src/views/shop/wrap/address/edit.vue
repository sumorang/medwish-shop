<template>
  <!-- 地址编辑页面 - h5 -->
  <div class="adress-edit">
    <NavBarView v-if="!dialogStore?.dialogPares?.dialogFlag" :title="$t('addressEdit.titleNavStr')"></NavBarView>
    <div class="com-vanform-box  adress-cont">
      <van-form ref="adressRef">
        <van-field
          v-model="adressForm.recipientFirstName"
          type="text"
          name="First Name"
          :label="$t('addressEdit.firstNameForm')"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
          @focus="dialogStore?.fnIsKeyboardOpen(true)"
          @blur="dialogStore?.fnIsKeyboardOpen(false)"
        />
        <van-field
          v-model="adressForm.recipientLastName"
          type="text"
          name="Last Name"
          :label="$t('addressEdit.lastNameForm')"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
          @focus="dialogStore?.fnIsKeyboardOpen(true)"
          @blur="dialogStore?.fnIsKeyboardOpen(false)"
        />
        <van-field
          v-model="adressForm.nationStr"
          right-icon="arrow"
          readonly
          name="Nation"
          :label="$t('addressEdit.nationForm')"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.selectHint || '' }]"
          @click="showCompanyPicker = true"
          @focus="dialogStore?.fnIsKeyboardOpen(true)"
          @blur="dialogStore?.fnIsKeyboardOpen(false)"
        />
        <!-- phone组合框 -->
        <van-field
          v-model="adressForm.countryPhonenumberStr"
          right-icon="arrow"
          readonly
          name="Phone"
          :label="$t('addressEdit.phoneForm')"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.selectHint || '' }]"
          class="top-wide"
          @click="showCountryPhonenumberPicker = true"
          @focus="dialogStore?.fnIsKeyboardOpen(true)"
          @blur="dialogStore?.fnIsKeyboardOpen(false)"
        />
        <div class="bot-wide-box">
          <div class="van-field__control left" v-show="adressForm?.countryPhonenumber">+{{ adressForm?.countryPhonenumber }}</div>
          <van-field
            style="padding-top: 0;"
            v-model.trim="adressForm.recipientPhonenumber"
            type="text"
            name=" "
            label=" "
            placeholder=" "
            class="bot-wide"
            :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
            @focus="dialogStore?.fnIsKeyboardOpen(true)"
            @blur="dialogStore?.fnIsKeyboardOpen(false)"
          />
        </div>
        <!-- phone组合框结束 -->
        <van-field
          v-model="adressForm.address1"
          type="text"
          name="Address Line 1"
          :label="$t('addressEdit.addressForm1')"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
          @focus="dialogStore?.fnIsKeyboardOpen(true)"
          @blur="dialogStore?.fnIsKeyboardOpen(false)"
        />
        <van-field
          v-model="adressForm.address2"
          type="text"
          name="Address Line 2"
          :label="$t('addressEdit.addressForm2')"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
          @focus="dialogStore?.fnIsKeyboardOpen(true)"
          @blur="dialogStore?.fnIsKeyboardOpen(false)"
        />
        <van-field
          v-model="adressForm.stateProvince"
          type="text"
          name="State/Province"
          :label="$t('addressEdit.provinceForm')"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
          @focus="dialogStore?.fnIsKeyboardOpen(true)"
          @blur="dialogStore?.fnIsKeyboardOpen(false)"
        />
        <van-field
          v-model="adressForm.city"
          type="text"
          name="City"
          :label="$t('addressEdit.cityForm')"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
          @focus="dialogStore?.fnIsKeyboardOpen(true)"
          @blur="dialogStore?.fnIsKeyboardOpen(false)"
        />
        <van-field
          v-model="adressForm.port"
          type="text"
          name="Port"
          :label="$t('addressEdit.portForm')"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
          @focus="dialogStore?.fnIsKeyboardOpen(true)"
          @blur="dialogStore?.fnIsKeyboardOpen(false)"
        />
        <van-field
          v-model="adressForm.postCode"
          type="text"
          name="Post/Zip Code"
          :label="$t('addressEdit.postalcodeForm')"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
          @focus="dialogStore?.fnIsKeyboardOpen(true)"
          @blur="dialogStore?.fnIsKeyboardOpen(false)"
        />
      </van-form>
      <div class="btn-box com-vanform-btn-box">
        <van-button class="com-van-btn round-four" style="width: 100%;" type="primary" size="normal" @click.prevent="fnSave">
          {{ proxy?.$commonTitObj?.common?.saveText || '' }}
        </van-button>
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
        :confirm-button-text="proxy?.$commonTitObj?.common?.confirmText || ''"
        :cancel-button-text="proxy?.$commonTitObj?.common?.cancelText || ''"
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
        :confirm-button-text="proxy?.$commonTitObj?.common?.confirmText || ''"
        :cancel-button-text="proxy?.$commonTitObj?.common?.cancelText || ''"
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
import { getFlagIconData } from '@/api/shop/flagIcon';
import { editAddress, getDefaultAddress } from '@/api/shop/common';
import { FlagIconInfo } from '@/api/types';
import NavBarView from "@/views/common/wrap/navBar.vue";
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
  adressForm.value.nation = value.countryEnglishName;
  adressForm.value.nationStr = value.countryEnglishName;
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
  adressForm.value.countryPhonenumber = value.countryPhoneNumber;
  adressForm.value.countryPhonenumberStr = value.countryEnglishName;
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
// 提交
const adressRef = ref();
const fnSave = () => {
  adressRef.value?.validate().then(async () => {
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
            router.go(-1);
          }
        }
      });
    }).catch(() => {
      Toast.clear();
    })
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
      let phoneNationObj = flagIconList.value.find(item => item.countryPhoneNumber == adressForm.value.countryPhonenumber);
      adressForm.value.countryPhonenumber = phoneNationObj?.countryPhoneNumber || "";
      adressForm.value.countryPhonenumberStr = phoneNationObj?.countryEnglishName || "";
      let nationObj = flagIconList.value.find(item => item.countryEnglishName == adressForm.value.nation);
      adressForm.value.nation = nationObj?.countryEnglishName || "";
      adressForm.value.nationStr = nationObj?.countryEnglishName || "";
    } else {
      if(adressForm.value.countryPhonenumber) {
        let phoneNationObj = flagIconList.value.find(item => item.countryPhoneNumber == adressForm.value.countryPhonenumber);
        adressForm.value.countryPhonenumber = phoneNationObj?.countryPhoneNumber || "";
        adressForm.value.countryPhonenumberStr = phoneNationObj?.countryEnglishName || "";
      }
    }
  }).catch(() => {
    Toast.clear();
  })
}

onMounted(async () => {
  await fnGetFlagIconData();
  await fnGetDefaultAddress();
})
</script>
