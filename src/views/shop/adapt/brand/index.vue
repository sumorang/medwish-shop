<template>
  <!-- 购物车 -->
  <BrandPC v-if="appStore.winW > $winW"></BrandPC>
  <BrandWrap v-else></BrandWrap>
</template>

<script setup lang="ts">
import BrandPC from '@/views/shop/pc/brand/index.vue';
import BrandWrap from '@/views/shop/wrap/brand/index.vue';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
</script>
