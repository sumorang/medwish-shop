<!-- 面包屑 - 产品 -->
<template>
  <div class="crumbs-box">
    <el-breadcrumb separator="/">
      <el-breadcrumb-item>
        <div class="link-box" @click="router.push('/index')">Home</div>
      </el-breadcrumb-item>
      <el-breadcrumb-item v-for="(item, index) in crumbsList || []" :key="item?.id">
        <div class="link-box link-look" v-if="index == crumbsList.length - 1">{{ item?.label || '' }}</div>
        <div class="link-box" v-else @click="fnRouterPush(item)">{{ item?.label || '' }}</div>
      </el-breadcrumb-item>
    </el-breadcrumb>
  </div>
</template>

<script setup lang="ts">
import { trackCategoryClick } from '@/utils/track';
import useUserStore from '@/store/modules/user';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
const userStore = useUserStore();
const route = useRoute();
const router = useRouter();
const props = defineProps({
  crumbsStr: {
    type: null,
    default: ""
  },
  detailTitStr: { // 详情显示
    type: String,
    default: ""
  }
});
watch(() => props.crumbsStr, (val) => {
  fnGetCrumbsList();
}, { deep: true });
//
const crumbsList = ref([] as any);
const fnGetCrumbsList = () => {
  if(props?.crumbsStr) {
    let crumbsArr = props?.crumbsStr.split(',');
    if(crumbsArr && crumbsArr.length > 0) {
      let arr = [] as any, listAll = appStore?.navTreeList || [];
      crumbsArr.forEach(item => {
        let obj = listAll.find(i => i?.id == item) || {};
        if(obj?.id) arr.push(obj);
        listAll = obj?.children || [];
      });
      // 详情
      if(props?.detailTitStr) arr.push({ label: props?.detailTitStr })
      crumbsList.value = arr || [];
    }
  }
}
fnGetCrumbsList();
//
const fnRouterPush = (item: any) => {
  let ids = item?.id + '';
  ids = fnArrDispose(item?.children, ids);
  let crumbsStr = '';
  if(props?.crumbsStr) {
    crumbsStr = props?.crumbsStr.split(item?.id)[0];
  }
  trackCategoryClick(item?.id || '', ids || ''); // 埋点 - 大分类点击
  router.push({
    path: '/product',
    query: {
      id: ids,
      titleName: item?.label || '',
      crumbs: props?.crumbsStr ? (crumbsStr + item?.id) : ''
    }
  })
}
const fnArrDispose = (arr: any, ids: string) => {
  if(arr && arr.length > 0) {
    arr.forEach(item => {
      if(item?.id) ids += ',' + item?.id;
      if(item?.children && Array.isArray(item?.children)) ids = fnArrDispose(item?.children, ids);
    });
    return ids;
  }
  return ids;
};
</script>

<style lang="scss" scoped>
.crumbs-box {
  width: 1200px;
  margin: 0 auto;
  max-width: 96%;
  padding-top: 23px;
}
.link-box {
  cursor: pointer;
  text-transform: capitalize;
  &:hover {
    color: var(--theme-green);
  }
  &.link-look {
    color: var(--theme-green);
  }
}
.el-breadcrumb__item {
  margin-bottom: 3px;
}
@media (max-width: $winW) {
  .crumbs-box {
    padding-bottom: 17px;
    padding-top: 0;
    width: 100%;
    max-width: 100%;
  }
  .el-breadcrumb {
    font-size: 12px;
  }
}
</style>
