<template>
  <!-- 个人信息编辑页面 - h5 -->
  <div class="my-info-edit">
    <NavBarView :title="$t('myEdit.titleNavStr')"></NavBarView>
    <div class="com-vanform-box my-info-edit-cont">
      <van-form ref="myinfoRef">
        <van-field
          v-model="myInfoForm.firstName"
          type="text"
          name="First Name"
          :label="$t('myEdit.firstNameForm')"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
        />
        <van-field
          v-model="myInfoForm.lastName"
          type="text"
          name="Last Name"
          :label="$t('myEdit.lastNameForm')"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
        />
        <van-field
          v-model="myInfoForm.companyName"
          type="text"
          name="CompanyName"
          :label="$t('myEdit.companyNameForm')"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
        />
        <van-field v-model="myInfoForm.companyPosition" type="text" name="Job title" :label="$t('myEdit.jobTitleForm')" placeholder=" " />
        <van-field
          v-model="myInfoForm.sexStr"
          right-icon="arrow"
          readonly
          name="Gender"
          :label="$t('myEdit.genderForm')"
          placeholder=" "
          @click="showSexPicker = true"
        />
        <van-popup v-model:show="showSexPicker" position="bottom">
          <van-picker
            :confirm-button-text="proxy?.$commonTitObj?.common?.confirmText || ''"
            :cancel-button-text="proxy?.$commonTitObj?.common?.cancelText || ''"
            :columns="sexList"
            :columns-field-names="{ text: 'name' }"
            @confirm="onSexConfirm"
            @cancel="showSexPicker = false"
          />
        </van-popup>
        <van-field
          v-model="myInfoForm.birthday"
          right-icon="arrow"
          readonly
          name="Birthday"
          :label="$t('myEdit.birthdayForm')"
          placeholder="Have a birthday surprise"
          @click="showBirthdayPicker = true; birthdayDate = myInfoForm?.birthday || new Date();"
        />
        <van-popup v-model:show="showBirthdayPicker" position="bottom">
          <van-datetime-picker
            v-model="birthdayDate"
            :confirm-button-text="proxy?.$commonTitObj?.common?.confirmText || ''"
            :cancel-button-text="proxy?.$commonTitObj?.common?.cancelText || ''"
            type="date"
            :min-date="minDate"
            :max-date="maxDate"
            @confirm="onBirthdayConfirm"
            @cancel="showBirthdayPicker = false"
          />
        </van-popup>
        <!-- required :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]" -->
        <van-field v-model="myInfoForm.email" readonly type="text" name="Email" :label="$t('myEdit.emailForm')" placeholder=" " />
        <!-- phone组合框 -->
        <van-field
          v-model="myInfoForm.countryPhonenumberStr"
          right-icon="arrow"
          readonly
          name="Phone"
          :label="$t('myEdit.phoneForm')"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.selectHint || '' }]"
          class="top-wide"
          @click="showCountryPhonenumberPicker = true"
        />
        <div class="bot-wide-box">
          <div class="van-field__control left" v-show="myInfoForm?.countryPhonenumber">+{{ myInfoForm?.countryPhonenumber }}</div>
          <van-field
            style="padding-top: 0;"
            v-model.trim="myInfoForm.phonenumber"
            type="text"
            name=" "
            label=" "
            placeholder=" "
            class="bot-wide"
            :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
          />
        </div>
        <!-- phone组合框结束 -->
        <!-- <van-field
          v-model="myInfoForm.recommender"
          readonly
          type="text"
          name="recommender"
          :label="$t('register.referrerForm')"
          placeholder=" "
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
        /> -->
      </van-form>
      <div class="btn-box com-vanform-btn-box">
        <van-button class="com-van-btn round-four" style="width: 100%;" type="primary" size="normal" @click.prevent="fnSave">
          {{ proxy?.$commonTitObj?.common?.saveText || '' }}
        </van-button>
      </div>
    </div>
  </div>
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
import moment from "moment";
import { Toast } from 'vant';
import { useI18n } from 'vue-i18n';
import { getFlagIconData } from '@/api/shop/flagIcon'
import { editUserInfo } from '@/api/shop/common';
import { FlagIconInfo } from '@/api/types';
import NavBarView from "@/views/common/wrap/navBar.vue";
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

const myInfoForm = ref({
  firstName: "",
  lastName: "",
  companyName: "",
  companyPosition: "",
  sex: "",
  sexStr: "",
  birthday: "",
  email: "",
  countryPhonenumber: "",
  countryPhonenumberStr: "",
  phonenumber: "",
  recommender: "",
});

// 性别下拉框
const sexList = ref([{
  name: t('myEdit.manStr'),
  value: '0'
}, {
  name: t('myEdit.womanStr'),
  value: '1'
}, {
  name: t('myEdit.unknownStr'),
  value: '2'
}])
const showSexPicker = ref(false);
const onSexConfirm = (value) => {
  myInfoForm.value.sex = value.value;
  myInfoForm.value.sexStr = value.name;
  showSexPicker.value = false;
}

// 生日下拉框
const minDate = ref(new Date(1950, 0, 1))
const maxDate = ref(new Date());
const birthdayDate = ref(null as any);
const showBirthdayPicker = ref(false);
const onBirthdayConfirm = (val) => {
  myInfoForm.value.birthday = moment(val).format("YYYY-MM-DD");
  showBirthdayPicker.value = false;
};

// 所有国家list
const flagIconList = ref<FlagIconInfo[]>([]);
const fnGetFlagIconData = async () => {
  const { data } = await getFlagIconData();
  flagIconList.value = data || [];
  nationPhoneShowList.value = [...flagIconList.value];
}
// 手机号下拉框
const showCountryPhonenumberPicker = ref(false);
const onCountryPhonenumberConfirm = (value, index) => {
  myInfoForm.value.countryPhonenumber = value.countryPhoneNumber;
  myInfoForm.value.countryPhonenumberStr = value.countryEnglishName;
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
// 获取个人信息
const fnGetUserInfo = () => {
  if (!userStore.token) return;
  userStore.getInfo();
}
const fnDefaultDetail = (val: any) => {
  myInfoForm.value = val?.userInfo || {};
  // 数据处理
  let sexObj = sexList.value.find(item => item.value == myInfoForm.value.sex);
  myInfoForm.value.sex = sexObj?.value || "";
  myInfoForm.value.sexStr = sexObj?.name || "";
  let phoneNationObj = flagIconList.value.find(item => item.countryPhoneNumber == myInfoForm.value?.countryPhonenumber);
  myInfoForm.value.countryPhonenumber = phoneNationObj?.countryPhoneNumber || "";
  myInfoForm.value.countryPhonenumberStr = phoneNationObj?.countryEnglishName || "";
}
watch(userStore, (val) => {
  fnDefaultDetail(val);
})
// 提交
const myinfoRef = ref();
const fnSave = () => {
  myinfoRef.value?.validate().then(async () => {
    Toast.loading({
      className: 'hierarchy',
      duration: 0,
      forbidClick: true,
      // message: "loading...",
    });
    await editUserInfo({
      ...myInfoForm.value,
      userName: myInfoForm.value.email,
      birthday: myInfoForm.value?.birthday || ''
    }).then(() => {
      Toast.clear();
      Toast({
        className: 'hierarchy',
        type: 'success',
        message: t('myEdit.editSuccessrHint'),
        onClose: () => {
          fnGetUserInfo();
          router.push("/my-info");
        }
      });
    }).catch(() => {
      Toast.clear();
    })
  })
}
onMounted(async () => {
  await fnGetFlagIconData();
  //
  if(userStore?.userInfo) fnDefaultDetail(userStore);
})
</script>
