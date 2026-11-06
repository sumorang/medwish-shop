<template>
  <div class="min-h-screen bg-gray-50 text-gray-800 relative pb-16" style="padding-bottom: 0;">
    <NavBarView title="Points Withdrawal"></NavBarView>

    <div class="pt-14 px-4 pb-20" style="padding-top: 0;padding-bottom: 1rem;">
      <!-- 积分信息 -->
      <div class="bg-white rounded-lg shadow-sm p-5 mt-4">
        <div class="flex justify-between items-center mb-4">
          <div>
            <h2 class="text-xl font-semibold" @click="fnPdfOpen">Available Points</h2>
            <p class="text-gray-500 text-sm mt-1">Updated: {{ moment().format("YYYY-MM-DD") }}</p>
          </div>
          <!-- <div class="bg-green-50 text-green-800 px-3 py-1 rounded-full text-xs font-medium">Active</div> -->
        </div>

        <div class="flex items-baseline mt-2">
          <span class="text-3xl font-bold">{{ proxy?.fnComThousandbitDivision(userStore?.pointsCount || 0) }}</span>
          <span class="text-gray-500 ml-2">points</span>
        </div>

        <div class="mt-4 flex items-center">
          <div class="bg-green-100 text-green-800 px-3 py-1.5 rounded-lg text-sm font-medium notranslate">
            {{ proxy?.fnComCurrency((userStore?.pointsCount || 0)).divide(20).format() }}
          </div>
          <div class="text-gray-500 text-sm ml-3">Available for withdrawal</div>
        </div>

        <div class="mt-6 bg-gray-50 p-3 rounded-lg">
          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <el-icon class="text-green-600 mr-2" style="color: var(--theme-green);">
                <InfoFilled />
              </el-icon>
              <span class="text-sm">Exchange Rate</span>
            </div>
            <span class="text-sm font-medium">100 Points = $5</span>
          </div>
          <div class="flex items-center justify-between mt-2">
            <div class="flex items-center">
              <el-icon class="text-transparent mr-2" style="color: var(--theme-green);">
                <InfoFilled />
              </el-icon>
              <span class="text-sm">Example</span>
            </div>
            <span class="text-sm">2000 Points = $100</span>
          </div>
        </div>

        <div class="mt-4 flex justify-between items-center">
          <div class="text-sm text-gray-500">Remaining withdrawals</div>
          <div class="text-sm font-medium">
            <span class="text-green-600">{{ 3 - parseFloat(userStore?.withdrawCount || 0) }}</span
            >/3 this month
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow-sm p-5 mt-4">
        <h2 class="text-lg font-semibold mb-4">Withdraw to Bank Account</h2>
        <!-- 提现信息 -->
        <div class="mb-4">
          <label class="block text-sm font-medium text-gray-700 mb-1">Amount (USD)</label>
          <div class="relative">
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span class="text-gray-500">$</span>
            </div>
            <input
              type="text"
              name="amount"
              id="amount"
              class="block w-full pl-8 pr-12 py-3 border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 text-lg"
              style="border: 0 !important;"
              v-model="withdrawalAmount"
              placeholder="0.00"
              @input="validateAmount"
            />
            <div class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <span class="text-gray-500">USD</span>
            </div>
          </div>
          <div class="mt-1 text-sm text-red-500" v-if="errorMessage && errorMessage == 'Minimum withdrawal'">
            Minimum withdrawal amount is ${{ Math.ceil((pointMin || 0) / 20) }}
          </div>
          <div class="mt-1 text-sm text-red-500" v-else-if="errorMessage">
            {{ errorMessage }}
          </div>
          <div class="mt-1 text-sm text-gray-500" v-else>Minimum withdrawal amount is ${{ Math.ceil((pointMin || 0) / 20) }}</div>
          <div v-if="withdrawalAmount && !errorMessage" class="mt-1 text-sm text-green-600">
            ${{ withdrawalAmount }} = {{ amountInPoints.toLocaleString() }} points
          </div>
        </div>
        <!-- 验证码 -->
        <div class="mb-4">
          <label class="block text-sm font-medium text-gray-700 mb-1" style="display: flex;justify-content: space-between;">
            <span>Email Verification</span>
            <span style="cursor: pointer;" :style="(codeLoadingTime && codeLoadingTime >= 0) ? '' : 'color: var(--theme-green)'" @click="fnGetCode">
              {{ (codeLoadingTime && codeLoadingTime >= 0) ? (codeLoadingTime + 's') : 'Send Code' }}
            </span>
          </label>
          <div class="relative">
            <input
              type="text"
              name="codeVerification"
              id="codeVerification"
              class="block w-full pl-8 pr-12 py-3 border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 text-lg"
              style="border: 0 !important;padding-left: 0;padding-right: 0;"
              v-model="withdrawalCode"
              placeholder="Enter verification code"
              @input="validateCode"
            />
          </div>
          <div class="mt-1 text-sm text-red-500" v-if="errorMessageCode">
            {{ errorMessageCode }}
          </div>
        </div>
        <!-- 账户信息 -->
        <div class="mb-6">
          <label class="block text-sm font-medium text-gray-700 mb-1">Bank Account</label>
          <div v-if="hasBankAccountObj?.id" class="border border-gray-300 rounded-lg p-3 flex justify-between items-center">
            <div class="flex items-center">
              <div class="bg-blue-100 rounded-full p-2 mr-3">
                <img src="@/assets/images/bank.jpg" alt="Bank logo" class="w-6 h-6" />
              </div>
              <div>
                <div class="font-medium">{{ hasBankAccountObj?.bankName || '' }}</div>
                <div class="text-sm text-gray-500">{{ hasBankAccountObj?.bankAccount || '' }}</div>
              </div>
            </div>
            <div class="text-green-600 text-sm font-medium" @click="changeAccount">Change</div>
          </div>
          <div
            v-else
            class="w-full border border-gray-300 rounded-lg p-3 flex justify-center items-center text-green-600 font-medium"
            @click="changeAccount"
          >
            <el-icon class="mr-2">
              <Plus />
            </el-icon>
            Add Bank Account
          </div>
        </div>
        <!-- 赞同规则 - 注意积分 -->
        <div class="mb-4">
          <div class="flex items-center mb-4">
            <input id="terms" type="checkbox" v-model="termsAccepted" class="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded" />
            <label for="terms" class="ml-2 block text-sm text-gray-700">
              I agree to the
              <span class="text-green-600" @click.stop="fnPdfOpen">Service Agreement</span> and
              <span class="text-green-600" @click.stop="fnPdfShowOpen">Integral Rule</span>
            </label>
          </div>
        </div>
        <!-- 按钮 -->
        <div
          class="w-full py-3 px-4 rounded-lg text-white font-medium !rounded-button"
          :class="(isWithdrawalValid && termsAccepted && withdrawalCode) ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-300 cursor-not-allowed'"
          style="text-align: center;"
          :disabled="!(isWithdrawalValid && termsAccepted && withdrawalCode)"
          @click="fnInitiateWithdrawal"
        >
          Withdraw ${{ withdrawalAmount || '0.00' }}
        </div>
        <!-- 最小积分判断 -->
        <div v-if="(userStore?.pointsCount || 0) < (pointMin || 0)" class="mt-3 flex items-center justify-center">
          <div class="text-sm text-gray-600">Need {{ (pointMin || 0) - (userStore?.pointsCount || 0) }} more points to withdraw</div>
        </div>
      </div>

      <!-- 时间线 -->
      <div class="bg-white rounded-lg shadow-sm p-5 mt-4" v-if="lineListObjShow && lineListObjShow?.list && lineListObjShow?.list?.length > 0">
        <h2 class="text-lg font-semibold mb-3">Processing Timeline</h2>

        <div class="relative">
          <!-- Timeline line -->
          <div class="absolute h-full w-0.5 bg-gray-200 left-4 top-0" style="left: 1.3rem;"></div>

          <!-- Steps -->
          <div class="ml-10 relative pb-4" v-for="item in lineListObjShow?.list || []" :key="item?.name">
            <div
              class="absolute -left-6 mt-1.5 rounded-full w-3 h-3"
              :class="item?.name == lineListObjShow?.completionStatus ? 'bg-green-600' : 'bg-gray-300'"
              style="margin-top: 0;"
              :style="item?.name == 'Failed' ? 'background-color: red;' : ''"
            ></div>
            <div class="font-medium">{{ item?.name || '' }}</div>
            <div class="text-sm text-gray-500">
              {{ item?.des || '' }}
              {{ ( lineListObjShow?.completionStatus == 'Completed' && item?.name == 'Completed') ? lineListObjShow?.completionTime || '' : '' }}
            </div>
          </div>
        </div>
      </div>

      <!-- 表格 -->
      <div v-loading="loading" class="bg-white rounded-lg shadow-sm p-5 mt-4" v-if="tableList && tableList.length > 0">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-lg font-semibold">Recent Withdrawals</h2>
          <div class="text-green-600 text-sm font-medium" @click="router.push('/withdraw-list')">View All</div>
        </div>

        <div v-for="(item, index) in tableList" :key="index">
          <div v-if="parseFloat(index + '') < 3" class="border-b border-gray-100 py-3 last:border-0">
            <div class="flex justify-between items-start">
              <div>
                <div class="font-medium notranslate">
                  {{ proxy?.fnComCurrency(item?.money || 0).divide(100).format() }}
                </div>
                <div class="text-sm text-gray-500">{{ item?.createTime || '-' }}</div>
              </div>
              <div :class="`px-2 py-1 rounded-full text-xs font-medium ${item?.completionStatus ? statusClasses[item?.completionStatus] : ''}`">
                {{ item?.completionStatus || '-' }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 信息 -->
      <div class="bg-orange-50 border border-orange-100 rounded-lg p-4 mt-4 flex">
        <el-icon class="text-orange-500 mt-0.5 mr-3 flex-shrink-0" style="color: #E6A23C;">
          <Warning />
        </el-icon>
        <div class="text-sm text-orange-700">
          Fraudulent behavior (such as fake transactions or malicious cash-outs) may result in suspension of withdrawal privileges.
        </div>
      </div>
    </div>

    <!-- 账户信息弹框 - 列表 -->
    <el-dialog
      :key="bankInfoKey"
      :close-on-click-modal="false"
      :title="dialogBankInfo.title"
      v-model="dialogBankInfo.visible"
      width="100%"
      class="com-dialog-box com-dialog-title com-dialog-pull"
      append-to-body
    >
      <div style="box-sizing: border-box;padding: 15px;">
        <bankInfoListView :hasBankAccountObj="hasBankAccountObj" @fnSubmit="fnBankInfo"></bankInfoListView>
      </div>
    </el-dialog>

    <!-- pdf签名 -->
    <el-dialog
      :key="pdfInfoKey"
      :close-on-click-modal="false"
      :title="dialogPdfInfo.title"
      v-model="dialogPdfInfo.visible"
      width="100%"
      class="com-dialog-box com-dialog-title com-dialog-pull"
      append-to-body
    >
      <signaturePdfView v-if="pdfUrl" :pdfUrl="pdfUrl" searchText="_________________" @fnSubmit="fnSubmitPdf"></signaturePdfView>
    </el-dialog>

    <!-- pdf展示 -->
    <el-dialog
      :key="pdfInfoShowKey"
      :close-on-click-modal="false"
      :title="dialogPdfInfoShow.title"
      v-model="dialogPdfInfoShow.visible"
      width="100%"
      class="com-dialog-box com-dialog-title com-dialog-pull"
      append-to-body
    >
      <SignaturePdfShow v-if="pdfUrlShow" :pdfUrl="pdfUrlShow"></SignaturePdfShow>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { Toast } from 'vant';
import { useI18n } from 'vue-i18n';
import moment from "moment";
import { ref, computed } from 'vue';
import bankInfoListView from '@/views/shop/adapt/bankList/index.vue';
import NavBarView from "@/views/common/wrap/navBar.vue";
import { getForgotPasswordCode, listwithdrawalRecordAdd, listwithdrawalRecord, listwithdrawalRecordDetail, uploadFile } from '@/api/shop/common';
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
import router from '@/router';
import { file } from 'jszip';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

const statusClasses = {
  'Review': 'bg-yellow-100 text-yellow-800',
  'Processing': 'bg-blue-100 text-blue-800',
  'Completed': 'bg-green-100 text-green-800',
  'Failed': 'bg-red-100 text-red-800'
};

const htmlClass = 'html-fixation';
/* 账户 */
const hasBankAccountObj = ref({} as any);
const changeAccount = () => {
  bankInfoKey.value++;
  dialogBankInfo.title = 'Bank Account';
  dialogBankInfo.visible = true;
};
/* 积分 */
const pointMin = ref(2000 as any); // 积分最小提现值 - 2000
const withdrawalAmount = ref('' as any); // 提现金额 - USD
const amountInPoints = computed(() => { // 提现积分 - withdrawalAmount
  const amount = parseFloat(withdrawalAmount.value) || 0;
  return Math.round(amount * 20);
});
const errorMessage = ref('');
// 校验提现
const validateAmount = () => {
  if(!withdrawalAmount.value) {
    withdrawalAmount.value = 'Please fill in the amount';
    return;
  }

  const amount = parseFloat(withdrawalAmount.value);
  if (isNaN(amount)) {
    errorMessage.value = 'Please enter a valid amount';
    return;
  }

  if (amount < ((pointMin.value || 0) / 20)) {
    errorMessage.value = 'Minimum withdrawal'; // Minimum withdrawal
    return;
  }

  if (amountInPoints.value > (userStore?.pointsCount || 0)) {
    errorMessage.value = 'Insufficient points balance';
    return;
  }

  errorMessage.value = '';
};
const isWithdrawalValid = computed(() => {
  const amount = parseFloat(withdrawalAmount.value) || 0;
  return amount >= ((pointMin.value || 0) / 20) && amountInPoints.value <= (userStore?.pointsCount || 0) && !errorMessage.value;
});
const termsAccepted = ref(false);
/* 验证码 */
const withdrawalCode = ref(''); // 验证码
const errorMessageCode = ref('');
const validateCode = () => {
  if(!withdrawalCode.value) {
    errorMessageCode.value = 'Email verification code cannot be empty';
    return;
  }
  errorMessageCode.value = '';
}
// 发送验证码
const codeLoading = ref(false);
const codeLoadingTime = ref(-1 as number);
const fnGetCode = async () => {
  if(codeLoadingTime.value && codeLoadingTime.value >= 0) {
    return;
  }
  if (!(userStore?.userInfo?.email || userStore?.userInfo?.userName)) {
    Toast({
      className: 'hierarchy',
      type: 'fail',
      message: 'The personal information email is missing'
    });
    return;
  }
  // codeLoading.value = true;
  startCountdown();
  await getForgotPasswordCode({ email: userStore?.userInfo?.email || userStore?.userInfo?.userName }).then(() => {
    // codeLoading.value = false;
    // Toast({
    //   className: 'hierarchy',
    //   type: 'success',
    //   message: t('forgot.codeSuccessHint')
    // });
  }).catch(() => {
    // codeLoading.value = false;
    Toast.clear();
  })
}
function startCountdown() {
  codeLoading.value = true;
  codeLoadingTime.value = 60;
  const intervalId = setInterval(() => {
    codeLoadingTime.value--;
    if (codeLoadingTime.value <= 0) {
      codeLoading.value = false;
      clearInterval(intervalId);
    }
  }, 1000); // 每秒更新一次
}
// 提现 - 接口
const fnInitiateWithdrawal = () => {
  if(userStore?.rolesFlag == 'sales') {
    Toast({
      className: 'hierarchy',
      message: 'The sales account cannot be withdrawn！',
    });
    return;
  }
  if(!(isWithdrawalValid.value && termsAccepted.value && withdrawalCode.value)) {
    return;
  }
  if(!(withdrawalAmount.value && amountInPoints.value)) {
    return;
  }
  if(!filePdfUrl.value) {
    Toast({
      className: 'hierarchy',
      message: 'Please click on the "Service Agreement" document and sign！',
    });
    return;
  }
  if(hasBankAccountObj.value?.id) {
    Toast.loading({
      className: 'hierarchy',
      duration: 0,
      forbidClick: true,
      // message: "loading...",
    });
    listwithdrawalRecordAdd({
      userId: userStore?.userInfo?.userId || '',
      userBankAccountId: hasBankAccountObj.value?.id,
      money: (withdrawalAmount.value * 100).toFixed(),
      usePoint: (amountInPoints.value).toFixed(),
      code: withdrawalCode.value,
      fileUrl: filePdfUrl.value,
    }).then(res => {
      Toast.clear();
      Toast({
        type: 'success',
        className: 'hierarchy',
        message: proxy?.$commonTitObj?.common?.formSuccessHint || '',
        onClose: () => {
          fnRefresh();
        }
      });
    }).catch(() => {
      Toast.clear();
    })
  } else {
    Toast({
      className: 'hierarchy',
      message: 'The bank account information cannot be empty！',
    });
  }
};
/* 表格 */
const tableList = ref([] as any);
const loading = ref(true as any);
const total = ref(0);
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
} as any);
const lineListObj = {
  'Review': [
    {
      name: 'Review',
      des: '1-3 business days'
    },
    {
      name: 'Processing',
      des: '3-5 business days'
    },
    {
      name: 'Completed',
      des: 'Please check the account',
    },
  ],
  'Processing': [
    {
      name: 'Review',
      des: '1-3 business days'
    },
    {
      name: 'Processing',
      des: '3-5 business days'
    },
    {
      name: 'Completed',
      des: 'Please check the account',
    },
  ],
  'Completed': [
    {
      name: 'Review',
      des: '1-3 business days'
    },
    {
      name: 'Processing',
      des: '3-5 business days'
    },
    {
      name: 'Completed',
      des: 'Estimated: ',
    },
  ],
  'Failed': [
    {
      name: 'Failed',
      des: 'Please contact customer service.'
    },
  ]
};
const lineListObjShow = ref({} as any);
const fnGetTableList = () => {
  loading.value = true;
  listwithdrawalRecord({...queryParams.value }).then(res => {
    tableList.value = res.rows || [];
    total.value = res.total;
    loading.value = false;
    // 时间线
    if(queryParams.value.pageNum == 1) {
      lineListObjShow.value = {};
      if(tableList.value && tableList.value?.length > 0 && tableList.value[0]?.id && tableList.value[0]?.completionStatus) {
        lineListObjShow.value = {
          completionStatus: tableList.value[0]?.completionStatus,
          completionTime: tableList.value[0]?.completionTime || '',
          list: lineListObj[tableList.value[0]?.completionStatus] || [],
        }
      }
    }
  }).catch(() => {
    loading.value = false;
  })
};
/* 账户信息列表弹框 */
const dialogBankInfo = reactive<any>({
  visible: false,
  title: 'Bank Account',
});
const bankInfoKey = ref(0 as number);
// 账户确定
const fnBankInfo = (item?: any) => {
  if(item?.id) {
    hasBankAccountObj.value = item || {};
  } else {
    Toast({
      className: 'hierarchy',
      message: 'If there is any issue with the data, please contact customer service！',
    });
  }
  dialogBankInfo.visible = false;
}
// 刷新页面
const fnRefreshFrom = () => {
  hasBankAccountObj.value = {};
  withdrawalAmount.value = '';
  errorMessage.value = '';
  termsAccepted.value = false;
  withdrawalCode.value = '';
  errorMessageCode.value = '';
  codeLoading.value = false;
  codeLoadingTime.value = -1;
  dialogBankInfo.visible = false;
  bankInfoKey.value = 0;
  queryParams.value.pageNum = 1;
  filePdfUrl.value = '';
};
const fnRefresh = () => {
  fnRefreshFrom();
  userStore?.fnWithdrawCount();
  userStore?.fnPointsCount();
  fnGetTableList();
}
/* pdf签名 */
/* pdf签名 */
const pdfInfoKey = ref(0 as number);
const dialogPdfInfo = reactive<any>({
  visible: false,
  title: 'Service Agreement',
});
const pdfUrl = ref('https://medwish.oss-us-west-1.aliyuncs.com/2025/06/13/c0ddd3e5ae694b06aa5f5fad67cf12b4.pdf' as any);
const fnPdfOpen = async () => {
  pdfInfoKey.value++;
  dialogPdfInfo.visible = true;
}
const filePdfUrl = ref('' as any);
const fnSubmitPdf = async (file: any) => {
  if(file) {
    const fileBlob = new File([file], `withdraw${new Date().getTime()}.pdf`, { type: file.type });
    //
    await uploadFile(fileBlob).then((res: any) => {
      if(res?.data?.url) {
        filePdfUrl.value = res?.data?.url;
        dialogPdfInfo.visible = false;
      }
    })
  }
}
watch(() => termsAccepted.value, (val) => {
  if(val) {
    if(!filePdfUrl.value) fnPdfOpen();
  }
}, { deep: true })
/* pdf展示 */
const pdfUrlShow = ref('https://medwish.oss-us-west-1.aliyuncs.com/2025/06/16/a259082f92de4ae8b6af246f26285b5a.pdf' as any);
const pdfInfoShowKey = ref(0 as number);
const dialogPdfInfoShow = reactive<any>({
  visible: false,
  title: '',
});
const fnPdfShowOpen = async () => {
  pdfInfoShowKey.value++;
  dialogPdfInfoShow.title = 'Integral Rule';
  dialogPdfInfoShow.visible = true;
}

onMounted(() => {
  // html - font-size
  document.documentElement.classList.add(htmlClass);
  //
  fnRefresh();
});

onUnmounted(() => {
  // html - font-size
  document.documentElement.classList.remove(htmlClass);
});
</script>

<style scoped>
.bank-account-modal :deep(.el-dialog__header) {
  padding: 16px;
  margin-right: 0;
  border-bottom: 1px solid #f0f0f0;
}

.bank-account-modal :deep(.el-dialog__body) {
  padding: 16px;
}

input[type="text"],
input[type="number"] {
  -webkit-appearance: none;
  -moz-appearance: textfield;
}

input[type="number"]::-webkit-outer-spin-button,
input[type="number"]::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
</style>
