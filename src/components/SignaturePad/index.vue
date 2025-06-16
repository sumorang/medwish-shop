<template>
  <div>
    <canvas
      ref="canvas"
      @mousedown="startDrawing"
      @mouseup="stopDrawing"
      @mousemove="draw"
      @touchstart="startDrawing"
      @touchend="stopDrawing"
      @touchmove="draw"
      :width="canvasWidth"
      :height="canvasHeight"
      style="display: block;margin: 0 auto;;box-sizing: border-box;border: 1px solid #000;"
    ></canvas>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { PDFDocument, rgb } from 'pdf-lib';
const props = defineProps({
  canvasWidth: {
    type: Number,
    default: 400
  },
  canvasHeight: {
    type: Number,
    default: 200
  },
});

const canvas = ref<HTMLCanvasElement | null>(null);
const ctx = ref<CanvasRenderingContext2D | null>(null);
const drawing = ref(false);

const startDrawing = (event: MouseEvent | TouchEvent) => {
  drawing.value = true;
  draw(event);
};

const stopDrawing = () => {
  drawing.value = false;
  ctx.value?.beginPath(); // Reset path
};

const draw = (event: MouseEvent | TouchEvent) => {
  if (!drawing.value || !ctx.value) return;

  const rect = canvas.value?.getBoundingClientRect();
  const x = (event instanceof MouseEvent ? event.clientX : event.touches[0].clientX) - (rect?.left || 0);
  const y = (event instanceof MouseEvent ? event.clientY : event.touches[0].clientY) - (rect?.top || 0);

  ctx.value.lineWidth = 2;
  ctx.value.lineCap = 'round';
  ctx.value.strokeStyle = '#000';

  ctx.value.lineTo(x, y);
  ctx.value.stroke();
  ctx.value.beginPath();
  ctx.value.moveTo(x, y);
};

const clearCanvas = () => {
  if (ctx.value) {
    ctx.value.clearRect(0, 0, props?.canvasWidth, props?.canvasHeight);
  }
};

const fnGetNewImg = async () => {
  if(canvas.value) {
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([props?.canvasWidth, props?.canvasHeight]);
    //
    const imgData = canvas.value?.toDataURL('image/png');
    // const pngImage = await pdfDoc.embedPng(imgData!);
    //
    return imgData || '';
  } else {
    return '';
  }
}

onMounted(() => {
  if (canvas.value) {
    ctx.value = canvas.value.getContext('2d');
    ctx.value?.clearRect(0, 0, props?.canvasWidth, props?.canvasHeight);
  }
});

defineExpose({ clearCanvas, fnGetNewImg })
</script>

<style scoped>
canvas {
  touch-action: none; /* Prevent scrolling on touch devices */
}
</style>
