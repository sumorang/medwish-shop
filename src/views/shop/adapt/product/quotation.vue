<template>
  <!-- quotation编辑页面 - 弹框 -->
  <QuotationEditPC v-if="appStore.winW > $winW"></QuotationEditPC>
  <QuotationEditWrap v-else></QuotationEditWrap>
</template>

<script setup lang="ts">
import QuotationEditPC from '@/views/shop/pc/product/quotation.vue';
import QuotationEditWrap from '@/views/shop/wrap/product/quotation.vue'
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
</script>
