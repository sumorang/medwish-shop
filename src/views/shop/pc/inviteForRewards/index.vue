<template>
  <!-- 邀请注册 -->
  <div class="invite-for-rewards-pc">
    <div class="clearfix com-leftnav-cont">
      <div class="leftnav-box">
        <LeftNavView :navActive="12"></LeftNavView>
      </div>
      <div class="right-content grade-content">
        <div class="min-h-screen bg-gray-50" style="box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);border-radius: 8px;overflow: hidden;">
          <!-- 标题 -->
          <header class="bg-white shadow-sm">
            <div class="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex justify-between items-center">
              <h1 class="text-2xl font-semibold text-gray-900">Member Invitation</h1>
              <div class="flex items-center space-x-4">
                <span class="text-sm text-gray-600">{{ moment().format("YYYY-MM-DD") }}</span>
              </div>
            </div>
          </header>
          <main class="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
            <!-- 说明 -->
            <div class="mb-8 bg-white rounded-lg shadow p-6">
              <h2 class="text-xl font-medium text-gray-900 mb-3">Invite Friends & Earn Rewards</h2>
              <p class="text-gray-600 mb-4">
                Share your invitation link with friends and family. When they join using your link, both of you will receive exclusive benefits and
                rewards.
              </p>
              <div class="flex flex-wrap gap-4 items-center">
                <div class="flex items-center bg-green-50 rounded-lg p-3">
                  <el-icon class="text-green-600 mr-2"><CirclePlusFilled /></el-icon>
                  <span class="text-sm">100 points for each verified registration (Max 1000 points)</span>
                </div>
                <div class="flex items-center bg-green-50 rounded-lg p-3">
                  <el-icon class="text-green-600 mr-2"><Discount /></el-icon>
                  <span class="text-sm">Share points from friend's first order (10% of order value)</span>
                </div>
                <div class="flex items-center bg-green-50 rounded-lg p-3">
                  <el-icon class="text-green-600 mr-2"><Star /></el-icon>
                  <span class="text-sm">Points awarded within 1 business day after order completion</span>
                </div>
              </div>
            </div>
            <!-- 邀请链接 -->
            <div class="mb-8 bg-white rounded-lg shadow overflow-hidden" v-if="userStore?.userId">
              <div class="p-6 border-b border-gray-200">
                <h2 class="text-xl font-medium text-gray-900">Generate Invitation Link</h2>
                <p class="text-gray-600 mt-1">Create a unique invitation link to share with your friends</p>
              </div>
              <div class="p-6">
                <div class="grid md:grid-cols-2 gap-8">
                  <!-- 二维码图片 -->
                  <div class="flex flex-col items-center justify-center">
                    <div class="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-4">
                      <!-- 二维码 -->
                      <qrcode ref="qrcodeRef" v-if="qrCodeLink" :imgUrl="qrCodeLink" :imgWidth="192" />
                    </div>
                    <el-button
                      type="primary"
                      @click="fnDownloadQRCode"
                      class="!rounded-button whitespace-nowrap cursor-pointer bg-[#008016] hover:bg-[#006012] border-none"
                    >
                      <el-icon class="mr-1"><Download /></el-icon>
                      Download QR Code
                    </el-button>
                  </div>
                  <!-- 二维码链接 -->
                  <div class="flex flex-col justify-center">
                    <h3 class="text-lg font-medium text-gray-900 mb-3">Your Invitation Link</h3>
                    <div class="relative mb-4">
                      <el-input v-model="qrCodeLink" readonly class="pr-12">
                        <template #append>
                          <el-button @click="fnCopyLink" class="!rounded-button whitespace-nowrap cursor-pointer">
                            <el-icon><DocumentCopy /></el-icon>
                          </el-button>
                        </template>
                      </el-input>
                    </div>
                    <div class="text-sm text-gray-600 space-y-2">
                      <p>
                        <span class="font-medium">Created:</span>
                        {{ moment().format("YYYY-MM-DD") }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <!-- 表格 -->
            <div class="bg-white rounded-lg shadow overflow-hidden">
              <div class="p-6 border-b border-gray-200 flex justify-between items-center">
                <div>
                  <h2 class="text-xl font-medium text-gray-900">Invited Users</h2>
                  <p class="text-gray-600 mt-1">Users who registered using your invitation links</p>
                </div>
                <div class="flex items-center space-x-4">
                  <el-input v-model="searchQuery" placeholder="Search users" class="w-64" clearable @keyup.enter="handleQuery" @clear="handleQuery">
                    <template #prefix>
                      <el-icon><Search /></el-icon>
                    </template>
                  </el-input>
                </div>
              </div>
              <div class="p-6">
                <el-table :data="tableList" style="width: 100%" v-loading="loading" border>
                  <el-table-column prop="userName" label="Username">
                    <template #default="scope">
                      {{ scope.row?.userName ? fnStringMail(scope.row?.userName) : '-' }}
                    </template>
                  </el-table-column>
                  <el-table-column prop="createTime" label="Registration Date" />
                </el-table>
                <div class="mt-4 flex justify-end">
                  <paginationFeature
                    style="margin-top: 5px;"
                    v-show="total > 0"
                    :total="total"
                    layout="total, sizes, prev, pager, next"
                    v-model:page="queryParams.pageNum"
                    v-model:limit="queryParams.pageSize"
                    @pagination="getList"
                  />
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import moment from 'moment';
import LeftNavView from "@/views/common/pc/leftNav.vue";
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
    tableList.value = res.rows || [];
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

<style lang="scss" scoped>
// :deep.grade-content {}
.grade-card-box {
  background-color: #fff;
  padding: 30px 20px 30px;
  border-radius: 8px;
  overflow: hidden;
  // border: 1px solid #dddddd;
  // box-shadow: 0 0 30px rgba(0, 0, 0, 0.08);
  position: relative;
  .rule-box {
    cursor: pointer;
    position: absolute;
    top: 12px;
    right: 20px;
    i {
      font-size: 18px;
      color: var(--theme-green);
    }
  }
}
.grade-top-box {
  .profile-img {
    width: 64px;
    height: 64px;
    margin-right: 16px;
    border-radius: 50%;
    background-color: #dddddb;
    overflow: hidden;
  }
  .text-cont {
    color: rgb(75, 85, 99);
    h3 {
      color: rgb(17, 24, 39);
    }
  }
}
.grade-cell-box {
  overflow: hidden;
  margin-top: 20px;
  .cell-box-cont {
    margin-bottom: 10px;
    background-color: rgb(249, 250, 251);
    border-radius: 8px;
    box-sizing: border-box;
    padding: 18px 20px;
    flex-direction: column;
    align-items: flex-start;
    min-height: 100%;
    h3 {
      margin-top: 6px;
    }
  }
}
:deep.progress-bar-box {
  margin-top: 18px;
  .el-col-5{
    width: 20%;
    max-width: 20%;
    display: flex;
    justify-content: center;
  }
  .bar-text-box {
    h3 {
      color: #000;
      margin-bottom: 3px;
      &.act {
        color: var(--theme-green);
      }
    }
  }
  .bar-main-box {
    margin-top: 12px;
    position: relative;
    border-radius: 10px;
    overflow: hidden;
    .bar-main-bg {
      position: relative;
      z-index: 111;
      width: 100%;
      height: 12px;
      border-radius: 10px;
      background-color: rgb(229, 231, 235);
    }
    .bar-main-body {
      position: absolute;
      z-index: 333;
      top: 0;
      left: 0;
      width: 0%;
      height: 100%;
      background-color: var(--theme-green);
    }
  }
}
.benefit-box {
  margin-top: 30px;
  .benefit-box-cont {
    min-height: 100%;
    box-sizing: border-box;
    padding: 15px 5px 10px;
    background-color: rgb(249, 250, 251);
    border-radius: 8px;
    overflow: hidden;
    position: relative;
    .icon-box {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background-color: rgba(0, 128, 22, 0.1);
      margin: 0 auto;
      i {
        color: var(--theme-green);
      }
    }
    h3 {
      margin-top: 10px;
    }
    p {
      margin-top: 3px;
    }
  }
  .hide-box {
    position: relative;
    .benefit-box-cont {
      opacity: 0.4;
    }
    &::after {
      content: "Next Level";
      position: absolute;
      top: 2px;
      right: 13px;
      font-size: 12px;
      line-height: 1.3;
      color: #666;
    }
  }
}
//
.el-input :deep(.el-input__wrapper) {
  border-radius: 0.375rem;
}
.el-button.bg-\[\#008016\] {
  background-color: #008016;
}
.el-button.bg-\[\#008016\]:hover {
  background-color: #006012;
}
.el-button.bg-\[\#008016\]:focus {
  background-color: #006012;
}
.el-button.bg-\[\#008016\]:active {
  background-color: #004c0e;
}
.el-table :deep(.el-table__header) {
  background-color: #f9fafb;
}
.el-table :deep(th) {
  font-weight: 600;
  color: #374151;
}
.el-pagination :deep(.el-pagination__total) {
  font-weight: 500;
}
.el-select :deep(.el-input__wrapper) {
  border-radius: 0.375rem;
}
</style>
