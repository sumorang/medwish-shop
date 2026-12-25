<template>
  <!-- 我的收藏 -->
  <MyCollectPC v-if="appStore.winW > $winW"></MyCollectPC>
  <MyCollectWrap v-else></MyCollectWrap>
</template>

<script setup lang="ts">
import MyCollectPC from '@/views/shop/pc/my/index.vue';
import MyCollectWrap from '@/views/shop/wrap/my/index.vue'
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
</script>
