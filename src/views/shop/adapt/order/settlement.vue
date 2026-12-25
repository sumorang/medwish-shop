<template>
  <!-- 结算页 -->
  <SettlementPC v-if="appStore.winW > $winW"></SettlementPC>
  <SettlementWrap v-else></SettlementWrap>
</template>

<script setup lang="ts">
import SettlementPC from '@/views/shop/pc/order/settlement.vue';
import SettlementWrap from '@/views/shop/wrap/order/settlement.vue';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
</script>
