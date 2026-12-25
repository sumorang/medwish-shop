<template>
  <template v-if="imgSrc">
    <template v-if="swiperFlag">
      <!-- 专属于swiper -->
      <template v-if="lazy">
        <img
          :style="`object-fit: ${fit};`"
          :data-src="imgSrc"
          :data-srcset="imgSrcsetList?.join(', ') || imgSrc"
          data-sizes="(max-width: 600px) 100vw, 800px"
          class="swiper-lazy"
          @error.once="handleError"
        />
        <div class="swiper-lazy-preloader"></div>
      </template>
      <template v-else>
        <img
          :style="`object-fit: ${fit};`"
          :src="imgSrc"
          :srcset="imgSrcsetList?.join(', ') || imgSrc"
          sizes="(max-width: 600px) 100vw, 800px"
          @error.once="handleError"
        />
      </template>
    </template>
    <template v-else>
      <el-image
        class="img-full"
        :src="imgSrc"
        :srcset="imgSrcsetList?.join(', ') || imgSrc"
        sizes="(max-width: 600px) 100vw, 800px"
        :zoom-rate="1.2"
        :max-scale="7"
        :min-scale="0.2"
        :preview-src-list="srcList"
        :initial-index="0"
        :fit="fit"
        :lazy="lazy"
      >
        <template #error>
          <img :style="`object-fit: ${errorFlag == '5' ? 'contain' : fit};`" :src="fnErrImgSrc()" />
        </template>
      </el-image>
    </template>
  </template>
  <template v-else>
    <img :style="`object-fit: ${errorFlag == '5' ? 'contain' : fit};`" :src="fnErrImgSrc()" />
  </template>
</template>

<script setup lang="ts">
import imgSrc0 from "@/assets/images/productImg.jpg";
import imgSrc1 from "@/assets/images/wrap/index/bannarImg.png";
import imgSrc2 from "@/assets/images/wrap/index/activityImg.png";
import imgSrc3 from "@/assets/images/wrap/index/advertisingImg.png";
import imgSrc4 from "@/assets/images/avatar.png";
import imgSrc5 from "@/assets/images/navAll.webp";
import imgSrc6 from "@/assets/images/level.jpg";
import { fnWatermarkImg } from "@/utils/index";
const props = defineProps({
  src: {
    type: [String],
    default: ""
  },
  srcList: {
    type: Array<string>,
    default: () => []
  },
  /* errorFlag 备用图
    默认.logo图
    1.bannarImg
    2.activityImg
    3.advertisingImg
    4.头像
    6.会员等级
  */
  errorFlag: {
    type: [String],
    default: "0"
  },
  style: {
    type: [String],
    default: ""
  },
  fit: {
    type: null,
    default: "contain"
  },
  lazy: {
    type: Boolean,
    default: false
  },
  resizeFlag: {
    type: Object,
    default: () => []
  },
  watermarkFlag: {
    type: Boolean,
    default: false
  },
  swiperFlag: {
    type: Boolean,
    default: false
  }
});
const imgSrc = ref('' as any);
const imgSrcsetList = ref([] as any);
const handleError = (event) => {
  event.target.src = fnErrImgSrc();
}
const fnErrImgSrc = () => {
  let imgSrcRes = imgSrc0;
  if(props?.errorFlag == '1') {
    imgSrcRes = imgSrc1;
  }else if(props?.errorFlag == '2') {
    imgSrcRes = imgSrc2;
  }else if(props?.errorFlag == '3') {
    imgSrcRes = imgSrc3;
  }else if(props?.errorFlag == '4') {
    imgSrcRes = imgSrc4;
  }else if(props?.errorFlag == '5') {
    imgSrcRes = imgSrc5;
  }else if(props?.errorFlag == '6') {
    imgSrcRes = imgSrc6;
  }
  return imgSrcRes;
};
// oss图片处理
const fnImgDispose = (src?: any, widthNum?: any) => {
  if(src) {
    src = src?.split('?')[0];
    //
    src += '?x-oss-process=image/auto-orient,1';
    // resize
    if(widthNum) {
      src += `/resize,w_${widthNum}`;
    }
    // watermark
    if(props?.watermarkFlag) {
      src += '/watermark,image_MjAyNi8wMy8yMy9jMGEyMDYxNzFlYTg0OGVhOGQyZjY2Nzc1MzA5ODQ5Ni5wbmc_eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsUF8zMA,g_se,t_15,x_10,y_15';
    }
    // wepd
    src += '/format,webp/quality,Q_90';
    return src || '';
  }
  return '';
}
//
onMounted(() => {
  if(props?.src) {
    // resize
    if(props?.resizeFlag && props?.resizeFlag?.length > 0) {
      let listArr = props?.resizeFlag?.map((item: any) => {
        return fnImgDispose(props?.src, item);
      });
      imgSrcsetList.value = listArr;
      imgSrc.value = listArr[listArr.length - 1];
    } else {
      let urlStr = fnImgDispose(props?.src);
      imgSrcsetList.value = [ urlStr ];
      imgSrc.value = urlStr;
    }
  }
});
</script>

<style lang="scss" scoped>
img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
</style>
