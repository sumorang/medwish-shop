<template>
  <!-- 邀请注册 -->
  <div class="invite-for-rewards-wrap">
    <NavBarView title="Member Invitation"></NavBarView>

    <div class="min-h-screen bg-gray-50 pb-16" style="padding-bottom: 0.01rem;">
      <div class="pt-16 px-4" style="padding-top: 0.01rem;padding-bottom: 0.01rem;">
        <!-- 描述 -->
        <div class="mt-4 mb-6">
          <p class="text-gray-600 text-sm">
            Invite friends to join our platform. For each successful referral, both you and your friend will receive exclusive rewards and benefits.
          </p>
        </div>

        <!-- 二维码图片 -->
        <div class="bg-white rounded-lg shadow-sm p-5 mb-6" v-if="userStore?.userId">
          <div class="flex flex-col items-center">
            <div class="bg-white p-2 rounded-lg border border-gray-200 mb-4">
              <!-- 二维码 -->
              <qrcode ref="qrcodeRef" v-if="qrCodeLink" :imgUrl="qrCodeLink" :imgWidth="192" />
            </div>
            <div class="w-full mb-4">
              <div class="flex items-center bg-gray-50 rounded-lg border border-gray-200 p-3">
                <span class="text-gray-600 text-sm truncate flex-1">{{ qrCodeLink }}</span>
                <button @click="fnCopyLink" class="ml-2 text-green-700 hover:text-green-800 cursor-pointer !rounded-button">
                  <el-icon><CopyDocument /></el-icon>
                </button>
              </div>
            </div>
            <div class="flex w-full gap-3">
              <button
                @click="fnCopyLink"
                class="bg-green-700 hover:bg-green-800 text-white py-3 px-4 rounded-lg flex-1 font-medium transition duration-300 ease-in-out !rounded-button flex items-center justify-center"
              >
                <el-icon class="mr-2"><CopyDocument /></el-icon>
                Copy Link
              </button>
              <button
                @click="fnDownloadQRCode"
                class="bg-green-700 hover:bg-green-800 text-white py-3 px-4 rounded-lg flex-1 font-medium transition duration-300 ease-in-out !rounded-button flex items-center justify-center"
              >
                <el-icon class="mr-2"><Download /></el-icon>
                Download QR
              </button>
            </div>
          </div>
        </div>

        <!-- 表格 -->
        <div class="bg-white rounded-lg shadow-sm p-5 mb-6">
          <div class="flex justify-between items-center mb-4">
            <h2 class="text-lg font-semibold text-gray-800">Invited Users</h2>
          </div>

          <div class="overflow-x-auto">
            <table class="min-w-full">
              <thead>
                <tr class="bg-gray-50 border-b">
                  <th class="py-3 px-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Username</th>
                  <th class="py-3 px-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Registration Date</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr v-for="user in tableList" :key="user.id" class="hover:bg-gray-50">
                  <td class="py-3 px-3 text-sm text-gray-700">
                    {{ user?.userName ? fnStringMail(user?.userName) : '-' }}
                  </td>
                  <td class="py-3 px-3 text-sm text-gray-700">
                    {{ user?.createTime || '-' }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Pagination -->
          <div class="flex justify-center mt-4">
            <paginationFeature
              style="margin-top: 5px;"
              v-show="total > 0"
              :total="total"
              layout="prev, pager, next"
              v-model:page="queryParams.pageNum"
              v-model:limit="queryParams.pageSize"
              @pagination="getList"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import moment from 'moment';
import NavBarView from "@/views/common/wrap/navBar.vue";
import { listinvitationRecord } from '@/api/shop/common';
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
const appStore = useAppStore();
const userStore = useUserStore();
const route = useRoute();
const router = useRouter();

const htmlClass = 'html-fixation';
/* 二维码 */
const qrCodeLink = ref(`https://www.medwish.com/profiles-add?inviteForRewardsCode=${ userStore?.userId || '' }` as any);
// 下载二维码图片
const qrcodeRef = ref(null as any);
const fnDownloadQRCode = () => {
  qrcodeRef.value?.downloadQRCode();
}
const fnCopyLink = () => {
  if (userStore?.userId && qrCodeLink.value) {
    navigator.clipboard.writeText(qrCodeLink.value);
    ElMessage({
      message: "Link copied to clipboard!",
      type: "success",
    });
  }
};
/* 表格 */
const searchQuery = ref("" as any);
const tableList = ref([] as any);
const loading = ref(true as any);
const total = ref(0);
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
} as any);
const getList = () => {
  loading.value = true;
  listinvitationRecord({
    ...queryParams.value,
    userName: searchQuery.value || '',
  }).then(res => {
    tableList.value = res.rows;
    total.value = res.total;
    loading.value = false;
  }).catch(() => {
    loading.value = false;
  });
}
const handleQuery = () => {
  queryParams.value.pageNum = 1;
  getList();
}
// 字符串截断
const fnStringMail = (str: any) => {
  if(str) {
    if(str.length > 6) {
      return str.substring(0, 2) + '***' + str.substring(str.length - 4);
    } else {
      return str.substring(0, 1) + '***' + str.substring(str.length - 1);
    }
  }
  return "";
}

onMounted(() => {
  // html - font-size
  document.documentElement.classList.add(htmlClass);
  //
  getList();
});

onUnmounted(() => {
  // html - font-size
  document.documentElement.classList.remove(htmlClass);
});
</script>

<style scoped>
.el-pagination {
  justify-content: center;
}
</style>
