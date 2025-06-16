<template>
  <div class="com-left-affix">
    <!-- <el-affix target=".content-box" :offset="appStore?.winW > 1000 ? 130 : 165" class="com-left-affix"> -->
    <div class="left-affix-box">
      <h5 class="font-size-18 font-line-1-3 font-weight-600 padding-more">User Center</h5>
      <div class="font-size-14 font-line-1-3 left-nav-ul" v-for="item in navHierarchyList" :key="item?.index">
        <div class="title-text font-weight-600">{{ item?.name || '' }}</div>
        <div
          class="font-size-14 font-line-1-3 left-nav-li"
          :class="itemTwo?.value == navActive ? 'active' : ''"
          v-for="itemTwo in item?.children || []"
          :key="itemTwo?.index"
          @click="fnNavItemClick(itemTwo)"
        >
          {{ itemTwo?.name || '' }}
        </div>
      </div>
    </div>
    <!-- </el-affix> -->
  </div>
</template>

<script setup lang="ts">
import useUserStore from '@/store/modules/user';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
const userStore = useUserStore();
const router = useRouter();
const props = defineProps({
  navActive: {
    type: Number,
    default: 0
  }
})
//
const navHierarchyList = ref([
  {
    name: 'Account Information',
    index: 1,
    children: [
      {
        name: 'Base Information',
        index: 11,
        value: 5,
        routerStr: "/my-info-edit"
      },
      {
        name: 'Address Management',
        index: 12,
        value: 4,
        routerStr: "/address-edit"
      },
    ]
  },
  {
    name: 'Order Center',
    index: 2,
    children: [
      {
        name: 'My Orders',
        index: 21,
        value: 1,
        routerStr: "/order"
      },
      {
        name: 'After Sales',
        index: 22,
        value: 2,
        routerStr: "/after-sale"
      }
    ]
  },
  {
    name: 'My Coupons',
    index: 7,
    children: [
      {
        name: 'My Coupons',
        index: 71,
        value: 6,
        routerStr: "/coupon"
      }
    ]
  },
  {
    name: 'Membership and Points',
    index: 3,
    children: [
      {
        name: 'Membership Level',
        index: 31,
        value: 7,
        routerStr: "/grade"
      },
      {
        name: 'Points Details',
        index: 32,
        value: 11,
        routerStr: "/pointsdetails"
      },
      {
        name: 'Invite for Rewards',
        index: 33,
        value: 12,
        routerStr: "/invite-for-rewards"
      }
    ]
  },
  {
    name: 'Points Exchange Center',
    index: 4,
    children: [
      {
        name: 'Points Exchange Center',
        index: 41,
        value: 10,
        routerStr: "/pointexchange"
      }
    ]
  },
  {
    name: 'My Favourite',
    index: 5,
    children: [
      {
        name: 'My Favourite',
        index: 51,
        value: 3,
        routerStr: "/my"
      }
    ]
  },
  {
    name: 'Customer Service & Help',
    index: 6,
    children: [
      {
        name: 'FAQ',
        index: 61,
        value: 8,
        routerStr: "/faq-issue"
      },
      {
        name: 'Feedback & Suggestions',
        index: 62,
        value: 9,
        routerStr: "/suggestions"
      }
    ]
  }
] as any);
const fnNavItemClick = (item: any) => {
  if(item?.routerStr) router.push(item?.routerStr);
}
// 订单
const orderAllCount = computed(() => {
  let count = '';
  if(userStore.orderAllCount) {
    if(Number(userStore.orderAllCount) > 99) {
      count = '99+';
    }else {
      count = userStore.orderAllCount + '';
    }
  }
  return count;
});
// 售后
const afterSaleCount = computed(() => {
  let count = '';
  if(userStore.afterSaleCount) {
    if(Number(userStore.afterSaleCount) > 99) {
      count = '99+';
    }else {
      count = userStore.afterSaleCount + '';
    }
  }
  return count;
});
// 收藏
const collectCount = computed(() => {
  let count = '';
  if(userStore.collectCount) {
    if(Number(userStore.collectCount) > 99) {
      count = '99+';
    }else {
      count = userStore.collectCount + '';
    }
  }
  return count;
});
</script>

<style lang="scss" scoped>
.padding-more {
  padding: 5px 15px;
}
.com-left-affix {
  width: 100% !important;
}
.left-affix-box {
  padding: 10px 15px 0;
  background-color: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}
.left-nav-ul {
  border-top: 1px solid rgb(221, 221, 221);
  padding: 10px 15px;
  .title-text {
    cursor: pointer;
    padding: 5px 0;
  }
}
.left-nav-li {
  cursor: pointer;
  padding: 5px 5px;
  &.active {
    color: var(--theme-green);
  }
}
.left-nav-box {
  .left-nav-item {
    cursor: pointer;
    box-sizing: border-box;
    padding: 12px 16px;
    padding-right: 45px;
    border-bottom: 1px solid #dddddd;
    box-sizing: content-box;
    height: 24px;
    line-height: 24px;
    font-weight: 500;
    font-size: 14px;
    color: #666666;
    text-align: left;
    position: relative;
    i {
      position: absolute;
      right: 12px;
      top: 16px;
      font-size: 18px;
      color: #666666;
    }
    &:hover {
      font-size: 18px;
    }
    &.active {
      color: #1890FF;
    }
  }
}
</style>
