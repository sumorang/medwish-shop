<template>
  <!-- 地址编辑页面 -->
  <AddressEditPC v-if="appStore.winW > $winW"></AddressEditPC>
  <AddressEditWrap v-else></AddressEditWrap>
</template>

<script setup lang="ts">
import AddressEditPC from '@/views/shop/pc/address/edit.vue';
import AddressEditWrap from '@/views/shop/wrap/address/edit.vue'
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
</script>
