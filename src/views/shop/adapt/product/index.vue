<template>
  <!-- 商品列表 -->
  <ProductPC v-if="appStore.winW > $winW"></ProductPC>
  <ProductWrap v-else></ProductWrap>
</template>

<script setup lang="ts">
import ProductPC from '@/views/shop/pc/product/index.vue';
import ProductWrap from '@/views/shop/wrap/product/index.vue';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
</script>
