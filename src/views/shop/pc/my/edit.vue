<template>
  <!-- 个人信息编辑页面 - pc -->
  <div class="my-info-edit-pc">
    <div class="clearfix com-leftnav-cont">
      <div class="leftnav-box">
        <LeftNavView :navActive="5"></LeftNavView>
      </div>
      <div class="right-content">
        <div class="cleaxfix photo-content">
          <div class="photo-bg"><i class="icon-shop icon-shop-diadema icon-bg"></i></div>
          <div class="photo-cont">
            <div class="photo-box">
              <!-- 300M限制 -->
              <van-uploader
                preview-size="80"
                v-model="fileList"
                :max-size="314572800"
                accept="image/*"
                :max-count="2"
                :preview-full-image="false"
                :deletable="false"
                multiple
                :before-read="fnFileBeforeRead"
                :after-read="fnFileAfterRead"
                :before-delete="fnFileBeforeDelete"
                @oversize="fnFileOversize"
              >
                <div class="uploader-box">
                  <div class="uploader-img" :style="userStore.userInfo?.avatar ? `background-image: url(${userStore.userInfo?.avatar});` : ''"></div>
                  <div class="transition-3 photo-text">edit avatar</div>
                </div>
              </van-uploader>
            </div>
            <img class="level-img" src="/src/assets/images/wrap/img/icon_vip.png" />
          </div>
          <div class="info-box">
            <h5>Hi, {{ myInfoForm?.firstName || '' }} {{ myInfoForm?.lastName || '' }}</h5>
            <p>{{ myInfoForm?.companyName || 'Company Name' }}</p>
            <p>{{ myInfoForm?.companyPosition || 'Job Title' }}</p>
            <p>{{ myInfoForm.email || '' }}</p>
          </div>
          <div class="transition-3 btn-edit" title="change password" style="top: 56px;transform: rotate(45deg)" @click="dialogStore.fnDialogForgot()">
            <el-icon><Key /></el-icon>
          </div>
        </div>
        <div class="com-form-box my-info-edit-form">
          <el-form ref="myinfoRef" :model="myInfoForm" :rules="myInfoRules" label-position="top">
            <el-form-item prop="firstName" :label="$t('myEdit.firstNameForm')">
              <el-input v-model="myInfoForm.firstName" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
            </el-form-item>
            <el-form-item prop="lastName" :label="$t('myEdit.lastNameForm')">
              <el-input v-model="myInfoForm.lastName" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
            </el-form-item>
            <el-form-item prop="companyName" :label="$t('myEdit.companyNameForm')">
              <el-input v-model="myInfoForm.companyName" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
            </el-form-item>
            <el-form-item prop="companyPosition" :label="$t('myEdit.jobTitleForm')">
              <el-input v-model="myInfoForm.companyPosition" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
            </el-form-item>
            <el-form-item prop="sex" :label="$t('myEdit.genderForm')">
              <el-select v-model="myInfoForm.sex" size="large" filterable clearable placeholder=" " style="width: 100%">
                <el-option v-for="item in sexList" :key="item.value" :label="item.name" :value="item.value"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item prop="birthday" :label="$t('myEdit.birthdayForm')">
              <el-date-picker
                v-model="myInfoForm.birthday"
                type="date"
                format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
                placeholder="Have a birthday surprise"
                size="large"
                style="width: 100%;"
                :disabled-date="disabledDate"
              />
            </el-form-item>
            <!-- <el-form-item prop="email" :label="$t('myEdit.emailForm')">
              <el-input v-model="myInfoForm.email" readonly type="text" size="large" auto-complete="off" placeholder=" "></el-input>
            </el-form-item> -->
            <el-form-item prop="phonenumber" :label="$t('myEdit.phoneForm')">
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
            <!-- <el-form-item prop="recommender" :label="$t('register.referrerForm')">
              <el-input v-model="myInfoForm.recommender" readonly type="text" size="large" auto-complete="off" placeholder=" "></el-input>
            </el-form-item> -->
            <div class="btn-box">
              <van-button class="com-van-btn round-four" style="width: 100%; margin-top: 10px;" type="primary" size="normal" @click.prevent="fnSave">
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
import { Toast, Dialog } from 'vant';
import { useI18n } from 'vue-i18n';
import { getFlagIconData } from '@/api/shop/flagIcon'
import { uploadFile, editUserInfo } from '@/api/shop/common';
import { FlagIconInfo } from '@/api/types';
import LeftNavView from "@/views/common/pc/leftNav.vue";
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
import useDialogStore from '@/store/modules/dialog';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const dialogStore = useDialogStore();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
// 修改头像
const fileList = ref([]);
const fnFileBeforeRead = (file: any) => { // 文件读取完成之前
  if (file.length > 1) {
    Toast({
      className: 'hierarchy',
      message: proxy?.$commonTitObj?.common?.fileAstrictHint || ''
    });
    return false;
  }
  // 文件限制校验
  let type = file.type || '';
  if(!(type && (type.split("/")[0] === "image"))) {
    Toast({
      className: 'hierarchy',
      message: proxy?.$commonTitObj?.common?.fileFormatAstrictHint || ''
    });
    return false;
  }
  return true;
}
const fnFileAfterRead = async (file: any) => { // 文件读取完成之后
  Toast.loading({
    className: 'hierarchy',
    duration: 0,
    forbidClick: true,
    // message: "loading...",
  });
  // 文件上传接口
  let flag = false, resObj = {} as any;
  await uploadFile(file.file).then((res) => {
    if(res.data) {
      resObj = res.data || {};
    }
  });
  if(resObj?.url) {
    await editUserInfo({
      avatar: resObj.url
    }).then((res) => {
      flag = true;
      fnGetUserInfo();
    })
  }
  Toast.clear();
  if(flag) {
    file.url = resObj.url || '';
    file.name = resObj.fileName || '';
    file.content = "";
    fileList.value = [];
    Toast({
      className: 'hierarchy',
      type: 'success',
      message: proxy?.$commonTitObj?.common?.fileSuccessTextHint || ''
    });
  }else {
    fileList.value = [];
    Toast({
      className: 'hierarchy',
      type: 'fail',
      message: proxy?.$commonTitObj?.common?.fileFailTextHint || ''
    });
  }
}
const fnFileBeforeDelete = (files, item) => { // 文件删除前
  fileList.value = [];
}
const fnFileOversize = () => { // 文件大小超出限制时
  Toast({
    className: 'hierarchy',
    message: proxy?.$commonTitObj?.common?.fileSizeAstrictHint || ''
  });
}
// 修改个人信息
const disabledDate = (time: Date) => {
  return time.getTime() > Date.now()
}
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
const myInfoRules = {
  firstName: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  lastName: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  companyName: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  // companyPosition: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  email: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  phonenumber: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
};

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

// 所有国家list
const flagIconList = ref<FlagIconInfo[]>([]);
const fnGetFlagIconData = async () => {
  const { data } = await getFlagIconData();
  flagIconList.value = data || [];
}
// 获取个人信息
const fnGetUserInfo = () => {
  if (!userStore.token) return;
  userStore.getInfo();
}
if(userStore?.userInfo) myInfoForm.value = userStore?.userInfo || {};
watch(userStore, (val) => {
  myInfoForm.value = val?.userInfo || {};
  // 数据处理
  // let sexObj = sexList.value.find(item => item.value == myInfoForm.value.sex);
  // myInfoForm.value.sex = sexObj?.value || "";
  // myInfoForm.value.sexStr = sexObj?.name || "";
  // let phoneNationObj = flagIconList.value.find(item => item.countryPhoneNumber == myInfoForm.value.countryPhonenumber);
  // myInfoForm.value.countryPhonenumber = phoneNationObj?.countryPhoneNumber || "";
  // myInfoForm.value.countryPhonenumberStr = phoneNationObj?.countryEnglishName || "";
})
// 提交
const myinfoRef = ref();
const fnSave = () => {
  myinfoRef.value?.validate(async (valid: boolean) => {
    if(valid) {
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
            // router.push("/my-info");
            fnGetUserInfo();
          }
        });
      }).catch(() => {
        Toast.clear();
      })
    }
  })
}
onMounted(() => {
  fnGetFlagIconData();
})
</script>

<style lang="scss" scoped>
:deep.photo-content {
  margin-bottom: 35px;
  background: linear-gradient( 90deg, rgba(215,238,212,0.2) 0%, rgba(120,192,113,0.2) 100%);
  border-radius: 5px;
  overflow: hidden;
  box-sizing: border-box;
  padding: 20px 216px 15px 32px;
  display: flex;
  align-items: center;
  position: relative;
  .photo-bg {
    position: absolute;
    right: -21px;
    bottom: -30px;
    width: 162px;
    height: 145px;
    color: #D6EBD6;
    i {
      font-size: 170px;
      color: #D6EBD6;
    }
  }
  .photo-cont {
    float: left;
    margin-right: 35px;
    width: 80px;
    box-sizing: border-box;
    padding-bottom: 16px;
    position: relative;
  }
  .level-img {
    position: absolute;
    z-index: 3;
    bottom: 0;
    left: calc(50% - 18px);
    width: 36px;
    height: 36px;
  }
  .photo-box {
    width: 80px;
    height: 80px;
    overflow: hidden;
    // border-radius: 50%;
    // background-position: center;
    // background-repeat: no-repeat;
    // background-size: cover;
    &.img {
      .van-uploader {
        opacity: 0;
      }
    }
    &:hover {
      .uploader-box .photo-text {
        opacity: 1;
      }
    }
  }
  .uploader-box {
    width: 80px;
    height: 80px;
    overflow: hidden;
    position: relative;
    .uploader-img {
      width: 100%;
      height: 100%;
      overflow: hidden;
      border-radius: 50%;
      background-image: url('@/assets/images/avatar.png');
      background-position: center;
      background-repeat: no-repeat;
      background-size: cover;
    }
    .photo-text {
      position: absolute;
      top: 0%;
      left: 0;
      width: 100%;
      height: 100%;
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 16px;
      line-height: 1.6;
      background-color: rgba(0, 0, 0, 0.3);
      color: #FFFFFF;
      text-align: center;
      opacity: 0;
    }
  }
  .van-uploader__preview {
    border-radius: 50%;
    overflow: hidden;
  }
  .info-box {
    font-size: 14px;
    color: #999999;
    line-height: 1.1;
    text-align: left;
    h5 {
      font-size: 22px;
      font-weight: bold;
      color: #666666;
      line-height: 32px;
    }
    p {
      margin-top: 6px;
    }
  }
  .btn-edit {
    cursor: pointer;
    position: absolute;
    top: 10px;
    right: 32px;
    width: 36px;
    height: 36px;
    font-size: 20px;
    line-height: 36px;
    color: #999999;
    background-color: #FFFFFF;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    i {
      font-size: 20px;
      font-weight: bold;
    }
    &:hover {
      color: var(--theme-green);
      transform: scale(1.1);
      -webkit-transform: scale(1.1);
      -moz-transform: scale(1.1);
      -ms-transform: scale(1.1);
      -o-transform: scale(1.1);
    }
  }
}
</style>
