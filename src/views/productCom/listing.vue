<template>
  <div class="rec-card" v-for="(item, index) in listArr || []" :key="index + '-' + item?.productId + item?.id" @click="fnProductDetailClick(item)">
    <div class="rec-img">
      <imageCom :src="item?.mainImgUrl" :resizeFlag="[ 280 ]" :srcList="[]" fit="contain" :lazy="true" :watermarkFlag="true" />
    </div>
    <div class="rec-body">
      <div class="rec-title text-uniline-two">{{ item?.productName }} {{ item?.productModel }}</div>
      <div class="rec-price text-uniline notranslate">
        {{ proxy?.fnComPrice(item.activityPrice || item.productPrice || 0) }}
      </div>
      <s class="rec-price-gray text-uniline notranslate">
        {{ proxy?.fnComPrice(item.productPrice || 0) }}
      </s>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useProductDetailClick } from '@/composables/useProductDetailPageturns';
const { fnProductDetailClick } = useProductDetailClick();
const props = defineProps({
  listArr: {
    type: Object,
    default: () => []
  }
})

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
</script>

<style lang="scss" scoped>
.rec-card {
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  overflow: hidden;
  background: #fff;
  cursor: pointer;
  &:hover {
    border-color: #008016;
    box-shadow: 0 2px 10px rgba(0, 128, 22, 0.08);
  }
}
.rec-img {
  height: 140px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #909399;
  font-size: 12px;
}
.rec-body {
  padding: 10px 12px;
}
.rec-title {
  font-size: 13px;
  line-height: 16px;
  height: 32px;
  overflow: hidden;
}
.rec-price {
  color: #f86339;
  font-weight: 800;
  font-size: 12px;
  margin-top: 6px;
}
.rec-price-gray {
  color: #909399;
  font-weight: 400;
  font-size: 10px;
}
</style>
