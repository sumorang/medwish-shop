<template>
  <div class="page-section">
    <div class="card" style="border-left: 4px solid #ff9800;">
      <strong>Important:</strong> Your honest rating determines the engineer's service fee.
      <ul style="font-size:13px; color:#666; margin:5px 0 0 20px;">
        <li>4-5 Stars: Full resolution & great service</li>
        <li>3 Stars: Attitude Issue (80%)</li>
        <li>2 Stars: Partial Fix (40%)</li>
        <li>1 Star: Unresolved (0%)</li>
      </ul>
    </div>

    <div class="card">
      <div>
        <div style="margin-bottom:10px; font-weight:500;">Service Quality Score:</div>
        <div class="rating-group">
          <el-rate v-model="rateVal" />
          <div class="rate-des">
            <p v-show="rateVal == 4 || rateVal == 5">4-5 Stars: Full resolution & great service</p>
            <p v-show="rateVal == 3">3 Stars: Attitude Issue (80%)</p>
            <p v-show="rateVal == 2">2 Stars: Partial Fix (40%)</p>
            <p v-show="rateVal == 1">1 Star: Unresolved (0%)</p>
          </div>
        </div>
        <div class="salary-impact" style="margin-top: 5px;">Please select a rating to see settlement details.</div>
      </div>
      <div style="margin-top:10px;">
        <el-input v-model="desVal" style="width: 100%" :rows="4" type="textarea" placeholder="Describe your experience..." />
      </div>
    </div>

    <!-- 按钮 -->
    <div class="order-list-btn" style="margin-top: 12px;">
      <div class="btn-div transition-3 btn-item" @click.stop="fnSubmit()">submit</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast, Dialog } from "vant";
import { useI18n } from 'vue-i18n';
import { getCpshOrderEdit } from '@/api/shop/common';
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
import useDialogStore from '@/store/modules/dialog';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const dialogStore = useDialogStore();
const route = useRoute();
const router = useRouter();
const mainId = computed(() => {
  return dialogStore?.dialogPares?.id || '';
});

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

const rateVal = ref(5 as any);
const desVal = ref('' as any);

// 提交
const fnSubmit = async() => {
  if(!mainId.value) return;
  Toast.loading({
    className: 'hierarchy',
    duration: 0,
    forbidClick: true,
    // message: "loading...",
  });
  await getCpshOrderEdit({
    id: mainId.value,
    pinfen: rateVal.value || 1,
    pinfenDsc: desVal.value || '',
  }).then(res => {
    Toast.clear();
    Toast({
      className: 'hierarchy',
      type: 'success',
      message: proxy?.$commonTitObj?.common?.successOperationText || ''
    });
    proxy.mittBus.emit('fnResAftersale');
    dialogStore?.closeDialog();
  }).catch(() => {
    Toast.clear();
  })
}
</script>

<style lang="scss" scoped>
/* 通用卡片样式 */
.card {
  background: #fff;
  border-radius: 4px;
  padding: 25px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
.card-header {
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid #eee;
  padding-bottom: 15px;
  margin-bottom: 20px;
}
.card-title {
  font-size: 16px;
  font-weight: bold;
  color: var(--text-dark);
}
.order-info {
  color: var(--text-light);
  font-size: 13px;
}
.rate-des {
  p {
    font-size: 12px;
    line-height: 1.3;
    color: var(--theme-green);
  }
}
.order-list-btn {
  text-align: right;
  font-size: 0;
  .btn-item {
    cursor: pointer;
    vertical-align: top;
    min-width: 124px;
    min-height: 42px;
    box-sizing: border-box;
    padding: 6px;
    background: rgba(0,128,22,0.1);
    font-size: 12px;
    color: #008016;
    line-height: 14px;
    text-align: center;
    display: inline-flex;
    justify-content: center;
    align-items: center;
    margin-right: 12px;
    margin-bottom: 12px;
    i {
      font-size: 12px;
      margin-right: 3px;
    }
    &.uploader {
      padding: 0;
      .btn-uploader {
        cursor: pointer;
        vertical-align: top;
        min-width: 124px;
        min-height: 42px;
        box-sizing: border-box;
        padding: 6px;
      }
    }
    &:hover {
      font-size: 14px;
    }
  }
  .btn-div {
    display: inline-flex;
    vertical-align: top;
    &:last-child {
      .btn-item,
      &.btn-item {
        background-color: var(--theme-green);
        color: #fff;
      }
    }
  }
}
@media (max-width: $winW) {
  .page-section {
    box-sizing: border-box;
    padding: 20px;
  }
  .order-list-btn {
    .btn-div {
      width: 100%;
    }
  }
}
</style>
