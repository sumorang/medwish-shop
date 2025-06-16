<template>
  <!-- 购物车 -->
  <CartPC v-if="appStore.winW > $winW"></CartPC>
  <CartWrap v-else></CartWrap>
</template>

<script setup lang="ts">
import CartPC from '@/views/shop/pc/cart/index.vue';
import CartWrap from '@/views/shop/wrap/cart/index.vue';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
</script>
