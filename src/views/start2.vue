<template>
  <div>
    <input type="file" @change="handleFileUpload" />
    <div v-for="(item, index) in imageList" :key="index">
      <img style="width: 100px;" v-if="item?.url" :src="item?.url" alt="Image from ZIP" />
    </div>
  </div>
</template>

<script setup lang="ts">
import JSZip from 'jszip';

const imageList = ref([] as any);

const handleFileUpload = async (event) => {
  const file = event.target.files[0];
  if (file) {
    try {
      const zip = new JSZip();
      const zipContent = await zip.loadAsync(file); // 加载zip文件内容
      const imageFiles = zip.filter(relativePath => /\.jpg$|\.png$|\.jpeg$/i.test(relativePath)); // 过滤图片文件
      const videoFiles = zip.filter(relativePath => /\.mp4$|\.webm$|\.ogg$/i.test(relativePath)); // 过滤视频文件
      if (imageFiles.length > 0) {
        imageList.value = [];
        imageFiles?.forEach(async item => {
          let imageBlob = await item.async('blob');
          let imageSrcNew = URL.createObjectURL(imageBlob);
          imageList.value.push({
            url: imageSrcNew,
            blobContent: imageBlob,
            itemObj: item || {}
          });
          console.log(imageList.value);
        });
      }
    } catch (error) {
      console.error('Error reading zip file:', error);
    }
  }
}
</script>
