<template>
  <el-image :style="`width: ${ imgWidth || 300 }px;`" :src="qrcodeShowUrl" fit="contain" />
</template>

<script lang="ts" setup>
// @ts-ignore
import QRCode from 'qrcode';
const props = defineProps({
  imgUrl: {
    type: String,
    default: ''
  },
  picUrl: null,
  imgWidth: {
    type: Number,
    default: 300
  }
});
const qrcodeShowUrl = ref('' as any);

const getQRpic = (url: any, picUrl: any = '') => {
  if(url) {
    QRCode.toDataURL(document.getElementById('canvas'), url, {
      width: 200,
      height: 200,
      margin: 2,
    }).then((qrUrl) => {
      if(picUrl) {
        getPosterPic(qrUrl, picUrl);
      }else {
        qrcodeShowUrl.value = qrUrl || '';
      }
    });
  }
};

const getPosterPic = (qrUrl: any, picUrl: any) => {
  if(qrUrl && picUrl) {
    var canvas = document.createElement('canvas');
    var myImage = new Image();
    myImage.src = picUrl; //背景图片
    myImage.crossOrigin = 'Anonymous';
    myImage.onload = function () {
      canvas.width = myImage.width;
      canvas.height = myImage.height;
      var context = canvas.getContext('2d') as any;
      context.rect(0, 0, canvas.width, canvas.height);
      context.fillStyle = '#fff';
      context.fill();
      context.drawImage(myImage, 0, 0, myImage.width, myImage.height);
      var myImage2 = new Image();
      myImage2.src = qrUrl; //二维码图片
      myImage2.crossOrigin = 'Anonymous';
      myImage2.onload = function () {
        let x = (myImage.width - myImage2.width) / 2;
        let y = (myImage.height - myImage2.height) / 2;
        context.drawImage(myImage2, x, y, 220, 220);
        var base64 = canvas.toDataURL('image/png');
        qrcodeShowUrl.value = base64 || '';
      };
    };
  }
};

// 下载二维码图片
const downloadQRCode = (name: any = 'qrcode') => {
  if(!qrcodeShowUrl.value) return;
  const a = document.createElement('a');
  a.download = `${ name || 'qrcode' }.png`;
  a.href = qrcodeShowUrl.value;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

onMounted(() => {
  getQRpic(props?.imgUrl, props?.picUrl);
});

defineExpose({ downloadQRCode });
</script>
