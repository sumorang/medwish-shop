<template>
  <!-- 售后页面 -->
  <AfterSalePC v-if="appStore.winW > $winW"></AfterSalePC>
  <AfterSaleWrap v-else></AfterSaleWrap>
</template>

<script setup lang="ts">
import AfterSalePC from '@/views/shop/pc/afterSale/index.vue';
import AfterSaleWrap from '@/views/shop/wrap/afterSale/index.vue'
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
</script>
