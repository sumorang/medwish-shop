<template>
  <!-- 商品详情 -->
  <ProductDetailPC v-if="appStore.winW > proxy?.$winW" :detailObj="detailObj"></ProductDetailPC>
  <ProductDetailWrap v-else :detailObj="detailObj"></ProductDetailWrap>
</template>

<script setup lang="ts">
import ProductDetailPC from '@/views/shop/pc/product/detail.vue';
import ProductDetailWrap from '@/views/shop/wrap/product/detail.vue';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
const props = defineProps({
  detailObj: {
    type: Object,
    default: () => {}
  },
})

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
</script>
