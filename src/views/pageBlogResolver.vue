<template>
  <!-- 动态路由判断页面：根据 url 判断渲染文章列表页还是文章详情页，url 保持不变 -->
  <div v-if="!initedFlag"></div>
  <NewsList v-else-if="pageType === 'list'" :listObj="listObj" :key="'list-' + route?.path + listObj?.typeId"></NewsList>
  <NewsDetail v-else-if="pageType === 'detail'" :detailObj="detailObj" :key="'detail-' + route?.path + detailObj?.id"></NewsDetail>
  <el-empty v-else description="Article unavailable. Contact support for details." />
</template>

<script setup lang="ts">
import { getCategorynewsList, getNewsUrlDetail, getNewsDetail } from '@/api/shop/common';
import { removeEmptyValues, fnGetSlug } from '@/utils/index';
import NewsList from '@/views/shop/adapt/news/index.vue';
import NewsDetail from '@/views/shop/adapt/news/detail.vue';
import blogObj from "@/api/blog.json";
const blogData = JSON.parse(JSON.stringify(blogObj));
import { useNewsDetailClick } from '@/composables/useNewDetailPageturns';
const { fnNewsDetailClick } = useNewsDetailClick();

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
const pageType = ref(''); // list-文章列表页 detail-文章详情页 error-错误页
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
  const listRes = await getCategorynewsList();
  // 根据 url 最后一段匹配分类（含二级 children）：若等于某一级的 langCode，则取该级数据
  let matchedCategory: any = null;
  for (const item of listRes?.data || []) {
    if (item?.langCode === segments[segments.length - 1]) {
      matchedCategory = item;
      break;
    }
    const child = (item?.children || []).find((c: any) => c?.langCode === segments[segments.length - 1]);
    if (child) {
      matchedCategory = child;
      break;
    }
  }
  if(matchedCategory?.id) {
    listObj.value = { ...(matchedCategory || {}) };
    pageType.value = 'list';
    initedFlag.value = true;
    return;
  }
  /* 判断是否为详情页面 */
  const detailRes = await getNewsUrlDetail({ langCode: segments[segments.length - 1] });
  if(detailRes?.data?.articleId || detailRes?.data?.id) {
    detailObj.value = { ...(detailRes?.data || {}), id: detailRes?.data?.articleId || detailRes?.data?.id };
    pageType.value = 'detail';
    initedFlag.value = true;
    return;
  }
  if(blogData[segments[segments.length - 1] || '']) { // 兼容旧版路由
    const detailResOld = await getNewsDetail(blogData[segments[segments.length - 1] || '']);
    fnNewsDetailClick({
      ...detailResOld?.data || {},
      id: blogData[segments[segments.length - 1] || ''],
      articleId: blogData[segments[segments.length - 1] || ''],
      replaceFlag: true,
    });
    detailObj.value = { ...(detailResOld?.data || {}), id: blogData[segments[segments.length - 1] || ''] };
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
