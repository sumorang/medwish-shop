<template>
  <van-nav-bar
    v-if="appStore.winW <= proxy?.$winW"
    class="wrap-nav-bar"
    :class="{ 'title-left': titleLeft }"
    :title="title"
    :left-arrow="!leftBtnNo"
    @click-left="onClickLeft"
  >
    <template #right v-if="searchFlag">
      <van-icon name="search" size="18" @click="router.push({ path: '/search' })" />
    </template>
  </van-nav-bar>
  <div v-if="appStore.winW <= proxy?.$winW" class="nav-bar-placeholder"></div>
</template>

<script setup lang="ts">
const emits = defineEmits(['leftClick']);
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  searchFlag: {
    type: Boolean,
    default: false
  },
  leftUrl: {
    type: String,
    default: ''
  },
  leftBtnNo: {
    type: Boolean,
    default: false
  },
  titleLeft: {
    type: Boolean,
    default: false
  }
})

const router = useRouter();
const onClickLeft = () => {
  if(props.leftUrl) {
    if(props.leftUrl === 'false') {
      emits("leftClick")
    }else {
      router.push({ path: props.leftUrl })
    }
  }else {
    router.go(-1)
  }
}

//
const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
</script>

<style lang="scss" scoped>
.nav-bar-placeholder {
  height: 46px;
}
.van-nav-bar {
  &::after {
    display: none !important;
  }
}
:deep.wrap-nav-bar {
  position: fixed;
  z-index: 999;
  top: env(safe-area-inset-top, 0);
  left: 0;
  width: 100%;
  background: var(--theme-green);
  .van-icon {
    color: #fff;
  }
  .van-nav-bar__title {
    color: #fff;
  }
  &.title-left {
    .van-nav-bar__title {
      margin-left: 38px !important;
    }
  }
}
</style>
