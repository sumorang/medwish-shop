<template>
  <!-- 会员等级 -->
  <GradePC v-if="appStore.winW > proxy?.$winW"></GradePC>
  <GradeWrap v-else></GradeWrap>
</template>

<script setup lang="ts">
import GradePC from '@/views/shop/pc/grade/index.vue';
import GradeWrap from '@/views/shop/wrap/grade/index.vue';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
//
const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
</script>
