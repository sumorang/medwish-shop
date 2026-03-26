<template>
  <!-- 品牌商品详情 -->
  <ProductDetailBrandPC v-if="appStore.winW > $winW"></ProductDetailBrandPC>
  <ProductDetailBrandWrap v-else></ProductDetailBrandWrap>
</template>

<script setup lang="ts">
import ProductDetailBrandPC from '@/views/shop/pc/product/detailbrand.vue';
import ProductDetailBrandWrap from '@/views/shop/wrap/product/detailbrand.vue';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
</script>
