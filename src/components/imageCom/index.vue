<template>
  <template v-if="imgSrc">
    <template v-if="swiperFlag">
      <!-- 专属于swiper -->
      <template v-if="lazy">
        <img :style="`object-fit: ${fit};`" :data-src="imgSrc" class="swiper-lazy" @error.once="handleError" />
        <div class="swiper-lazy-preloader"></div>
      </template>
      <template v-else>
        <img :style="`object-fit: ${fit};`" :src="imgSrc" @error.once="handleError" />
      </template>
    </template>
    <template v-else>
      <el-image
        class="img-full"
        :src="imgSrc"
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
import { any } from "vue-types";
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
const handleError = (event) => {
  event.target.src = fnErrImgSrc();
}
const fnErrImgSrc = () => {
  let imgSrc = imgSrc0;
  if(props?.errorFlag == '1') {
    imgSrc = imgSrc1;
  }else if(props?.errorFlag == '2') {
    imgSrc = imgSrc2;
  }else if(props?.errorFlag == '3') {
    imgSrc = imgSrc3;
  }else if(props?.errorFlag == '4') {
    imgSrc = imgSrc4;
  }else if(props?.errorFlag == '5') {
    imgSrc = imgSrc5;
  }else if(props?.errorFlag == '6') {
    imgSrc = imgSrc6;
  }
  return imgSrc;
};
//
onMounted(() => {
  if(props?.src) {
    if(props?.watermarkFlag) {
      fnWatermarkImg(props?.src, 'MedWish.com', (res) => {
        imgSrc.value = res || '';
      });
    } else {
      imgSrc.value = props?.src;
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
