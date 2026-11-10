<template>
  <!-- 询价单 - pc -->
  <div class="message-pc-form-box">
    <div class="com-form-box lable-green message-form">
      <el-form ref="myinfoRef" :model="myInfoForm" :rules="myInfoRules" label-position="top">
        <el-row :gutter="24">
          <el-col :span="wrapFlag ? 24 : 12">
            <el-form-item prop="productName" label="Product Name">
              <el-input v-model="myInfoForm.productName" type="text" size="large" auto-complete="off" placeholder=" "></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="wrapFlag ? 24 : 12">
            <el-form-item prop="targetPrice" label="Target price Quantity">
              <el-input-number
                v-model="myInfoForm.targetPrice"
                placeholder=" "
                :precision="2"
                :step="1"
                :min="0"
                controls-position="right"
                size="large"
                style="width: 100%;"
              />
            </el-form-item>
          </el-col>
          <el-col :span="wrapFlag ? 24 : 12">
            <el-form-item prop="quantity" label="Quantity">
              <el-input-number
                v-model="myInfoForm.quantity"
                placeholder=" "
                :precision="0"
                :step="1"
                :min="1"
                controls-position="right"
                size="large"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="wrapFlag ? 24 : 12">
            <el-form-item prop="countryName" label="Country">
              <el-select
                v-model="myInfoForm.countryName"
                size="large"
                filterable
                clearable
                placeholder=" "
                style="width: 100%"
                @change="fnCountryChange"
              >
                <el-option v-for="item in flagIconList" :key="item.countryId" :label="item.countryEnglishName" :value="item.countryName">
                  <span class="flag-icon" :class="'flag-icon-' + item?.countryDomainName?.toLowerCase()"></span> {{ item?.countryEnglishName }}
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item prop="imgOssIds" label="Picture">
              <imageUpload v-model="myInfoForm.imgOssIds" :limit="15" :fileType="['png', 'jpg', 'jpeg']" style="width: 100%;" />
            </el-form-item>
          </el-col>
          <!-- <el-col :span="24">
            <el-form-item prop="parameters" label="Parameters">
              <el-input v-model="myInfoForm.parameters" type="textarea" :rows="3" size="large" auto-complete="off" placeholder=" "></el-input>
            </el-form-item>
          </el-col> -->
          <el-col :span="24">
            <el-form-item prop="remark" label="Remark">
              <el-input v-model="myInfoForm.remark" type="textarea" :rows="3" size="large" auto-complete="off" placeholder=" "></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <div class="btn-box">
              <van-button
                class="com-van-btn round-four freedom"
                style="min-width: 200px; margin-left: calc(100% - 200px); margin-top: 10px;"
                :style="wrapFlag ? { width: '100%', 'margin-left': 0 } : {}"
                type="primary"
                size="normal"
                @click.prevent="fnSave"
              >
                Send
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
import { listenquiryAdd } from '@/api/shop/common';
import { FlagIconInfo } from '@/api/types';
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const router = useRouter();
const emit = defineEmits(['refreshMessageForm']);
const props = defineProps({
  startObj: {
    type: Object,
    default: () => {}
  },
  wrapFlag: null
});

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

const myInfoForm = ref({
  productName: props?.startObj?.productName || '',
  targetPrice: props?.startObj?.minPrice || '',
  quantity: props?.startObj?.quantity || '',
  imgOssIds: [],
  parameters: '',
  countryName: '',
  countryId: null,
  remark: '',
  currentHandlerId: null,
  currentHandlerName: '',
});
const myInfoRules = {
  productName: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  targetPrice: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  quantity: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  imgOssIds: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  parameters: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
  countryName: [{ required: true, trigger: 'blur', message: proxy?.$commonTitObj?.common?.inputHint || '' }],
};

// 所有国家list
const flagIconList = ref<FlagIconInfo[]>([]);
  const fnGetFlagIconData = async () => {
  const { data } = await getFlagIconData();
  flagIconList.value = data || [];
}
const fnCountryChange = (val: any) => {
  let currentCountryObj = flagIconList.value.find((item: any) => item.countryName === val) || {} as any;
  myInfoForm.value.countryId = currentCountryObj?.countryId || null;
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
      await listenquiryAdd({
        ...myInfoForm.value,
        imgOssIds: (myInfoForm.value?.imgOssIds?.map((item: any) => item?.url))?.join(','),
        currentHandlerId: '1816035721315016706' // 固定吴毅
      }).then(() => {
        Toast.clear();
        Toast({
          className: 'hierarchy',
          type: 'success',
          message: proxy?.$commonTitObj?.common?.successOperationText || '',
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
  padding: 12px 40px 12px;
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
