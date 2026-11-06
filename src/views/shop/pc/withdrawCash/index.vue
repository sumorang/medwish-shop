<!-- 立即提现 -->
<template>
  <div class="min-h-screen bg-gray-50 flex flex-col">
    <main class="flex-grow">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- 提现次数 -->
        <div class="bg-green-50 border border-green-200 rounded-lg p-4 mb-8 flex items-center justify-between">
          <div class="flex items-center">
            <el-icon class="text-green-600 mr-3" style="color: var(--theme-green);"><InfoFilled /></el-icon>
            <div>
              <p class="font-medium text-green-800">Exchange Rate: 100 Points = $5</p>
              <p class="text-green-700 text-sm">Example: 2000 Points = $100</p>
            </div>
          </div>
          <div class="bg-white px-4 py-2 rounded-lg border border-green-200">
            <p class="text-sm text-gray-600">Remaining withdrawals:</p>
            <p class="font-bold text-green-800">{{ 3 - parseFloat(userStore?.withdrawCount || 0) }}/3 this month</p>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div class="lg:col-span-2 space-y-8">
            <!-- 积分信息 -->
            <div class="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <h2 class="text-xl font-semibold text-gray-800 mb-4">Available Balance</h2>
              <div class="flex items-end mb-2">
                <span class="text-4xl font-bold text-gray-900">{{ proxy?.fnComThousandbitDivision(userStore?.pointsCount || 0) }}</span>
                <span class="ml-2 text-gray-600 text-lg">Points</span>
              </div>
              <p class="text-gray-600 mb-4 notranslate">
                {{ proxy?.fnComCurrency((userStore?.pointsCount || 0)).divide(20).format() }}
                USD
              </p>

              <!-- 最小积分判断 -->
              <div v-if="(userStore?.pointsCount || 0) < (pointMin || 0)" class="mt-4">
                <div class="flex justify-between mb-1">
                  <span class="text-sm text-gray-600">Minimum withdrawal: ${{ Math.ceil((pointMin || 0) / 20) }} ({{ pointMin || 0 }} points)</span>
                  <span class="text-sm font-medium text-gray-700">{{ Math.round((userStore?.pointsCount || 0) / (pointMin || 0) * 100) }}%</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    class="bg-green-600 h-2.5 rounded-full"
                    :style="{ width: `${Math.min(100, Math.round((userStore?.pointsCount || 0) / (pointMin || 0) * 100))}%` }"
                  ></div>
                </div>
                <p class="text-sm text-red-600 mt-2">
                  <el-icon class="mr-1"><WarningFilled /></el-icon>
                  {{ (pointMin || 0) - (userStore?.pointsCount || 0) }} more points needed to reach minimum withdrawal amount
                </p>
              </div>
              <div v-else class="flex items-center text-green-600 mt-2" style="align-items: center;padding-top: 6px;">
                <el-icon class="mr-1"><InfoFilled /></el-icon>
                <span>You have reached the minimum withdrawal amount</span>
              </div>
            </div>

            <!-- 提现信息 -->
            <div class="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <h2 class="text-xl font-semibold text-gray-800 mb-4">Withdrawal Amount</h2>

              <div class="mb-4">
                <label for="amount" class="block text-sm font-medium text-gray-700 mb-1">Amount (USD)</label>
                <div class="relative mt-1 rounded-md shadow-sm">
                  <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span class="text-gray-500 sm:text-sm">$</span>
                  </div>
                  <input
                    type="text"
                    name="amount"
                    id="amount"
                    class="block w-full pl-7 pr-12 py-3 border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                    style="border: 0 !important;"
                    placeholder="0.00"
                    v-model="withdrawalAmount"
                    @input="validateAmount"
                  />
                </div>
                <p class="mt-2 text-sm text-gray-600">Equivalent to {{ amountInPoints.toLocaleString() }} points</p>
                <p v-if="errorMessage" class="mt-2 text-sm text-red-600">
                  <el-icon class="mr-1"><WarningFilled /></el-icon>
                  {{ errorMessage }}
                </p>
              </div>

              <!-- 验证码 -->
              <div class="mb-4">
                <label
                  for="codeVerification"
                  class="block text-sm font-medium text-gray-700 mb-1"
                  style="display: flex;justify-content: space-between;"
                >
                  <span>Email Verification</span>
                  <span
                    style="cursor: pointer;"
                    :style="(codeLoadingTime && codeLoadingTime >= 0) ? '' : 'color: var(--theme-green)'"
                    @click="fnGetCode"
                  >
                    {{ (codeLoadingTime && codeLoadingTime >= 0) ? (codeLoadingTime + 's') : 'Send Code' }}
                  </span>
                </label>
                <div class="relative mt-1 rounded-md shadow-sm">
                  <input
                    type="text"
                    name="codeVerification"
                    id="codeVerification"
                    class="block w-full pl-7 pr-12 py-3 border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                    style="border: 0 !important;padding-left: 0.6rem;"
                    placeholder="Enter verification code"
                    v-model="withdrawalCode"
                    @input="validateCode"
                  />
                </div>
                <p v-if="errorMessageCode" class="mt-2 text-sm text-red-600">
                  <el-icon class="mr-1"><WarningFilled /></el-icon>
                  {{ errorMessageCode }}
                </p>
              </div>

              <button
                @click="fnInitiateWithdrawal"
                :disabled="!(isWithdrawalValid && termsAccepted && withdrawalCode)"
                :class="[
                  '!rounded-button whitespace-nowrap w-full py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white cursor-pointer',
                  (isWithdrawalValid && termsAccepted && withdrawalCode) ? 'bg-green-700 hover:bg-green-800' : 'bg-gray-400 cursor-not-allowed'
                ]"
              >
                Withdraw Funds
              </button>

              <p v-if="!isWithdrawalValid && !errorMessage && withdrawalAmount" class="mt-2 text-sm text-gray-600 text-center">
                <el-icon class="mr-1"><InfoFilled /></el-icon>
                Minimum withdrawal amount is ${{ Math.ceil((pointMin || 0) / 20) }}
              </p>
              <p v-if="!termsAccepted" class="mt-2 text-sm text-gray-600 text-center">
                <el-icon class="mr-1"><InfoFilled /></el-icon>
                Please agree to the Terms & Conditions.
              </p>

              <!-- 赞同规则 - 注意积分 -->
              <div class="mt-8 flex items-start" style="margin-top: 1rem;">
                <div class="flex items-center h-5">
                  <input
                    id="terms"
                    name="terms"
                    type="checkbox"
                    v-model="termsAccepted"
                    class="focus:ring-green-500 h-4 w-4 text-green-600 border-gray-300 rounded"
                  />
                </div>
                <div class="ml-3 text-sm">
                  <label for="terms" class="font-medium text-gray-700 font-size-12">I agree to the Terms & Conditions</label>
                  <p class="text-gray-500 font-size-12">
                    By proceeding with this withdrawal, you agree to our
                    <a href="#" class="text-green-600 hover:text-green-500" @click.stop="fnPdfOpen">Service Agreement</a> and
                    <a href="#" class="text-green-600 hover:text-green-500" @click.stop="fnPdfShowOpen">Integral Rule</a>.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div class="lg:col-span-1 space-y-8">
            <!-- 账户信息 -->
            <div class="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <h2 class="text-xl font-semibold text-gray-800 mb-4">Bank Account</h2>

              <div v-if="hasBankAccountObj?.id" class="border border-gray-200 rounded-lg p-4 mb-4">
                <div class="flex items-center justify-between">
                  <div class="flex items-center">
                    <el-icon class="text-gray-600 mr-3 text-xl"><CreditCard /></el-icon>
                    <div>
                      <p class="font-medium text-gray-800">{{ hasBankAccountObj?.bankName || '' }}</p>
                      <p class="text-gray-600 text-sm">{{ hasBankAccountObj?.bankAccount || '' }}</p>
                    </div>
                  </div>
                  <el-icon class="text-green-600"><Check /></el-icon>
                </div>
              </div>

              <div
                v-if="hasBankAccountObj?.id"
                @click="changeAccount"
                class="!rounded-button whitespace-nowrap text-green-700 hover:text-green-800 font-medium cursor-pointer"
              >
                Change Account
              </div>

              <button
                v-else
                @click="changeAccount"
                class="!rounded-button whitespace-nowrap w-full py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-700 hover:bg-green-800 cursor-pointer"
              >
                Add Bank Account
              </button>
            </div>

            <!-- 时间线 -->
            <div
              class="bg-white rounded-lg shadow-sm p-6 border border-gray-200"
              v-if="lineListObjShow && lineListObjShow?.list && lineListObjShow?.list?.length > 0"
            >
              <h2 class="text-xl font-semibold text-gray-800 mb-4">Processing Timeline</h2>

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
          </div>
        </div>

        <!-- 表格 -->
        <div v-loading="loading" class="mt-8 bg-white rounded-lg shadow-sm p-6 border border-gray-200" v-if="tableList && tableList.length > 0">
          <h2 class="text-xl font-semibold text-gray-800 mb-4">Transaction History</h2>

          <div class="overflow-hidden">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Points</th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr v-for="item in tableList" :key="item?.id">
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ item.createTime || '-' }}</td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 notranslate">
                    {{ proxy?.fnComCurrency(item?.money || 0).divide(100).format() }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ item.usePoint || '0' }}</td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span
                      :class="`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${item?.completionStatus ? statusClasses[item?.completionStatus] : ''}`"
                    >
                      {{ item?.completionStatus || '-' }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <pagination
            class="com-page-pc"
            v-show="total > 0"
            :total="total"
            v-model:page="queryParams.pageNum"
            v-model:limit="queryParams.pageSize"
            @pagination="fnGetTableList"
            :autoScroll="false"
          />
        </div>

        <!-- 信息 -->
        <div class="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
            <div class="flex">
              <div class="flex-shrink-0">
                <el-icon class="h-5 w-5 text-yellow-600" style="color: #E6A23C;"><WarningFilled /></el-icon>
              </div>
              <div class="ml-3">
                <h3 class="text-sm font-medium text-yellow-800">Important Notice</h3>
                <div class="mt-2 text-sm text-yellow-700">
                  <p class="font-size-12">
                    Fraudulent withdrawal attempts may result in account suspension. All transactions are monitored for security purposes.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div class="flex">
              <div class="flex-shrink-0">
                <el-icon class="h-5 w-5 text-gray-600"><InfoFilled /></el-icon>
              </div>
              <div class="ml-3">
                <h3 class="text-sm font-medium text-gray-800">Tax Information</h3>
                <div class="mt-2 text-sm text-gray-600">
                  <p class="font-size-12">
                    The withdrawing funds to your bank account may trigger tax obligations in your country of residence.Please consult your tax
                    advisor for more information.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 联系信息 -->
        <div class="mt-8 bg-gray-50 rounded-lg p-4 border border-gray-200">
          <div class="flex items-center">
            <el-icon class="text-gray-600 mr-3"><Service /></el-icon>
            <div>
              <p class="font-medium text-gray-800">Need help?</p>
              <p class="text-gray-600">
                Contact our support team at
                <a href="mailto:info@medwish.com" class="text-green-600 hover:text-green-500">info@medwish.com</a> or WhatsApp
                <a
                  @click.stop="() => {
                    trackWhatsAppClick(); // 埋点 - WhatsApp点击
                  }"
                  :href="proxy?.comLinkOutObj[0]?.dictValue"
                  target="_blank"
                  class="text-green-600 hover:text-green-500"
                >
                  +8613073336659
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- 账户信息弹框 - 列表 -->
    <el-dialog
      :key="bankInfoKey"
      :close-on-click-modal="false"
      :title="dialogBankInfo.title"
      v-model="dialogBankInfo.visible"
      width="400px"
      append-to-body
    >
      <bankInfoListView :hasBankAccountObj="hasBankAccountObj" @fnSubmit="fnBankInfo"></bankInfoListView>
    </el-dialog>

    <!-- pdf签名 -->
    <el-dialog
      :key="pdfInfoKey"
      :close-on-click-modal="false"
      :title="dialogPdfInfo.title"
      v-model="dialogPdfInfo.visible"
      :width="appStore?.winW > 1112 ? '1000px' : '90vw'"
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
      :width="appStore?.winW > 1112 ? '1000px' : '90vw'"
      append-to-body
    >
      <SignaturePdfShow v-if="pdfUrlShow" :pdfUrl="pdfUrlShow"></SignaturePdfShow>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { Toast } from 'vant';
import { useI18n } from 'vue-i18n';
import { ref, computed } from 'vue';
import { trackWhatsAppClick } from "@/utils/track";
import bankInfoListView from '@/views/shop/adapt/bankList/index.vue';
import { getForgotPasswordCode, listwithdrawalRecordAdd, listwithdrawalRecord, listwithdrawalRecordDetail, uploadFile } from '@/api/shop/common';
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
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
const withdrawalAmount = ref(''as any); // 提现金额 - USD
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
    errorMessage.value = ''; // Minimum withdrawal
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
input[type="number"]::-webkit-inner-spin-button,
input[type="number"]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

input[type="number"] {
  -moz-appearance: textfield;
}
</style>
