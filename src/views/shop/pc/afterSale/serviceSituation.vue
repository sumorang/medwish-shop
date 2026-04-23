<template>
  <!-- 服务情况 -->
  <div class="service-situation-box">
    <div class="engineer-card" v-for="item in listArr" :key="item?.id">
      <div class="engineer-avatar" v-if="item?.acceptUserInfo?.avatar">
        <el-image :src="item?.acceptUserInfo?.avatar" fit="contain" />
      </div>
      <div class="engineer-avatar" v-else>👨‍🔧</div>
      <div class="engineer-info">
        <div class="engineer-name">{{ item?.title || '' }}</div>
        <div style="font-size:12px; color:#666;">Contact Name: {{ item?.acceptUserInfo?.realName || '' }}</div>
        <div style="margin-top:5px; font-size:13px;">Call Number: {{ item?.acceptUserInfo?.phonenumber || '' }}</div>
      </div>
      <div class="engineer-status">
        <template v-for="dict in aftersale_order_status" :key="dict.value">
          <div v-if="item?.orderStatus == dict?.value">{{ dict?.label || '' }}</div>
        </template>
        <el-rate disabled v-if="item?.orderStatus == '4'" v-model="item.pinfen" />
        <div class="btn" v-if="item?.orderStatus == '3'">
          <el-button color="#008016" type="primary" size="small" round @click.stop="fnDialogEvaluation(item)">Evaluation</el-button>
        </div>
      </div>
    </div>

    <pagination
      class="com-page-pc"
      v-show="total > 0"
      :total="total"
      v-model:page="queryParams.pageNum"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
      :autoScroll="false"
    />
  </div>
</template>

<script setup lang="ts">
import { Toast } from "vant";
import { useI18n } from 'vue-i18n';
import { getCpshOrderList } from '@/api/shop/common';
import useUserStore from '@/store/modules/user';
import useAppStore from '@/store/modules/app';
import useDialogStore from '@/store/modules/dialog';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const dialogStore = useDialogStore();
const route = useRoute();
const router = useRouter();
const props = defineProps({
  aftersaleId: null
})

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
const { aftersale_order_status } = toRefs<any>(proxy?.useDict("aftersale_order_status"));

// list
const listArr = ref([] as any);
const total = ref(0);
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
} as any);
const getList = async () => {
  // Toast.loading({
  //   className: 'hierarchy',
  //   duration: 0,
  //   forbidClick: true,
  //   message: "loading...",
  // });
  await getCpshOrderList({
    ...queryParams.value,
    isSystem: '1',
    afterSaleId: props?.aftersaleId || ''
  })
    .then((res) => {
      // Toast.clear();
      if (res && res?.rows) {
        let rows = res?.rows || [];
        total.value = res?.total || 0;
        listArr.value = rows || [];
      }
    })
    .catch(() => {
      // Toast.clear();
    });
};
getList();

// 评价
const fnDialogEvaluation = (item: any = {}) => {
  if(!item?.id) return;
  dialogStore.openDialog({
    title: "evaluation",
    class: "com-dialog-box com-dialog-title",
    router: "evaluationView",
    width: "600px",
    pares: {
      id: item?.id
    }
  })
}

onMounted(() => {
  proxy.mittBus.on('fnResAftersale', () => {
    getList();
  });
})
</script>

<style lang="scss" scoped>
:deep.service-situation-box {
  /* 工程师列表 */
  .engineer-card {
    display: flex;
    align-items: center;
    border: 1px solid #eee;
    padding: 15px;
    margin-bottom: 15px;
    border-radius: 4px;
  }
  .engineer-avatar {
    width: 60px;
    height: 60px;
    background: #eee;
    border-radius: 50%;
    overflow: hidden;
    margin-right: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #999;
    font-size: 24px;
  }
  .engineer-info {
    flex-grow: 1;
  }
  .engineer-name {
    font-weight: bold;
    font-size: 15px;
  }
  .engineer-role {
    font-size: 12px;
    color: #888;
    background: #f0f0f0;
    padding: 2px 6px;
    border-radius: 2px;
    margin-left: 8px;
  }
  .engineer-status {
    color: var(--primary-green);
    font-size: 13px;
    font-weight: 500;
    text-align: center;
  }
}
</style>
