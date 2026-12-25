<template>
  <!-- 登录页 -->
  <LoginPC v-if="appStore.winW > $winW"></LoginPC>
  <LoginWrap v-else></LoginWrap>
</template>

<script setup lang="ts">
import LoginPC from './loginPc.vue';
import LoginWrap from './loginWrap.vue'
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
</script>
