<template>
  <!-- 个人信息编辑页面 -->
  <MyEditPC v-if="appStore.winW > $winW"></MyEditPC>
  <MyEditWrap v-else></MyEditWrap>
</template>

<script setup lang="ts">
import MyEditPC from '@/views/shop/pc/my/edit.vue';
import MyEditWrap from '@/views/shop/wrap/my/edit.vue'
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
</script>
