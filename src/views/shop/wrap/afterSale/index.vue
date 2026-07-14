<template>
  <div class="order">
    <NavBarView title="After-sales Feedback"></NavBarView>
    <div class="tabs-box">
      <van-tabs v-model:active="tabActive" :swipe-threshold="4" color="#008016">
        <van-tab :title="item.dictLabel" :name="item.dictValue" v-for="item in tabListShow" :key="item.dictValue"></van-tab>
      </van-tabs>
    </div>
    <div class="article order-box">
      <OrderList :tabActive="tabActive" :statusList="dictObj['shop_after_sale_status']"></OrderList>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { getDicts } from '@/api/system/dict/data';
import NavBarView from "@/views/common/wrap/navBar.vue";
import OrderList from "./list.vue";
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const route = useRoute();
// tab数据
const tabActive = ref(route.query?.tabFlag ? (route.query?.tabFlag + '') : 'All');
const tabListShow = ref([] as any);
// 获取字典数据
const dictObj = ref({} as any)
const fnGetDictsList = (tag: string) => {
  getDicts(tag).then(res => {
    dictObj.value[tag] = res.data || [];
    if(tag === 'shop_after_sale_status') {
      tabListShow.value = res.data || [];
      tabListShow.value?.unshift({
        dictLabel: "All",
        dictValue: "All"
      });
    }
  })
}
fnGetDictsList('shop_after_sale_status');
</script>

<style lang="scss" scoped>
.tabs-box {
  border-bottom: 1px solid #DDDDDD;
  position: fixed;
  z-index: 1;
  top: calc(env(safe-area-inset-top, 0) + 46px);
  // top: 46px;
  left: 0;
  width: 100%;
  background-color: #fff;
}

.order-box {
  box-sizing: border-box;
  padding: 0 21px;
  padding-top: 45px;
}
</style>
