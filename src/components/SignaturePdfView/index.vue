<template>
  <div class="pdf-signa" ref="pdfSignaRef" style="text-align: center;">
    <!-- <div>
      <label for="pdfFile">选择PDF文件：</label>
      <input type="file" id="pdfFile" accept=".pdf" @change="handlePdfUpload" />
    </div> -->
    <!-- <div>
      <label for="stampFile">选择印章图片：</label>
      <input type="file" id="stampFile" accept="image/*" @change="handleStampUpload" />
    </div> -->

    <!-- <div>
      <label for="pageNumber">盖章页码：</label>
      <input type="number" id="pageNumber" v-model.number="pageNumber" min="1" @change="updatePreview" :max="pageCount" />
      <span>/ {{ pageCount }}</span>
    </div>

    <div>
      <label for="stampX">X坐标：</label>
      <input type="number" id="stampX" v-model.number="stampX" @change="updatePreview" />
    </div>

    <div>
      <label for="stampY">Y坐标：</label>
      <input type="number" id="stampY" v-model.number="stampY" @change="updatePreview" />
    </div>

    <div>
      <label for="stampWidth">印章宽度：</label>
      <input type="number" id="stampWidth" v-model.number="stampWidth" @change="updatePreview" />
    </div>

    <div>
      <label for="stampHeight">印章高度：</label>
      <input type="number" id="stampHeight" v-model.number="stampHeight" @change="updatePreview" />
    </div> -->

    <div
      style="position: relative; width: 100%; height: auto; overflow: hidden;"
      :style="showWidthNew ? `width: ${ Math.floor(showWidthNew) }px;` : ''"
    >
      <div ref="pdfContainer"></div>
      <!-- @mousedown="startDrag" -->
      <div
        v-if="stampFile && pdfFile"
        ref="stampElement"
        style="position: absolute; cursor: pointer; border: 1px dashed #ccc; z-index: 10;"
        :style="{
          left: stampX*showMultiple + 'px',
          bottom: stampY*showMultiple + 'px',
          width: stampWidth*showMultiple + 'px',
          height: stampHeight*showMultiple + 'px',
        }"
      >
        <img :src="stampImageUrl" style="width: 100%; height: 100%; object-fit: contain;" />
        <!-- <div
          style="position: absolute; bottom: 0; right: 0; width: 20px; height: 20px; background-color: rgba(0, 0, 0, 0.5); cursor: nwse-resize;"
          @mousedown.stop="startResize"
        ></div> -->
      </div>
    </div>
    <el-divider />
    <div class="sign-text-box">
      <p style="font-size: 18px;font-weight: 600;text-align: center;margin-bottom: 5px;">Signature area</p>
      <template v-if="appStore?.winW > $winW">
        <signaturePad ref="signaturePadRef" :canvasWidth="560" :canvasHeight="200"></signaturePad>
      </template>
      <template v-else>
        <signaturePad ref="signaturePadRef" :canvasWidth="Math.floor(showWidthNew - 30)" :canvasHeight="200"></signaturePad>
      </template>
    </div>
    <div class="btn-box" :class="appStore?.winW > $winW ? '' : 'btn-box-wrap'" style="display: inline-block;vertical-align: top;margin-top: 10px;">
      <button
        style="margin-right: 5px;margin-bottom: 10px;"
        @click="async () => {
          await signaturePadRef?.clearCanvas();
          fnSetNewpdf();
        }"
      >
        Clear the signature
      </button>
      <button style="margin-right: 5px;margin-bottom: 10px;" @click="fnSetNewpdf" :disabled="!pdfFile">Confirm signature</button>
      <button style="margin-right: 5px;margin-bottom: 10px;" @click="fnConfirmpdf" :disabled="!pdfFile || !stampFile">Confirm pdf</button>
      <button @click="downloadPdf" :disabled="!pdfFile || !stampFile">Download PDF</button>
    </div>
  </div>
</template>

<script setup>
import { Toast } from 'vant';
import { ref, onMounted, watch } from 'vue';
import { PDFDocument } from 'pdf-lib';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf';
import fontkit from '@pdf-lib/fontkit';
import * as pdfjsLib from 'pdfjs-dist';
import 'pdfjs-dist/build/pdf.worker';
import { debounce } from 'lodash'; // 确保安装了 lodash: npm install lodash
import { blobValidate } from '@/utils/ruoyi';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
pdfjsLib.GlobalWorkerOptions.workerSrc = 'pdfjs-dist/build/pdf.worker';
const props = defineProps({
  pdfUrl: null,
  searchText: null
});
const emit = defineEmits(['fnSubmit']);

const signaturePadRef = ref(null)

const pdfFile = ref(null);
const stampFile = ref(null);
const pdfPreviewUrl = ref('');
const pdfPreviewUrlBlob = ref(null);
const stampImageUrl = ref('');

const stampX = ref(194);
const stampY = ref(153);
const stampWidth = ref(100);
const stampHeight = ref(20);
const pageNumber = ref(1);
const pageCount = ref(1);

const stampElement = ref(null);
const isDragging = ref(false);
const isResizing = ref(false);
let dragStartX = 0;
let dragStartY = 0;
let resizeStartX = 0;
let resizeStartY = 0;
let initialWidth = 0;
let initialHeight = 0;
const pdfContainer = ref(null);
let pdfDocProxy = null; // 保存 PDF 文档对象

// 使用 debounce 限制 updatePreview 的调用频率
const updatePreviewDebounced = debounce(async () => {
  // 确保 pdfDocProxy 已经被加载
  if (!pdfFile.value || !stampFile.value || !pdfDocProxy) {
    return;
  }

  const pdfData = await pdfFile.value.arrayBuffer();
  const stampData = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsArrayBuffer(stampFile.value);
  });

  try {
    const pdfDoc = await PDFDocument.load(pdfData);
    pdfDoc.registerFontkit(fontkit);

    const pages = pdfDoc.getPages();
    const pageIndex = pageNumber.value - 1;

    if (pageIndex < 0 || pageIndex >= pages.length) {
      console.warn('页码超出范围。');
      return;
    }

    const targetPage = pages[pageIndex];

    let stampImage;
    if (stampFile.value.type.startsWith('image/png')) {
      stampImage = await pdfDoc.embedPng(new Uint8Array(stampData));
    } else if (stampFile.value.type.startsWith('image/jpeg') || stampFile.value.type.startsWith('image/jpg')) {
      stampImage = await pdfDoc.embedJpg(new Uint8Array(stampData));
    } else {
      console.warn('不支持的图片格式，请使用PNG或JPG。');
      return;
    }

    targetPage.drawImage(stampImage, {
      x: stampX.value,
      y: stampY.value,
      width: stampWidth.value,
      height: stampHeight.value,
    });

    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    pdfPreviewUrl.value = URL.createObjectURL(blob);
    pdfPreviewUrlBlob.value = blob;
  } catch (error) {
    console.error('处理PDF时出错：', error);
  }
}, 300); // 300ms 延迟

const handlePdfUpload = async (event, file) => {
  pdfFile.value = file || event?.target?.files[0];
  if(!pdfFile.value) {
    Toast({
      className: 'hierarchy',
      type: 'fail',
      message: "The data is incorrect. Please contact customer service!"
    });
    return;
  }
  await updatePageCount(); // 先更新页数
  pageNumber.value = pageCount.value; // 默认显示最后一页
  await loadPdfDocument(); // 加载 PDF 文档
  renderPdf();
  updatePreviewDebounced(); // 使用 debounced 版本
};

const handleStampUpload = (event, file) => {
  stampFile.value = file || event.target.files[0];
  if(!stampFile.value) {
    Toast({
      className: 'hierarchy',
      type: 'fail',
      message: "The data is incorrect. Please contact customer service!"
    });
    return;
  }
  const reader = new FileReader();
  reader.onload = (e) => {
    stampImageUrl.value = e.target.result;
    updatePreviewDebounced(); // 使用 debounced 版本
  };
  reader.readAsDataURL(stampFile.value);
};

const updatePageCount = async () => {
  if (!pdfFile.value) {
    return;
  }

  const pdfData = await pdfFile.value.arrayBuffer();
  try {
    const pdfDoc = await PDFDocument.load(pdfData);
    const pages = pdfDoc.getPages();
    pageCount.value = pages.length;
  } catch (error) {
    console.error('Error getting page count:', error);
    pageCount.value = 1; // 发生错误时，默认为 1
  }
};

const loadPdfDocument = async () => {
  if (!pdfFile.value) {
    return;
  }

  const pdfData = await pdfFile.value.arrayBuffer();
  try {
    pdfDocProxy = await pdfjsLib.getDocument(pdfData).promise;
  } catch (error) {
    console.error('Error loading PDF document:', error);
  }
};

/* 定位 */
const pdfSignaRef = ref(null);
const showWidth = ref(0);
const showWidthNew = ref(0);
const showMultiple = ref(1);
const renderPdf = async () => {
  if (!pdfFile.value || !pdfContainer.value || !pdfDocProxy) {
    return;
  }

  try {
    // 清空容器
    pdfContainer.value.innerHTML = '';

    for (let pageNum = 1; pageNum <= pdfDocProxy.numPages; pageNum++) {
      const page = await pdfDocProxy.getPage(pageNum);
      const viewportStart = page.getViewport({ scale: 1 }); // 初始
      showMultiple.value = (showWidth.value / (viewportStart?.width || 0)).toFixed(2) || 1;
      const viewport = page.getViewport({ scale: showMultiple.value });
      showWidthNew.value = viewport?.width || 0;

      // 创建 canvas 元素
      const canvas = document.createElement('canvas');
      canvas.style.display = 'block'; // 确保 canvas 是块级元素
      canvas.style.margin = '0 auto';
      // canvas.style.width = '100%';
      // canvas.style.height = 'auto';
      const context = canvas.getContext('2d');
      canvas.height = viewport.height;
      canvas.width = viewport.width;

      // 将 canvas 添加到容器
      pdfContainer.value.appendChild(canvas);

      const renderContext = {
        canvasContext: context,
        viewport: viewport,
      };
      const renderTask = page.render(renderContext);
      await renderTask.promise;
    }
  } catch (error) {
    console.error('Error rendering PDF:', error);
  }
};

const downloadPdf = async () => {
  if (!pdfPreviewUrl.value) {
    alert('请先生成预览。');
    return;
  }
  // 重新生成 PDF 并下载
  await updatePreviewDebounced(); // 确保下载的是最新的 PDF
  const link = document.createElement('a');
  link.href = pdfPreviewUrl.value;
  link.download = '已盖章.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const fnConfirmpdf = async () => {
  if(pdfPreviewUrl.value && pdfPreviewUrlBlob.value) emit('fnSubmit', pdfPreviewUrlBlob.value);
}

const startDrag = (event) => {
  isDragging.value = true;
  dragStartX = event.clientX - stampX.value;
  dragStartY = event.clientY - stampY.value;
};

const doDrag = (event) => {
  if (!isDragging.value) return;
  stampX.value = event.clientX - dragStartX;
  stampY.value = event.clientY - dragStartY;
};

const startResize = (event) => {
  isResizing.value = true;
  resizeStartX = event.clientX;
  resizeStartY = event.clientY;
  initialWidth = stampWidth.value;
  initialHeight = event.clientY - resizeStartY;
};

const doResize = (event) => {
  if (!isResizing.value) return;
  stampWidth.value = resizeStartX - event.clientX + initialWidth;
  stampHeight.value = resizeStartY - event.clientY + initialHeight;
};

const stopDragResize = () => {
  isDragging.value = false;
  isResizing.value = false;
  updatePreviewDebounced(); // 拖拽或缩放完成后更新预览
};

watch(
  [stampX, stampY, stampWidth, stampHeight, pageNumber],
  () => {
    updatePreviewDebounced(); // 使用 debounced 版本
  }
);

watch(pageNumber, async () => {
  updatePreviewDebounced();
});
/* url 转 pdf */
const fnGetPdfFile = async (url) => {
  if(!url) return;
  const res = await urlToBlob(url);
  const isBlob = await blobValidate(res);
  if(res && isBlob) {
    const blob = new Blob([res], { type: 'application/pdf' });
    const fileBlob = new File([blob], `aaa.pdf`, { type: blob.type });
    if(fileBlob) {
      // fnGetPosition(fileBlob, props?.searchText);
      handlePdfUpload('', fileBlob);
    }
  }
}
const fnGetPosition = async (pdfFileTem, searchText) => {
  if(!(pdfFileTem && searchText)) return;
  let textPositions = [];
  const loadingTask = getDocument(URL.createObjectURL(pdfFileTem));
  const pdf = await loadingTask.promise;

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    const textItems = textContent.items;

    textItems.forEach((item) => {
      if (item.str.includes(searchText)) {
        textPositions.push({
          page: i,
          position: {
            x: item.transform[4],
            y: item.transform[5],
          },
        });
      }
    });
  }

  if(textPositions && textPositions?.length > 0) {
    if(textPositions[textPositions.length - 1]?.position?.x && textPositions[textPositions.length - 1]?.position?.y) {
      stampX.value = textPositions[textPositions.length - 1]?.position?.x;
      stampY.value = textPositions[textPositions.length - 1]?.position?.y;
    }
  }
}
const urlToBlob = async (url) => {
  if(!url) return;
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', url);
    xhr.responseType = 'blob';
    xhr.onload = function() {
      if (this.status === 200) {
        resolve(this.response);
      } else {
        reject(new Error('Error fetching the resource'));
      }
    };
    xhr.onerror = function() {
      reject(new Error('Network error'));
    };
    xhr.send();
  });
}
/* 生成新的pdf */
const fnSetNewpdf = async () => {
  if(!pdfFile.value) {
    Toast({
      className: 'hierarchy',
      type: 'fail',
      message: "The data is incorrect. Please contact customer service!"
    });
    return;
  }
  let imgData = await signaturePadRef.value?.fnGetNewImg();
  if(imgData) {
    // 提取 Base64 数据部分
    const base64Data = imgData.split(',')[1];
    const byteCharacters = atob(base64Data);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    //
    const blob = new Blob([byteArray], { type: 'image/png' });
    const fileBlob = new File([blob], `canvas-image.png`, { type: blob.type });
    if(fileBlob) {
      handleStampUpload('', fileBlob);
    } else {
      Toast({
        className: 'hierarchy',
        type: 'fail',
        message: "The signature content cannot be empty!"
      });
    }
  } else {
    Toast({
      className: 'hierarchy',
      type: 'fail',
      message: "The signature content cannot be empty!"
    });
  }
}
//
onMounted(async () => {
  window.addEventListener('mousemove', doDrag);
  window.addEventListener('mousemove', doResize);
  window.addEventListener('mouseup', stopDragResize);
  //
  nextTick(() => {
    showWidth.value = pdfSignaRef.value?.offsetWidth || 0;
    if(props?.pdfUrl) fnGetPdfFile(props?.pdfUrl)
  })
});
</script>

<style scoped>
/* 添加一些基本样式 */
button {
  padding: 8px 16px;
  background-color: #4CAF50;
  color: white;
  border: none;
  cursor: pointer;
}

button:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
}

label {
  display: inline-block;
  width: 120px;
  text-align: right;
  margin-right: 10px;
}

input[type="number"] {
  width: 60px;
}

:deep.btn-box-wrap {
  button {
    margin-bottom: 10px;
  }
}
</style>
