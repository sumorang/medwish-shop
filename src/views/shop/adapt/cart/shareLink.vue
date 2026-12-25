<template>
  <!-- 购物车 - 分享 -->
  <CartSharePC v-if="appStore.winW > $winW"></CartSharePC>
  <CartShareWrap v-else></CartShareWrap>
</template>

<script setup lang="ts">
import CartSharePC from '@/views/shop/pc/cart/shareLink.vue';
import CartShareWrap from '@/views/shop/wrap/cart/shareLink.vue';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
</script>
