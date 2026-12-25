<template>
  <!-- 注册页 -->
  <RegisterPC v-if="appStore.winW > proxy?.$winW"></RegisterPC>
  <RegisterWrap v-else></RegisterWrap>
</template>

<script setup lang="ts">
import RegisterPC from './registerPc.vue';
import RegisterWrap from './registerWrap.vue'
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
</script>
