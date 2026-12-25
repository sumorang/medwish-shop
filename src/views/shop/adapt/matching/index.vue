<template>
  <!-- list匹配 -->
  <MatchingPC v-if="appStore.winW > $winW"></MatchingPC>
  <MatchingWrap v-else></MatchingWrap>
</template>

<script setup lang="ts">
import MatchingPC from '@/views/shop/pc/matching/index.vue';
import MatchingWrap from '@/views/shop/wrap/matching/index.vue'
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
</script>
