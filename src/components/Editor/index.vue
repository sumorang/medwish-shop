<template>
  <div class="editor-box">
    <!-- 上传图片 -->
    <el-upload
      multiple
      :limit="limitImg"
      accept="image/*"
      :action="upload.url"
      :before-upload="handleBeforeUpload"
      :on-success="handleUploadSuccess"
      :on-error="handleUploadError"
      :on-exceed="handleExceed"
      class="editor-img-uploader"
      name="file"
      :show-file-list="false"
      :headers="upload.headers"
      ref="uploadRef"
      v-if="type === 'url'"
    >
    </el-upload>
    <!-- 富文本 -->
    <div class="editor">
      <quill-editor
        ref="quillEditorRef"
        v-model:content="content"
        contentType="html"
        @textChange="(e: any) => $emit('update:modelValue', content)"
        :options="options"
        :style="styles"
      />
    </div>
  </div>
  <!-- 上传视频弹框 -->
  <el-dialog :close-on-click-modal="false" v-model="dialogVideoShow" title="视频" width="600px" append-to-body>
    <el-tabs v-model="activeVideoTab">
      <el-tab-pane label="上传视频" name="0">
        <el-upload
          :limit="limitVideo"
          accept="video/*"
          :action="upload.url"
          list-type="picture-card"
          :before-upload="handleVideoBeforeUpload"
          :on-success="handleVideoUploadSuccess"
          :on-error="handleVideoUploadError"
          :on-exceed="handleVideoExceed"
          class="editor-video-uploader"
          name="file"
          :headers="upload.headers"
          ref="uploadVideoRef"
          :show-file-list="true"
          :file-list="videoList"
          :before-remove="handleVideoDelete"
          :on-preview="handleVideoPreview"
        >
          <el-icon class="avatar-uploader-icon">
            <plus />
          </el-icon>
          <template #file="{ file }">
            <div>
              <video class="el-upload-list__item-thumbnail" :controls="false" :src="file.url" style="display: block; width: 100%"></video>
              <!-- <img class="el-upload-list__item-thumbnail" :src="file.url" alt="" /> -->
              <span class="el-upload-list__item-actions">
                <span class="el-upload-list__item-preview" @click="handleVideoPreview(file)">
                  <el-icon><zoom-in /></el-icon>
                </span>
                <span class="el-upload-list__item-delete" @click="handleVideoDelete(file)">
                  <el-icon><Delete /></el-icon>
                </span>
              </span>
            </div>
          </template>
        </el-upload>
      </el-tab-pane>
      <el-tab-pane label="视频链接" name="1">
        <el-input v-model="videoLink" placeholder="请输入视频链接"></el-input>
      </el-tab-pane>
    </el-tabs>
    <template #footer>
      <el-button type="primary" @click="fnVideoConfirm">确 定</el-button>
      <el-button @click="dialogVideoShow = false">取 消</el-button>
    </template>
  </el-dialog>
  <el-dialog :close-on-click-modal="false" v-model="dialogVideoPreviewVisible" title="预览视频" width="600px" append-to-body>
    <video controls :src="dialogVideoPreviewUrl" style="display: block; width: 100%"></video>
  </el-dialog>
</template>

<script setup lang="ts">
import { delOss } from "@/api/system/oss";
import { QuillEditor, Quill } from '@vueup/vue-quill';
import '@vueup/vue-quill/dist/vue-quill.snow.css';
import { propTypes } from '@/utils/propTypes';
import { globalHeaders } from "@/utils/request";
import htmlEditButton from "quill-html-edit-button";
import QuillBetterTable from 'quill-better-table';
import 'quill-better-table/dist/quill-better-table.css';
Quill.register({"modules/htmlEditButton": htmlEditButton,});
Quill.register({"modules/better-table": QuillBetterTable}, true);

const props = defineProps({
  /* 编辑器的内容 */
  modelValue: propTypes.string,
  /* 高度 */
  height: propTypes.number.def(400),
  /* 最小高度 */
  minHeight: propTypes.number.def(400),
  /* 只读 */
  readOnly: propTypes.bool.def(false),
  /* 上传文件大小限制(MB) - 上传图片 */
  fileSize: propTypes.number.def(5),
  /* 上传视频大小限制(MB) - 上传视频 */
  videoSize: propTypes.number.def(300),
  /* 类型（base64格式、url格式） */
  type: propTypes.string.def('url')
});

/* 富文本 */
const quillEditorRef = ref(null as any);
const options = ref({
  theme: "snow",
  bounds: document.body,
  debug: "warn",
  modules: {
    // 工具栏配置
    toolbar: {
      container: [
        ["bold", "italic", "underline", "strike"],       // 加粗 斜体 下划线 删除线
        ["blockquote", "code-block"],                    // 引用  代码块
        [{ list: "ordered" }, { list: "bullet" }],       // 有序、无序列表
        [{ indent: "-1" }, { indent: "+1" }],            // 缩进
        [{ size: ["small", false, "large", "huge"] }],   // 字体大小
        [{ header: [1, 2, 3, 4, 5, 6, false] }],         // 标题
        [{ color: [] }, { background: [] }],             // 字体颜色、字体背景颜色
        [{ align: [] }],                                 // 对齐方式
        ["clean"],                                       // 清除文本格式
        ["image", "video"],                              // "link"链接、图片、视频
        ["table"],
      ],
      handlers: {
        image: function (value: any) {
          if (value) {
            // 调用element图片上传
            (document.querySelector(".editor-img-uploader>.el-upload") as HTMLDivElement)?.click();
          } else {
            (Quill as any)?.format("image", true);
          }
        },
        video: (value: any) => {
          activeVideoTab.value = '0';
          videoList.value = [];
          videoLink.value = '';
          dialogVideoShow.value = true;
        },
        table: (value: any) => {
          nextTick(() => {
            let quill = toRaw(quillEditorRef.value).getQuill();
            quill?.getModule('better-table')?.insertTable(3, 3);
          })
        }
      },
    },
    // html源代码编辑
    htmlEditButton: {
      debug: true,
      msg: "在这里修改HTML代码,点击完成将替换编辑器的内容",
      okText: "确认",
      cancelText: "取消",
      buttonHTML: "&lt;&gt;",
      buttonTitle: "Show HTML source",
      syntax: false,
      prependSelector: 'div#myelement',
      editorModules: {}
    },
    table: false, // 关闭原生表格模块
    'better-table': {
      operationMenu: {
        items: {
          insertColumnRight: { text: '右边插入一列' },
          insertColumnLeft: { text: '左边插入一列' },
          insertRowUp: { text: '上边插入一行' },
          insertRowDown: { text: '下边插入一行' },
          mergeCells: { text: '合并单元格' },
          unmergeCells: { text: '拆分单元格' },
          deleteColumn: { text: '删除列' },
          deleteRow: { text: '删除行' },
          deleteTable: { text: '删除表格' },
        },
        // items: {
        //   unmergeCells: {
        //     text: 'Another unmerge cells name'
        //   }
        // },
        background: {
          color: '#333'
        },
        color: {
          colors: ['green', 'red', 'yellow', 'blue', 'white'],
          text: 'background:'
        }
      }
    },
    keyboard: {
      bindings: QuillBetterTable.keyboardBindings
    }
  },
  placeholder: "请输入内容",
  readOnly: props.readOnly,
});
const styles = computed(() => {
  let style: any = {};
  if (props.minHeight) {
    style.minHeight = `${props.minHeight}px`;
  }
  if (props.height) {
    style.height = `${props.height}px`;
  }
  return style;
})
const content = ref("");
watch(() => props.modelValue, (v: any) => {
  if (v !== content.value) {
    // content.value = v === undefined ? "<p></p>" : v;
    nextTick(() => {
      let quill = toRaw(quillEditorRef.value).getQuill();
      // quill.clipboard.dangerouslyPasteHTML(0, v === undefined ? "<p></p>" : v)
      quill.clipboard.dangerouslyPasteHTML(v === undefined ? "<p></p>" : v)
    })
  }
}, { immediate: true });

/* 上传图片开始 */
const { proxy } = getCurrentInstance() as ComponentInternalInstance;
const upload = reactive<UploadOption>({
  headers: globalHeaders(),
  url: import.meta.env.VITE_APP_BASE_API + '/resource/oss/upload'
})
//
const limitImg = ref(5 as number);
// 图片上传成功返回图片地址
const handleUploadSuccess = (res: any) => {
  // 如果上传成功
  if (res.code === 200) {
    // 获取富文本实例
    let quill = toRaw(quillEditorRef.value).getQuill();
    // 获取光标位置
    let length = quill.selection.savedRange.index;
    // 插入图片，res为服务器返回的图片链接地址
    quill.insertEmbed(length, "image", res.data.url);
    // 调整光标到最后
    quill.setSelection(length + 1);
    proxy?.$modal.closeLoading();
  } else {
    proxy?.$modal.loading(res.msg);
    proxy?.$modal.closeLoading();
  }
}
// 图片上传前拦截
const handleBeforeUpload = (file: any) => {
  const type = ["image/jpeg", "image/jpg", "image/png", "image/svg"];
  const isJPG = type.includes(file.type);
  //检验文件格式
  if (!isJPG) {
    proxy?.$modal.msgError(`图片格式错误!`);
    return false;
  }
  // 校检文件大小
  if (props.fileSize) {
    const isLt = file.size / 1024 / 1024 < props.fileSize;
    if (!isLt) {
      proxy?.$modal.msgError(`上传文件大小不能超过 ${props.fileSize} MB!`);
      return false;
    }
  }
  proxy?.$modal.loading('正在上传文件，请稍候...');
  return true;
}
// 图片失败拦截
const handleUploadError = (err: any) => {
  proxy?.$modal.closeLoading();
  proxy?.$modal.msgError('上传文件失败');
}
// 图片个数超出
const handleExceed = () => {
  proxy?.$modal.msgError(`上传文件数量不能超过 ${limitImg.value || 5} 个!`);
}
/* 上传图片结束 */
/* 上传视频开始 */
const dialogVideoShow = ref(false);
const activeVideoTab = ref('0');
const uploadVideoRef = ref<ElUploadInstance>();
const limitVideo = ref(5 as number);
const videoList = ref<any[]>([]);
const numberVideo = ref(0);
const uploadVideoList = ref<any[]>([]);
const dialogVideoPreviewVisible = ref(false);
const dialogVideoPreviewUrl = ref('');
// 视频上传成功返回图片地址
const handleVideoUploadSuccess = (res: any, file: UploadFile) => {
  // 如果上传成功
  if (res.code === 200) {
    uploadVideoList.value.push({ name: res.data.fileName, url: res.data.url, ossId: res.data.ossId });
    uploadedVideoSuccessfully();
  } else {
    numberVideo.value--;
    proxy?.$modal.closeLoading();
    proxy?.$modal.msgError(res.msg);
    uploadVideoRef.value?.handleRemove(file);
    uploadedVideoSuccessfully();
  }
}
const uploadedVideoSuccessfully = () => {
  if(numberVideo.value > 0 && uploadVideoList.value.length === numberVideo.value) {
    videoList.value = videoList.value.filter(f => f.url !== undefined).concat(uploadVideoList.value);
    uploadVideoList.value = [];
    numberVideo.value = 0;
    proxy?.$modal.closeLoading();
  }
}
// 视频上传前拦截
const handleVideoBeforeUpload = (file: any) => {
  // 检验文件格式
  let type = file.type || "";
  if (!(type && type.split("/")[0] === "video")) {
    proxy?.$modal.msgError(`视频格式错误!`);
    return false;
  }
  // 校检文件大小
  if (props.videoSize) {
    const isLt = file.size / 1024 / 1024 < props.videoSize;
    if (!isLt) {
      proxy?.$modal.msgError(`上传文件大小不能超过 ${props.videoSize} MB!`);
      return false;
    }
  }
  proxy?.$modal.loading('正在上传文件，请稍候...');
  numberVideo.value++;
  return true;
}
// 视频失败拦截
const handleVideoUploadError = (err: any) => {
  proxy?.$modal.closeLoading();
  proxy?.$modal.msgError('上传文件失败');
}
// 视频个数超出
const handleVideoExceed = () => {
  proxy?.$modal.msgError(`上传文件数量不能超过 ${limitVideo.value || 5} 个!`);
}
// 视频删除
const handleVideoDelete = (file: UploadFile): boolean => {
  const findex = videoList.value.map(f => f.name).indexOf(file.name);
  if (findex > -1 && uploadVideoList.value.length === numberVideo.value) {
    let ossId = videoList.value[findex].ossId;
    delOss(ossId);
    videoList.value.splice(findex, 1);
    return false;
  }
  return true;
}
// 视频预览
const handleVideoPreview = (file: any) => {
  dialogVideoPreviewUrl.value = file.url;
  dialogVideoPreviewVisible.value = true;
}
// 视频确认
const fnVideoConfirm = () => {
  // 获取富文本实例
  let quill = toRaw(quillEditorRef.value).getQuill();
  // 获取光标位置
  let length = quill.selection.savedRange.index;
  if(activeVideoTab.value == '0') {
    if(videoList.value && videoList.value.length > 0) {
      videoList.value.forEach(item => {
        // console.log(item.url);
        // 插入视频
        quill.insertEmbed(length, "video", item.url);
        // 调整光标到最后
        quill.setSelection(length + 1);
        length = length + 1;
      })
      dialogVideoShow.value = false;
    } else {
      proxy?.$modal.msgError(`上传文件不能为空!`);
    }
  }else if (activeVideoTab.value == '1') {
    if(videoLink.value !== '') {
      // 插入图片，res为服务器返回的图片链接地址
      quill.insertEmbed(length, "video", videoLink.value);
      // 调整光标到最后
      quill.setSelection(length + 1);
      dialogVideoShow.value = false;
    } else {
      proxy?.$modal.msgError(`链接不能为空!`);
    }
  }
}
// 视频
const videoLink = ref('');
/* 上传视频结束 */
</script>

<style scope lang="scss">
.editor-img-uploader {
  display: none;
}
.editor,
.ql-toolbar {
  white-space: pre-wrap !important;
  line-height: normal !important;
}
.quill-img {
  display: none;
}
.ql-snow .ql-tooltip[data-mode="link"]::before {
  content: "请输入链接地址:";
}
.ql-snow .ql-tooltip.ql-editing a.ql-action::after {
  border-right: 0;
  content: "保存";
  padding-right: 0;
}
.ql-snow .ql-tooltip[data-mode="video"]::before {
  content: "请输入视频地址:";
}
.ql-snow .ql-picker.ql-size .ql-picker-label::before,
.ql-snow .ql-picker.ql-size .ql-picker-item::before {
  content: "14px";
}
.ql-snow .ql-picker.ql-size .ql-picker-label[data-value="small"]::before,
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value="small"]::before {
  content: "10px";
}
.ql-snow .ql-picker.ql-size .ql-picker-label[data-value="large"]::before,
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value="large"]::before {
  content: "18px";
}
.ql-snow .ql-picker.ql-size .ql-picker-label[data-value="huge"]::before,
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value="huge"]::before {
  content: "32px";
}
.ql-snow .ql-picker.ql-header .ql-picker-label::before,
.ql-snow .ql-picker.ql-header .ql-picker-item::before {
  content: "文本";
}
.ql-snow .ql-picker.ql-header .ql-picker-label[data-value="1"]::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value="1"]::before {
  content: "标题1";
}
.ql-snow .ql-picker.ql-header .ql-picker-label[data-value="2"]::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value="2"]::before {
  content: "标题2";
}
.ql-snow .ql-picker.ql-header .ql-picker-label[data-value="3"]::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value="3"]::before {
  content: "标题3";
}
.ql-snow .ql-picker.ql-header .ql-picker-label[data-value="4"]::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value="4"]::before {
  content: "标题4";
}
.ql-snow .ql-picker.ql-header .ql-picker-label[data-value="5"]::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value="5"]::before {
  content: "标题5";
}
.ql-snow .ql-picker.ql-header .ql-picker-label[data-value="6"]::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value="6"]::before {
  content: "标题6";
}
.ql-snow .ql-picker.ql-font .ql-picker-label::before,
.ql-snow .ql-picker.ql-font .ql-picker-item::before {
  content: "标准字体";
}
.ql-snow .ql-picker.ql-font .ql-picker-label[data-value="serif"]::before,
.ql-snow .ql-picker.ql-font .ql-picker-item[data-value="serif"]::before {
  content: "衬线字体";
}
.ql-snow .ql-picker.ql-font .ql-picker-label[data-value="monospace"]::before,
.ql-snow .ql-picker.ql-font .ql-picker-item[data-value="monospace"]::before {
  content: "等宽字体";
}
/* 编辑html */
.ql-html-buttonGroup {
  bottom: -22px !important;
  // left: auto !important;
  // right: 39px !important;
  .ql-html-buttonCancel,
  .ql-html-buttonOk {
    float: right;
    margin-right: 0;
  }
  .ql-html-buttonOk {
    margin-right: 12px;
  }
}
::deep.editor-box {
  .quill-better-table {
    width: auto;
  }
}
</style>
