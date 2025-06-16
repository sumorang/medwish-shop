<template>
  <!-- h5端尾部 -->
  <van-tabbar class="com-footer-warp" v-model="active" @change="onChange">
    <van-tabbar-item replace>
      {{ $t('common.homeText') }}
      <template #icon>
        <img v-show="active === 0" src="@/assets/images/wrap/icon/icon_home2@2x.png" />
        <img v-show="active !== 0" src="@/assets/images/wrap/icon/icon_home@2x.png" />
      </template>
    </van-tabbar-item>
    <van-tabbar-item replace :badge="cartCount || ''">
      {{ $t('common.cartText') }}
      <template #icon>
        <img v-show="active === 1" src="@/assets/images/wrap/icon/icon_cart2@2x.png" />
        <img v-show="active !== 1" src="@/assets/images/wrap/icon/icon_cart@2x.png" />
      </template>
    </van-tabbar-item>
    <van-tabbar-item replace icon="search">
      {{ $t('common.orderText') }}
      <template #icon>
        <img v-show="active === 2" src="@/assets/images/wrap/icon/icon_category2@2x.png" />
        <img v-show="active !== 2" src="@/assets/images/wrap/icon/icon_category11@2x.png" />
      </template>
    </van-tabbar-item>
    <van-tabbar-item replace icon="contact">
      {{ $t('common.meText') }}
      <template #icon>
        <img v-show="active === 3" src="@/assets/images/wrap/icon/icon_me1@2x.png" />
        <img v-show="active !== 3" src="@/assets/images/wrap/icon/icon_me@2x.png" />
      </template>
    </van-tabbar-item>
  </van-tabbar>
</template>

<script setup lang="ts">
import useUserStore from '@/store/modules/user';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
const userStore = useUserStore();
const route = useRoute();
const router = useRouter();
const cartCount = computed(() => {
  let count = '';
  if(userStore.cartCount) {
    if(Number(userStore.cartCount) > 99) {
      count = '99+';
    }else {
      count = userStore.cartCount + '';
    }
  }
  return count;
});

const active = ref(null as any);
const activeChange = () => {
  if (route.path === '/index') {
    active.value = 0;
  } else if (route.path === '/cart') {
    active.value = 1;
  } else if (route.path === '/order') {
    active.value = 2;
  } else if (route.path === '/my') {
    active.value = 3;
  } else {
    active.value = null;
  }
}
activeChange();
watch(route, (val) => {
  activeChange();
})
const onChange = (val) => {
  if (val == 0) {
    router.push({ path: '/index' })
  } else if (val == 1) {
    router.push({ path: '/cart' })
  } else if (val == 2) {
    router.push({ path: '/order' })
  } else if (val == 3) {
    router.push({ path: '/my' })
  }
}
</script>

<style scoped lang="scss">
:deep.com-footer-warp {
  z-index: 2000;
  background-color: #fff;

  i {
    font-weight: bold;
  }

  .van-tabbar-item__text {
    font-weight: bold;
  }
}
</style>
