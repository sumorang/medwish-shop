<template>
  <!-- 反馈与建议 -->
  <div class="suggestions-from">
    <NavBarView title="Feedback & Suggestions"></NavBarView>
    <div class="com-vanform-box suggestions-from-cont">
      <van-form ref="myinfoRef">
        <van-field
          v-model="myInfoForm.name"
          type="text"
          name="Name"
          label="Name"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
        />
        <van-field
          v-model="myInfoForm.email"
          type="text"
          name="Email"
          label="Email"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
        />
        <van-field
          v-model="myInfoForm.suggestionTopic"
          type="text"
          name="Suggestion Topic"
          label="Suggestion Topic"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
        />
        <van-field
          v-model="myInfoForm.suggestionDetails"
          type="textarea"
          rows="4"
          maxlength="1000"
          name="Suggestion Details"
          label="Suggestion Details"
          placeholder=" "
          required
          :rules="[{ required: true, message: proxy?.$commonTitObj?.common?.inputHint || '' }]"
        />
      </van-form>
      <div class="btn-box com-vanform-btn-box">
        <van-button class="com-van-btn round-four" style="width: 100%;" type="primary" size="normal" @click.prevent="fnSave">
          {{ proxy?.$commonTitObj?.common?.saveText || '' }}
        </van-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast } from 'vant';
import { useI18n } from 'vue-i18n';
import NavBarView from "@/views/common/wrap/navBar.vue";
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
  })
}
</script>

<style lang="scss" scoped>
.suggestions-from-cont {
  padding: 0;
  margin: 0;
}
</style>
