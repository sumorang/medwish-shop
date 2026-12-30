<template>
  <!-- 动态路由判断页面：根据 url 判断渲染产品列表页还是产品详情页，url 保持不变 -->
  <div v-if="!initedFlag"></div>
  <ProductList v-else-if="pageType === 'list'" :listObj="listObj" :key="'list-' + route?.path + listObj?.typeId"></ProductList>
  <ProductDetail v-else-if="pageType === 'detail'" :detailObj="detailObj" :key="'detail-' + route?.path + detailObj?.id"></ProductDetail>
  <el-empty v-else description="Item unavailable. Contact support for details." />
</template>

<script setup lang="ts">
import { getNavUrl, getNavUrlDetail, getProductDetail } from '@/api/shop/common';
import { removeEmptyValues, fnGetSlug } from '@/utils/index';
import ProductList from '@/views/shop/adapt/product/index.vue';
import ProductDetail from '@/views/shop/adapt/product/detail.vue';
import productObj from "@/api/product.json";
const productData = JSON.parse(JSON.stringify(productObj));
import { useProductDetailClick } from '@/composables/useProductDetailPageturns';
const { fnProductDetailClick } = useProductDetailClick();

const route = useRoute();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

// 获取 url
const fnGetSegments = () => {
  let arr = (route?.path || '').split('/');
  arr = removeEmptyValues(arr);
  let newArr = (arr || []).map((item: any) => fnGetSlug(decodeURIComponent(item)));
  newArr = removeEmptyValues(newArr);
  return newArr || [];
};

const initedFlag = ref(false); // 是否已完成首次解析
const pageType = ref(''); // list-产品列表页 detail-产品详情页 error-错误页
const listObj = ref({} as any);
const detailObj = ref({} as any);

// 解析路径：判断是列表页还是详情页
const fnResolve = async () => {
  const segments = fnGetSegments();
  if (!segments.length) {
    pageType.value = 'error';
    initedFlag.value = true;
    return;
  }
  /* 判断是否为列表页面 */
  const listRes = await getNavUrl({ langCode: segments[segments.length - 1] });
  if(listRes?.data?.typeId) { // 接口匹配
    listObj.value = { ...(listRes?.data || {}), typeId: listRes?.data?.typeId };
    proxy.mittBus.emit('fnNavOneAct', listObj.value); // 传值给导航高亮
    pageType.value = 'list';
    initedFlag.value = true;
    return;
  }
  /* 判断是否为详情页面 */
  const detailRes = await getNavUrlDetail({ model: segments[segments.length - 1] });
  if(detailRes?.data?.id) {
    detailObj.value = { ...(detailRes?.data || {}), id: detailRes?.data?.id };
    pageType.value = 'detail';
    initedFlag.value = true;
    return;
  }
  if(productData[segments[segments.length - 1] || '']) { // 兼容旧版路由
    const detailResOld = await getProductDetail(productData[segments[segments.length - 1] || '']);
    fnProductDetailClick({
      ...detailResOld?.data || {},
      id: productData[segments[segments.length - 1] || ''],
      productId: productData[segments[segments.length - 1] || ''],
      replaceFlag: true,
    });
    detailObj.value = { ...(detailResOld?.data || {}), id: productData[segments[segments.length - 1] || ''] };
    pageType.value = 'detail';
    initedFlag.value = true;
    return;
  }
  //
  pageType.value = 'error';
  initedFlag.value = true;
};

watch(() => route?.path, () => fnResolve(), { immediate: true });
</script>
