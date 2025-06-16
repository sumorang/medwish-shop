<template>
  <!-- 商品详情 -->
  <ProductDetailPC v-if="appStore.winW > $winW"></ProductDetailPC>
  <ProductDetailWrap v-else></ProductDetailWrap>
</template>

<script setup lang="ts">
import ProductDetailPC from '@/views/shop/pc/product/detail.vue';
import ProductDetailWrap from '@/views/shop/wrap/product/detail.vue';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
</script>
