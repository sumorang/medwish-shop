<template>
  <!-- 订单页 -->
  <OrderPC v-if="appStore.winW > $winW"></OrderPC>
  <OrderWrap v-else></OrderWrap>
</template>

<script setup lang="ts">
import OrderPC from '@/views/shop/pc/order/index.vue';
import OrderWrap from '@/views/shop/wrap/order/index.vue';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
</script>
