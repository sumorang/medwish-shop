<template>
  <!-- 优惠券 -->
  <CouponPC v-if="appStore.winW > $winW"></CouponPC>
  <CouponWrap v-else></CouponWrap>
</template>

<script setup lang="ts">
import CouponPC from '@/views/shop/pc/coupon/index.vue';
import CouponWrap from '@/views/shop/wrap/coupon/index.vue';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
</script>
