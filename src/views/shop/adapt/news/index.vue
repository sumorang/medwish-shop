<template>
  <!-- 文章 -->
  <NewsPC v-if="appStore.winW > proxy?.$winW"></NewsPC>
  <NewsWrap v-else></NewsWrap>
</template>

<script setup lang="ts">
import NewsPC from '@/views/shop/pc/news/index.vue';
import NewsWrap from '@/views/shop/wrap/news/index.vue'
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
</script>
