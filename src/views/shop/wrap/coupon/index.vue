<template>
  <div class="coupon">
    <NavBarView title="My Coupon"></NavBarView>
    <div class="article coupon-box">
      <CouponList></CouponList>
    </div>
  </div>
</template>

<script setup lang="ts">
import NavBarView from "@/views/common/wrap/navBar.vue";
import CouponList from "./list.vue";
</script>

<style lang="scss" scoped>
.coupon {
  min-height: calc(100vh - 50px);
  background-color: var(--theme-green);
}
</style>
