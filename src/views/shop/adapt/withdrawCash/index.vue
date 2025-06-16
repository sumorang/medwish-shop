<template>
  <!-- 反馈与意见 -->
  <WithdrawCashPC v-if="appStore.winW > proxy?.$winW"></WithdrawCashPC>
  <WithdrawCashWrap v-else></WithdrawCashWrap>
</template>

<script setup lang="ts">
import WithdrawCashPC from '@/views/shop/pc/withdrawCash/index.vue';
import WithdrawCashWrap from '@/views/shop/wrap/withdrawCash/index.vue';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
//
const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
</script>
