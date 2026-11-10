<template>
  <div class="suggestions-pc">
    <div class="clearfix com-leftnav-cont">
      <div class="leftnav-box">
        <LeftNavView :navActive="9"></LeftNavView>
      </div>
      <div class="right-content suggestions-content">
        <!-- 内容 -->
        <div class="suggestions-form">
          <el-form ref="myinfoRef" :model="myInfoForm" :rules="myInfoRules" label-position="top">
            <el-row :gutter="24">
              <el-col :span="24">
                <el-form-item prop="name" label="Name">
                  <el-input v-model="myInfoForm.name" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item prop="email" label="Email">
                  <el-input v-model="myInfoForm.email" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item prop="suggestionTopic" label="Suggestion Topic">
                  <el-input v-model="myInfoForm.suggestionTopic" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item prop="suggestionDetails" label="Suggestion Details">
                  <el-input
                    v-model="myInfoForm.suggestionDetails"
                    type="textarea"
                    :rows="5"
                    size="large"
                    auto-complete="off"
                    placeholder=" "
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <div class="btn-box">
                  <van-button
                    class="com-van-btn round-four"
                    style="width: 100%; margin-top: 10px;"
                    type="primary"
                    size="normal"
                    @click.prevent="fnSave"
                  >
                    {{ proxy?.$commonTitObj?.common?.saveText || '' }}
                  </van-button>
                </div>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import LeftNavView from "@/views/common/pc/leftNav.vue";
import { Toast } from 'vant';
import { useI18n } from 'vue-i18n';
import { suggestionsFormSub } from '@/api/shop/common';
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

const myInfoFormStart = {
  name: userStore?.userInfo?.firstName && userStore?.userInfo?.lastName ? (userStore?.userInfo?.lastName + ' ' + userStore?.userInfo?.firstName ) : '',
  email: userStore?.userInfo?.email || '',
  suggestionTopic: '',
  suggestionDetails: ''
} as any;
const myInfoForm = ref(JSON.parse(JSON.stringify(myInfoFormStart || {})) as any);
const myInfoRules = {
  name: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  email: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  suggestionTopic: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  suggestionDetails: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
};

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
      await suggestionsFormSub({
        ...myInfoForm.value
      }).then(() => {
        Toast.clear();
        Toast({
          className: 'hierarchy',
          type: 'success',
          message: proxy?.$commonTitObj?.common?.formSuccessHint || '',
          onClose: () => {
            myInfoForm.value = JSON.parse(JSON.stringify(myInfoFormStart || {}));
          }
        });
      }).catch(() => {
        Toast.clear();
      })
    }
  });
}
</script>

<style lang="scss" scoped>
.suggestions-form {
  box-sizing: border-box;
  padding: 0 20px 20px;
}
</style>
