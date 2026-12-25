<template>
  <!-- 文章 -->
  <SolutionPC v-if="appStore.winW > proxy?.$winW"></SolutionPC>
  <SolutionWrap v-else></SolutionWrap>
</template>

<script setup lang="ts">
import SolutionPC from '@/views/shop/pc/solution.vue';
import SolutionWrap from '@/views/shop/wrap/solution.vue'
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
</script>
