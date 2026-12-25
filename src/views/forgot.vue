<template>
  <!-- 忘记密码 -->
  <ForgotPC v-if="appStore.winW > $winW"></ForgotPC>
  <ForgotWrap v-else></ForgotWrap>
</template>

<script setup lang="ts">
import ForgotPC from './forgotPc.vue';
import ForgotWrap from './forgotWrap.vue'
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
</script>
