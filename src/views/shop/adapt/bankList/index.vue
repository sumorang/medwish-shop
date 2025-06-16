<template>
  <!-- 银行账户信息 - 列表 -->
  <div class="bank-info-list-content">
    <button
      @click="fnAddAccount"
      class="!rounded-button whitespace-nowrap w-full py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-700 hover:bg-green-800 cursor-pointer"
    >
      Add Bank Account
    </button>
    <div>
      <div
        class="border border-gray-200 rounded-lg p-4 mb-4 transition-3 main-box"
        :class="hasBankAccountObj?.id == item?.id ? 'act' : ''"
        v-for="(item, index) in tableList"
        :key="item?.id + '' + index"
        style="cursor: pointer;margin-top: 1rem;margin-bottom: 0;"
        @click="fnCheck(item)"
      >
        <div class="flex items-center justify-between">
          <div class="flex items-center">
            <el-icon class="text-gray-600 mr-3 text-xl"><CreditCard /></el-icon>
            <div>
              <p class="font-medium text-gray-800">{{ item?.bankName || '' }}</p>
              <p class="text-gray-600 text-sm">{{ item?.bankAccount || '' }}</p>
            </div>
          </div>
          <el-icon class="text-green-600 transition-3 btn-edit" @click.stop="fnEditAccount(item)"><Edit /></el-icon>
        </div>
      </div>
    </div>

    <!-- 账户信息弹框 - 编辑 -->
    <el-dialog
      :key="bankInfoKey"
      :close-on-click-modal="false"
      :title="dialogBankInfo.title"
      v-model="dialogBankInfo.visible"
      :width="appStore.winW > $winW ? '800px' : '100%'"
      :class="appStore.winW > $winW ? '' : 'com-dialog-box com-dialog-title com-dialog-pull'"
      append-to-body
    >
      <bankInfoView :mainId="bankMainId" @refreshList="fnRefreshList"></bankInfoView>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { Toast } from 'vant';
import bankInfoView from '@/views/shop/adapt/bankList/edit.vue';
import { listbankInfoList } from '@/api/shop/common';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
const props = defineProps({
  hasBankAccountObj: null
})
const emit = defineEmits(['fnSubmit']);

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

const tableList = ref([] as any);
const loading = ref(true);
const ids = ref<Array<number | string>>([]);
const single = ref(true);
const multiple = ref(true);
const total = ref(0);

const initFormData: any = {
  wu: '',
  wuPull: '',
  wuRe: '',
  wuRePull: '',
}

const data = reactive({
  form: { ...initFormData },
  queryParams: {
    pageNum: 1,
    pageSize: 10000000,
  },
  rules: {
    wuRe: [{ required: true, message: "某某不能为空", trigger: ["blur", "change"] }],
    wuRePull: [{ required: true, message: "某某不能为空", trigger: ["blur", "change"] }],
  }
});

const { queryParams, form, rules } = toRefs(data);

/** 查询列表 */
const getList = async () => {
  loading.value = true;
  listbankInfoList({...queryParams.value }).then(res => {
    tableList.value = res.rows;
    total.value = res.total;
    loading.value = false;
  });
}
// 新增
const fnAddAccount = () => {
  bankMainId.value = '';
  bankInfoKey.value++;
  dialogBankInfo.title = 'Bank Account Information';
  dialogBankInfo.visible = true;
}
// 修改
const fnEditAccount = (item?: any) => {
  if(!item?.id) return;
  bankMainId.value = item?.id;
  bankInfoKey.value++;
  dialogBankInfo.title = 'Bank Account Information';
  dialogBankInfo.visible = true;
}
/* 账户信息列表弹框 */
const dialogBankInfo = reactive<any>({
  visible: false,
  title: 'Bank Account Information',
});
const bankInfoKey = ref(0 as number);
const bankMainId = ref('' as any);
const fnRefreshList = () => {
  getList();
  dialogBankInfo.visible = false;
}
// 选择
const fnCheck = (item: any) => {
  if(item?.id) {
    emit('fnSubmit', item);
  } else {
    Toast({
      className: 'hierarchy',
      message: 'If there is any issue with the data, please contact customer service！',
    });
  }
}

onMounted(() => {
  getList();
});
</script>

<style lang="scss" scoped>
.btn-edit:hover {
  color: var(--theme-green);
  transform: scale(1.2);
}
.main-box:hover {
  border-color: var(--theme-green);
}
.main-box.act {
  border-color: var(--theme-green);
  background-color: var(--theme-green-bg);
}
</style>
