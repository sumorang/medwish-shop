<template>
  <!-- 常见问题 -->
  <FaqPC v-if="appStore.winW > proxy?.$winW"></FaqPC>
  <FaqWrap v-else></FaqWrap>
</template>

<script setup lang="ts">
import FaqPC from '@/views/shop/pc/faq/index.vue';
import FaqWrap from '@/views/shop/wrap/faq/index.vue';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
//
const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
</script>
