<!-- 产品页面 - 面包屑 -->
<template>
  <div class="crumbs-cont">
    <!-- 1. 分类 -->
    <!-- 2. 所有产品 - 无面包屑 -->
    <!-- 3. 搜索 - 固定值 -->
    <!-- 4. solution - 固定值 -->
    <!-- 5. 品牌 - 部分固定值 -->
    <template v-if="pageFlag == 'brand'">
      <div class="crumbs-box">
        <el-breadcrumb separator="/">
          <el-breadcrumb-item>
            <div class="link-box" @click="router.push('/index')">Home</div>
          </el-breadcrumb-item>
          <el-breadcrumb-item>
            <div class="link-box" @click="router.push('/brand')">brand</div>
          </el-breadcrumb-item>
          <el-breadcrumb-item>
            <div class="link-box link-look">{{ route?.query?.brandname || brandObj?.name || '' }}</div>
          </el-breadcrumb-item>
        </el-breadcrumb>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const router = useRouter();
const props = defineProps({
  /*
   * pageFlag: 页面标识，用于区分不同页面类型
   * 1. 分类 - 默认
   * 2. 所有产品 - 无面包屑
   * 3. 搜索 - 固定值
   * 4. solution - 固定值
   * 5. brand -  品牌 - 部分固定值
   */
  pageFlag: {
    type: String,
    default: () => ''
  },
})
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
