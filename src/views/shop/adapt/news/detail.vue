<template>
  <!-- 文章 -->
  <NewsDetailPC v-if="appStore.winW > proxy?.$winW" :detailObj="detailObj"></NewsDetailPC>
  <NewsDetailWrap v-else :detailObj="detailObj"></NewsDetailWrap>
</template>

<script setup lang="ts">
import NewsDetailPC from '@/views/shop/pc/news/detail.vue';
import NewsDetailWrap from '@/views/shop/wrap/news/detail.vue';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
const props = defineProps({
  detailObj: {
    type: Object,
    default: () => {}
  },
})

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
</script>
