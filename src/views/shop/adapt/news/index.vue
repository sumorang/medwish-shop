<template>
  <!-- 文章 -->
  <NewsPC v-if="appStore.winW > proxy?.$winW" :listObj="listObj"></NewsPC>
  <NewsWrap v-else :listObj="listObj"></NewsWrap>
</template>

<script setup lang="ts">
import NewsPC from '@/views/shop/pc/news/index.vue';
import NewsWrap from '@/views/shop/wrap/news/index.vue'
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
const props = defineProps({
  listObj: {
    type: Object,
    default: () => {}
  },
})

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
</script>
