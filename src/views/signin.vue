<template>
  <!-- 注册页 -->
  <SigninPC v-if="appStore.winW > $winW"></SigninPC>
  <SigninWrap v-else></SigninWrap>
</template>

<script setup lang="ts">
import SigninPC from './signinPc.vue';
import SigninWrap from './signinWrap.vue'
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
</script>
