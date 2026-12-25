<template>
  <!-- 商品列表 -->
  <ProductPC v-if="appStore.winW > proxy?.$winW" :listObj="listObj"></ProductPC>
  <ProductWrap v-else :listObj="listObj"></ProductWrap>
</template>

<script setup lang="ts">
import ProductPC from '@/views/shop/pc/product/index.vue';
import ProductWrap from '@/views/shop/wrap/product/index.vue';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
const props = defineProps({
  listObj: {
    type: Object,
    default: () => {}
  },
})

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
</script>
