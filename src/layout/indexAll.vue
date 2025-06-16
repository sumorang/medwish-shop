<template>
  <!-- 所有路由公共页面 -->
  <router-view />
  <!-- 公共弹框 - 必要时可作为二级弹框使用 -->
  <el-dialog
    v-model="dialogComStore.dialogVisible"
    :title="dialogComStore.dialogTitle || ' '"
    :class="dialogComStore.dialogClass || ''"
    :width="dialogComStore.dialogWidth || '900px'"
    :before-close="dialogComStore.closeDialog"
    @close="dialogComStore.closeDialog"
    @closed="dialogComStore.closedDialog"
    left
    append-to-body
    :close-icon="(dialogComStore?.dialogClass?.indexOf('com-dialog-pull') !== -1 && appStore?.winW <= $winW) ? 'ArrowLeftBold' : ''"
  >
    <router-view :name="dialogComStore?.dialogRouter" />
  </el-dialog>
  <!-- 常用弹框 -->
  <el-dialog
    v-model="dialogStore.dialogVisible"
    :title="dialogStore.dialogTitle || ' '"
    :class="dialogStore.dialogClass || ''"
    :width="dialogStore.dialogWidth || '900px'"
    :before-close="dialogStore.closeDialog"
    @close="dialogStore.closeDialog"
    @closed="dialogStore.closedDialog"
    left
    append-to-body
    :close-icon="(dialogStore?.dialogClass?.indexOf('com-dialog-pull') !== -1 && appStore?.winW <= $winW) ? 'ArrowLeftBold' : ''"
  >
    <router-view :name="dialogStore?.dialogRouter" />
  </el-dialog>
</template>

<script setup lang="ts">
import useAppStore from '@/store/modules/app';
import useDialogStore from '@/store/modules/dialog';
import useDialogComStore from '@/store/modules/dialogCom';
const appStore = useAppStore();
const dialogStore = useDialogStore();
const dialogComStore = useDialogComStore();
</script>
