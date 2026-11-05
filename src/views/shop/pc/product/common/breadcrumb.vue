<!-- 产品页面 - 面包屑 -->
<template>
  <div class="crumbs-cont">
    <template v-if="pageFlag == 'allproduct'"></template>
    <template v-else-if="pageFlag == 'index'">
      <div class="crumbs-box">
        <el-breadcrumb separator="/">
          <el-breadcrumb-item>
            <div class="link-box" @click="router.push('/index')">Home</div>
          </el-breadcrumb-item>
          <el-breadcrumb-item>
            <div class="link-box link-look">{{ route?.query?.breadcrumbStr }}</div>
          </el-breadcrumb-item>
        </el-breadcrumb>
      </div>
    </template>
    <template v-else-if="pageFlag == 'search'">
      <div class="crumbs-box">
        <el-breadcrumb separator="/">
          <el-breadcrumb-item>
            <div class="link-box" @click="router.push('/index')">Home</div>
          </el-breadcrumb-item>
          <el-breadcrumb-item>
            <div class="link-box link-look" v-if="pageFlag == 'search'">Search results</div>
          </el-breadcrumb-item>
        </el-breadcrumb>
      </div>
    </template>
    <template v-else-if="pageFlag == 'solution'">
      <div class="crumbs-box">
        <el-breadcrumb separator="/">
          <el-breadcrumb-item>
            <div class="link-box" @click="router.push('/index')">Home</div>
          </el-breadcrumb-item>
          <el-breadcrumb-item>
            <div class="link-box" @click="router.push('/hospital-solution')">Solution</div>
          </el-breadcrumb-item>
          <el-breadcrumb-item>
            <div class="link-box link-look">Product</div>
          </el-breadcrumb-item>
        </el-breadcrumb>
      </div>
    </template>
    <template v-else-if="pageFlag == 'brand'">
      <div class="crumbs-box">
        <el-breadcrumb separator="/">
          <el-breadcrumb-item>
            <div class="link-box" @click="router.push('/index')">Home</div>
          </el-breadcrumb-item>
          <el-breadcrumb-item>
            <div class="link-box" @click="router.push('/brand')">Brand</div>
          </el-breadcrumb-item>
          <el-breadcrumb-item>
            <div class="link-box link-look">{{ route?.query?.brandname || '' }}</div>
          </el-breadcrumb-item>
        </el-breadcrumb>
      </div>
    </template>
    <template v-else>
      <div class="crumbs-box" v-if="categoryId">
        <el-breadcrumb separator="/">
          <el-breadcrumb-item>
            <div class="link-box" @click="router.push('/index')">Home</div>
          </el-breadcrumb-item>
          <el-breadcrumb-item v-for="(item, index) in categoryIdArr || []" :key="index">
            <div class="link-box link-look" v-if="index == categoryIdArr.length - 1">
              {{ appStore.navTreeObjId[item]?.label || '' }}
            </div>
            <div
              class="link-box"
              v-else
              @click="() => {
                // debugger;
                // 注意有问题，层级langCode
                let itemObj = appStore.navTreeObjId[item];
                if(itemObj?.langCode) {
                  fnCategoryClick([itemObj?.langCode], itemObj);
                } else {
                  fnNavItemClick(itemObj);
                }
              }"
            >
              {{ appStore.navTreeObjId[item]?.label || '' }}
            </div>
          </el-breadcrumb-item>
        </el-breadcrumb>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
import { useCategoryClick, useNavItemClick } from '@/composables/useCategoryClick';
const { fnCategoryClick } = useCategoryClick();
const { fnNavItemClick } = useNavItemClick();
const route = useRoute();
const router = useRouter();
const props = defineProps({
  /*
   * pageFlag: 页面标识，用于区分不同页面类型
   * 1. 分类 - 默认 - 不固定 - 层级
   * 2. 所有产品(allproduct) - 无面包屑
   * 3. 首页(index) - 不固定(路由带值breadcrumbStr)
   * 4. 搜索(search) - 固定值(Search results)
   * 5. solution - 固定值(Solution)
   * 6. brand -  品牌 - 部分固定值(Brand/...)
   */
  pageFlag: null,
  categoryId: null,
});

// 获取关联的分类 - 多个
const categoryIdArr = ref([] as any);
const fnGetCategoryArr = () => {
  if(!(props?.pageFlag == 'allproduct' || props?.pageFlag == 'index' || props?.pageFlag == 'search' || props?.pageFlag == 'solution' || props?.pageFlag == 'brand')) {
    if(props?.categoryId) {
      categoryIdArr.value = appStore.navTreeObjId[props?.categoryId || '']?.crumbsArr || [];
    }
  }
}
watch(() => props?.categoryId, () => {
  fnGetCategoryArr();
}, { deep: true, immediate: true });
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
