<template>
  <!-- 银行账户信息编辑页面 -->
  <BankListEditPC v-if="appStore.winW > $winW"></BankListEditPC>
  <BankListEditWrap v-else></BankListEditWrap>
</template>

<script setup lang="ts">
import BankListEditPC from '@/views/shop/pc/bankList/edit.vue';
import BankListEditWrap from '@/views/shop/wrap/bankList/edit.vue'
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
</script>
