<template>
  <!-- 邀请注册 -->
  <InviteForRewardsPC v-if="appStore.winW > proxy?.$winW"></InviteForRewardsPC>
  <InviteForRewardsWrap v-else></InviteForRewardsWrap>
</template>

<script setup lang="ts">
import InviteForRewardsPC from '@/views/shop/pc/inviteForRewards/index.vue';
import InviteForRewardsWrap from '@/views/shop/wrap/inviteForRewards/index.vue';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
//
const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
</script>
