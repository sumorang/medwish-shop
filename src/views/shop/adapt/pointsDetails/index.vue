<template>
  <!-- 积分明细 -->
  <PointsDetailsPC v-if="appStore.winW > proxy?.$winW"></PointsDetailsPC>
  <PointsDetailsWrap v-else></PointsDetailsWrap>
</template>

<script setup lang="ts">
import PointsDetailsPC from '@/views/shop/pc/pointsDetails/index.vue';
import PointsDetailsWrap from '@/views/shop/wrap/pointsDetails/index.vue';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
//
const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
</script>
