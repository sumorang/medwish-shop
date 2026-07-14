<template>
  <div class="order">
    <NavBarView :title="$t('orderList.titleNavStr')"></NavBarView>
    <div class="tabs-box">
      <van-tabs v-model:active="tabActive" :swipe-threshold="4" color="#008016">
        <template v-for="item in tabList" :key="item.value">
          <van-tab v-if="tabShowList.indexOf(item.value) !== -1" :title="item.label" :name="item.value"></van-tab>
        </template>
      </van-tabs>
    </div>
    <div class="article order-box">
      <OrderList :tabActive="tabActive" :statusList="tabList"></OrderList>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import NavBarView from "@/views/common/wrap/navBar.vue";
import OrderList from "./list.vue";
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const route = useRoute();
//
const { proxy } = getCurrentInstance() as any;
const { shop_order_status } = toRefs<any>(proxy?.useDict("shop_order_status"));
// tab数据 - 假数据
const tabActive = ref(route.query?.tabFlag ? (route.query?.tabFlag + '') : '0');
const tabShowList = ['0', '1', '2', '3', '5', '6'];
const tabList = computed(() => {
  let arr = [
    {
      label: 'All orders',
      value: '0'
    },
    ...shop_order_status.value
  ];
  return arr;
});
</script>

<style lang="scss" scoped>
:deep.tabs-box {
  border-bottom: 1px solid #DDDDDD;
  position: fixed;
  z-index: 1;
  // top: 46px;
  top: calc(env(safe-area-inset-top, 0) + 46px);
  left: 0;
  width: 100%;
  background-color: #fff;
  .van-tab__text {
    text-transform: capitalize !important;
  }
}

.order-box {
  box-sizing: border-box;
  padding: 0 21px;
  padding-top: 45px;
}
</style>
