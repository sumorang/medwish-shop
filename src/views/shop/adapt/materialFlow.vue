<template>
  <!-- 物流信息 - 弹框 -->
  <!-- <div v-if="appStore.winW > $winW" style="font-size: 14px;line-height: 2;color: #000;">
    BANK INFORMATION<br />Bank Name: Agricultural Bank of China, Suzhou Branch<br />Address: 17-18/F, 21 Shishan Road, Suzhou, China<br />Account No.: 10525814040047938<br />SWIFT Bic: ABOCCNBJ103<br />Beneficiary: Jiangsu Medwish.com Network Technology Co., Ltd <br />
  </div>
  <div class="com-price-popup-box" v-else style="min-height: 68vh;">
    <div class="popup-title" v-if="dialogStore?.dialogTitle || popupTitle">{{ dialogStore?.dialogTitle || popupTitle }}</div>
    <div class="com-price-popup-cont">
      <div style="padding: 10px 0;font-size: 12px;line-height: 1.6;color: #000;">
        BANK INFORMATION<br />Bank Name: Agricultural Bank of China, Suzhou Branch<br />Address: 17-18/F, 21 Shishan Road, Suzhou, China<br />Account No.: 10525814040047938<br />SWIFT Bic: ABOCCNBJ103<br />Beneficiary: Jiangsu Medwish.com Network Technology Co., Ltd <br />
      </div>
    </div>
    <div class="btn-box com-price-popup-btn">
      <van-button class="com-van-btn" round style="width: 100%;" type="primary" size="small" @click="dialogStore?.closeDialog">
        {{ proxy?.$commonTitObj?.common?.confirmText || '' }}
      </van-button>
    </div>
  </div> -->
  <div class="timeline-box" v-if="appStore.winW > proxy?.$winW">
    <el-timeline style="max-width: 600px" v-if="activities && activities.length > 0">
      <el-timeline-item
        v-for="(activity, index) in activities"
        :key="index"
        type="primary"
        :color="index === 0 ? '#008016' : '#e4e7ed'"
        :class="index === 0 ? 'main-green' : ''"
        icon="Remove"
        size="large"
        :timestamp="activity.dvyDetail"
      >
        <div :class="{ 'green': index === 0, 'gray': index === activities.length - 1 }">
          <span class="status-box" v-if="index === 0">Latest Shipment Status</span>
          <span>{{ activity.dvyDate }}</span>
        </div>
      </el-timeline-item>
    </el-timeline>
  </div>
  <div class="com-price-popup-box" v-else style="min-height: 68vh;">
    <div class="popup-title">Logistics Progress Tracking</div>
    <div class="com-price-popup-cont timeline-box" style="box-sizing: border-box; padding-top: 30px; padding-left: 20px;">
      <el-timeline style="max-width: calc(68vh - 130px)" v-if="activities && activities.length > 0">
        <el-timeline-item
          v-for="(activity, index) in activities"
          :key="index"
          type="primary"
          :color="index === 0 ? '#008016' : '#e4e7ed'"
          :class="index === 0 ? 'main-green' : ''"
          icon="Remove"
          size="large"
          :timestamp="activity.dvyDetail"
        >
          <div :class="{ 'green': index === 0, 'gray': index === activities.length - 1 }">
            <span class="status-box" v-if="index === 0">Latest Shipment Status</span>
            <span>{{ activity.dvyDate }}</span>
          </div>
        </el-timeline-item>
      </el-timeline>
    </div>
    <div class="btn-box com-price-popup-btn">
      <van-button class="com-van-btn" round style="width: 100%;" type="primary" size="small" @click="emit('fnCloseDialog')">
        {{ proxy?.$commonTitObj?.common?.confirmText || '' }}
      </van-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import useUserStore from '@/store/modules/user';
import useAppStore from '@/store/modules/app';
import useDialogStore from '@/store/modules/dialog';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const dialogStore = useDialogStore();
const emit = defineEmits(['fnCloseDialog']);
//
const props = defineProps({
  activitiesObj: null
})

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

//
const activities = computed(() => {
  let arr = [] as any;
  let draggableListKey1 = props?.activitiesObj?.draggableListKey1 || dialogStore?.dialogPares?.draggableListKey1 || [] as any;
  if(draggableListKey1 && draggableListKey1?.length > 0) arr = [ ...draggableListKey1 || [] ];
  return arr ? arr?.reverse() : [];
});
// const activities = [
//   {
//     dvyDetail: 'Custom icon',
//     dvyDate: '2018-04-12 20:46',
//   },
// ]
</script>

<style lang="scss" scoped>
:deep.timeline-box {
  box-sizing: border-box;
  padding: 10px 0 0 20px;
  .el-timeline-item__tail {
    border-left: 2px dashed var(--el-timeline-node-color);
  }
  .el-timeline-item__node i {
    position: relative;
    &::after {
      content: "";
      position: absolute;
      z-index: 3;
      top: 2px;
      left: 2px;
      bottom: 2px;
      right: 2px;
      box-sizing: border-box;
      border-radius: 50%;
      background: rgb(228, 231, 237);
    }
  }
  .main-green {
    .el-timeline-item__node i {
      &::after {
        background: #008016;
      }
    }
  }
  .el-timeline-item__timestamp {
    font-size: 14px;
    color: #666;
  }
  .el-timeline-item__content {
    font-size: 14px;
    color: #999;
    .status-box {
      margin-right: 5px;
      font-size: 16px;
    }
    .green {
      color: #008016;
      .status-box {
        color: #008016;
        font-weight: 600;
      }
    }
    .gray {
      color: #555;
      .status-box {
        color: #555;
        font-weight: 600;
      }
    }
  }
}
</style>
