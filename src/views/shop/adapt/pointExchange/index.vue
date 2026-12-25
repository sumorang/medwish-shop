<template>
  <!-- 积分兑换 -->
  <PointExchangePC v-if="appStore.winW > proxy?.$winW"></PointExchangePC>
  <PointExchangeWrap v-else></PointExchangeWrap>
</template>

<script setup lang="ts">
import PointExchangePC from '@/views/shop/pc/pointExchange/index.vue';
import PointExchangeWrap from '@/views/shop/wrap/pointExchange/index.vue';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
//
const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
</script>
