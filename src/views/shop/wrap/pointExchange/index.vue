<template>
  <div class="point-exchange-wrap">
    <NavBarView title="Points Exchange Center"></NavBarView>
    <div class="point-exchange-box">
      <ProductListView :titleShow="true" :token="userStore.token" :pointexchangeFlag="true"></ProductListView>
    </div>
  </div>
</template>

<script setup lang="ts">
import NavBarView from "@/views/common/wrap/navBar.vue";
import ProductListView from "@/views/index/list.vue";
import useUserStore from '@/store/modules/user';
const userStore = useUserStore();
</script>

<style scoped lang="scss">
.point-exchange-wrap {
  background: linear-gradient(180deg, rgba(120, 192, 113, 0.3) 0%, rgba(120, 192, 113, 0.1) 100%);
  min-height: 100vh;
  .point-exchange-box {
    padding: 12px 8px 5px 8px;
  }
}
</style>
