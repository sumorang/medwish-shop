<!-- 面包屑 - 公共 -->
<template>
  <div class="crumbs-box">
    <el-breadcrumb separator="/">
      <el-breadcrumb-item>
        <div class="link-box" @click="router.push('/index')">Home</div>
      </el-breadcrumb-item>
      <el-breadcrumb-item>
        <div class="link-box link-look">
          {{ route?.meta?.crumbsTit }}
        </div>
      </el-breadcrumb-item>
    </el-breadcrumb>
  </div>
</template>

<script setup lang="ts">
import useUserStore from '@/store/modules/user';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
const userStore = useUserStore();
const route = useRoute();
const router = useRouter();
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
