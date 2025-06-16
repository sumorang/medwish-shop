<template>
  <!-- 每日签到 -->
  <DailyCheckInPC v-if="appStore.winW > proxy?.$winW"></DailyCheckInPC>
  <DailyCheckInWrap v-else></DailyCheckInWrap>
</template>

<script setup lang="ts">
import DailyCheckInPC from '@/views/shop/pc/dailyCheckIn/index.vue';
import DailyCheckInWrap from '@/views/shop/wrap/dailyCheckIn/index.vue';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
//
const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
</script>
