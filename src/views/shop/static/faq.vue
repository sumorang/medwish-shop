<template>
  <!-- 常见问题 -->
  <div class="faq-content">
    <!-- accordion -->
    <el-collapse v-model="collapseActive">
      <el-collapse-item title="Do you have catalog?" name="1">
        <div>
          You can click this
          <el-link
            href="https://medwish.oss-us-west-1.aliyuncs.com/2026/06/03/ed2951de69f0431187093f76e8b7938d.pdf"
            target="_blank"
            type="primary"
            :underline="false"
            style="margin-left: 5px;margin-top: -2px;color: var(--theme-green);"
          >
            catalog
          </el-link>
        </div>
      </el-collapse-item>
      <el-collapse-item title="Do you have certificate?" name="2">
        <div>Operation feedback: enable the users to clearly perceive their operations by style updates and interactive effects;</div>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script lang="ts" setup>
const collapseActive = ref(['1', '2'] as any);
</script>

<style lang="scss" scoped>
:deep.faq-content {
  border-radius: 8px;
  overflow: hidden;
  background-color: #fff;
  box-sizing: border-box;
  padding: 0 20px;
  .el-collapse {
    border: 0;
  }
  .el-collapse-item__header {
    font-size: 15px !important;
    font-weight: 600 !important;
  }
}
</style>
