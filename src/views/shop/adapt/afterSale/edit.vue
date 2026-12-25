<template>
  <!-- 售后编辑页面 -->
  <AfterSaleEditPC v-if="appStore.winW > $winW"></AfterSaleEditPC>
  <AfterSaleEditWrap v-else></AfterSaleEditWrap>
</template>

<script setup lang="ts">
import AfterSaleEditPC from '@/views/shop/pc/afterSale/edit.vue';
import AfterSaleEditWrap from '@/views/shop/wrap/afterSale/edit.vue'
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
</script>
