<template>
  <div class="component-upload-image">
    <van-uploader
      :max-size="314572800"
      v-model="fileList"
      accept="image/*"
      multiple
      :max-count="9"
      :before-read="fnFileBeforeRead"
      :after-read="fnFileAfterRead"
      :before-delete="fnFileBeforeDelete"
      @oversize="fnFileOversize"
    />
  </div>
</template>

<script setup lang="ts">
import { Toast } from "vant";
import { useI18n } from 'vue-i18n';
import { uploadFile } from '@/api/shop/common';
const { t } = useI18n();
const emit = defineEmits(['update:modelValue']);

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
//
const fileList = ref([]);
const fnFileBeforeRead = (file: any) => { // 文件读取完成之前
  if(file.length) {
    let returnFlag = false;
    file.forEach(item => {
      let type = item.type || '';
      if(!(type && (type.split("/")[0] === "image"))) {
        returnFlag = true;
      }
    });
    if(returnFlag) {
      Toast({
        className: 'hierarchy',
        message: proxy?.$commonTitObj?.common?.fileFormatAstrictHint || ''
      });
      return false;
    }
  }else {
    let type = file.type || '';
    if(!(type && (type.split("/")[0] === "image"))) {
      Toast({
        className: 'hierarchy',
        message: proxy?.$commonTitObj?.common?.fileFormatAstrictHint || ''
      });
      return false;
    }
  }
  // 文件限制校验
  return true;
}
const fnFileAfterRead = async (file: any) => { // 文件读取完成之后
  console.log(file)
  if(file.length) {
    let ajaxFlag = true;
    file.forEach(async item => {
      let ajaxFlagItem = await fnFileAfterReadAjax(item);
      if(!ajaxFlagItem) ajaxFlag = false;
    });
    if(ajaxFlag) {
      Toast({
        className: 'hierarchy',
        type: 'success',
        message: proxy?.$commonTitObj?.common?.fileSuccessTextHint || ''
      });
    }else {
      Toast({
        className: 'hierarchy',
        type: 'fail',
        message: proxy?.$commonTitObj?.common?.fileFailTextHint || ''
      });
    }
  }else {
    let ajaxFlag = await fnFileAfterReadAjax(file);
    if(ajaxFlag) {
      Toast({
        className: 'hierarchy',
        type: 'success',
        message: proxy?.$commonTitObj?.common?.fileSuccessTextHint || ''
      });
    }else {
      Toast({
        className: 'hierarchy',
        type: 'fail',
        message: proxy?.$commonTitObj?.common?.fileFailTextHint || ''
      });
    }
  }
  emit("update:modelValue", fileList.value);
}
const fnFileAfterReadAjax = async (file: any) => {
  Toast.loading({
    className: 'hierarchy',
    duration: 0,
    forbidClick: true,
    // message: "loading...",
  });
  // 文件上传接口
  let flag = false, resObj = {} as any;
  await uploadFile(file.file).then((res) => {
    Toast.clear();
    if(res.data) {
      flag = true;
      resObj = res.data || {};
    }
  }).catch(() => {
    Toast.clear();
  });
  if(flag) {
    file.url = resObj.url || '';
    file.name = resObj.fileName || '';
    file.content = "";
  }else {
    fileList.value.pop();
  }
  return flag;
}
const fnFileBeforeDelete = (files, item) => { // 文件删除前
  fileList.value.splice(item.index, 1);
  emit("update:modelValue", fileList.value);
}
const fnFileOversize = () => { // 文件大小超出限制时
  Toast({
    className: 'hierarchy',
    message: proxy?.$commonTitObj?.common?.fileSizeAstrictHint || ''
  });
}
</script>

<style scoped lang="scss">
// .el-upload--picture-card 控制加号部分
:deep(.hide .el-upload--picture-card) {
    display: none;
}
</style>
