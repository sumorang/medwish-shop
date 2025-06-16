<template>
  <!-- 反馈与意见 -->
  <SuggestionsPC v-if="appStore.winW > proxy?.$winW"></SuggestionsPC>
  <SuggestionsWrap v-else></SuggestionsWrap>
</template>

<script setup lang="ts">
import SuggestionsPC from '@/views/shop/pc/suggestions/index.vue';
import SuggestionsWrap from '@/views/shop/wrap/suggestions/index.vue';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
//
const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
</script>
