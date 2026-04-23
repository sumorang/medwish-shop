<template>
  <div class="point-details-pc">
    <div class="clearfix com-leftnav-cont">
      <div class="leftnav-box">
        <LeftNavView :navActive="11"></LeftNavView>
      </div>
      <div class="right-content">
        <!-- 内容 -->
        <div class="point-details-content">
          <div class="point-details-card">
            <!-- 标题 -->
            <!-- <h3 class="font-size-18 font-line-1-2 font-weight-600 title-box">
              <span class="font-size-12 font-line-1-3 font-weight-400">Available Points: </span>
              <div class="font-size-12">{{ '5521' }}</div>
              <div class="flex items-center font-weight-400">
                <span class="font-size-14">Available Points:</span>
                <span class="font-size-20 font-weight-600" style="margin-left: 5px;">{{ '5521' }}</span>
              </div>
            </h3> -->
            <div class="font-size-18 font-line-1-2 font-weight-600 title-box">
              <div>
                <h3 class="font-size-12 font-line-1-3 font-weight-400" style="margin-bottom: 5px;">Available Points:</h3>
                <p class="font-size-28 font-line-1-0">{{ userStore?.pointsCount || 0 }}</p>
              </div>
              <div class="btn-box">
                <div
                  v-if="userStore?.rolesFlag != 'sales'"
                  class="flex-normal font-size-14 font-line-1-3 btn-li"
                  @click="router.push('/withdraw-cash')"
                >
                  Points Withdrawal
                </div>
              </div>
            </div>
            <!-- 选项卡导航 -->
            <div class="tabs-our-box">
              <el-row :gutter="10">
                <el-col :span="8" v-for="item in tabsList" :key="item?.value">
                  <div
                    class="font-size-14 font-line-1-3 tabs-our-li"
                    :class="tabsActive == item?.value ? 'active' : ''"
                    @click="tabsActive = item?.value || 0;"
                  >
                    {{ item?.name || '' }}
                  </div>
                </el-col>
              </el-row>
            </div>
            <!-- 对应选项卡内容 -->
            <div class="tabs-our-content">
              <div class="tabs-our-content-box">
                <h5 class="font-size-12 font-line-1-2">Total {{ total || 0 }} records</h5>
                <template v-if="tabsActive == 0">
                  <div class="tabs-our-cont-box" v-for="(item, index) in listArr" :key="item?.id">
                    <h3 class="font-size-20 font-line-1-3 font-weight-600" style="padding-bottom: 4px;">
                      <span :style="item?.direction == '2' ? 'color: red;' : ''">{{ item?.points || 0 }}</span>
                      <span class="dict-box">
                        <dict-tag :options="shop_points_status" :value="item?.pointsStatus" />
                      </span>
                    </h3>
                    <el-row :gutter="10">
                      <el-col :span="12">
                        <p class="font-size-14 font-line-1-3" style="padding-bottom: 8px;">
                          {{ item?.direction == '2' ? 'Usage': 'Earned' }} Time: {{ item?.createTime || '' }}
                        </p>
                      </el-col>
                      <el-col :span="12">
                        <p class="font-size-14 font-line-1-3 font-align-right" style="padding-bottom: 8px;">
                          Valid From: {{ item?.validFrom || '' }}
                        </p>
                      </el-col>
                      <el-col :span="12">
                        <p class="font-size-14 font-line-1-3" style="padding-bottom: 8px;">Valid Until: {{ item?.validUntil || '' }}</p>
                      </el-col>
                      <el-col :span="12">
                        <p class="font-size-14 font-line-1-3 font-align-right" style="padding-bottom: 8px;">Source: {{ item?.sourceLabel || '' }}</p>
                      </el-col>
                    </el-row>
                  </div>
                </template>
                <div v-else-if="tabsActive == 1" class="tabs-our-timeline-box">
                  <el-timeline style="width: 100%;">
                    <el-timeline-item :timestamp="item?.createTime" placement="top" v-for="item in listArr" :key="item?.id">
                      <div class="tabs-our-timeline-li">
                        <h5 class="font-size-16 font-line-1-3">
                          {{ item?.createTime || '' }}<span class="font-size-20 font-line-1-3 font-weight-600">+{{ item?.points || 0 }}</span>
                        </h5>
                        <p class="font-size-14 font-line-1-3">
                          <el-icon class="font-size-14"><PriceTag /></el-icon>{{ item?.sourceLabel || '' }}
                        </p>
                      </div>
                    </el-timeline-item>
                  </el-timeline>
                </div>
                <template v-else-if="tabsActive == 2">
                  <div class="tabs-our-disappear-box" v-for="(item, index) in listArr" :key="item?.id">
                    <h5 class="font-size-16 font-line-1-3">
                      {{ item?.createTime || ''}}
                      <span class="font-size-20 font-line-1-3 font-weight-600" :class="item?.direction == 3 ? 'grey' : ''">
                        -{{ item?.points || 0 }}
                      </span>
                    </h5>
                    <p class="font-size-14 font-line-1-3" style="padding-bottom: 15px;">
                      <el-icon class="font-size-14"><Timer /></el-icon>{{ item?.sourceLabel || '' }}
                    </p>
                  </div>
                </template>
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
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Col, Toast } from "vant";
import { useI18n } from 'vue-i18n';
import { getPointsdetailsList } from '@/api/shop/common';
import LeftNavView from "@/views/common/pc/leftNav.vue";
import useUserStore from '@/store/modules/user';
import useAppStore from '@/store/modules/app';
import useDialogStore from '@/store/modules/dialog';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const dialogStore = useDialogStore();
const route = useRoute();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
const { shop_points_status } = toRefs<any>(proxy?.useDict("shop_points_status"));

// tabs
const tabsActive = ref(0 as any);
const tabsList = ref([
  {
    name: "All",
    value: 0
  },
  {
    name: "Earned",
    value: 1
  },
  {
    name: "Usage",
    value: 2
  },
] as any);
watch(tabsActive, (val) => {
  fnRefresh();
}, { deep: true });
// list
const listArr = ref([] as any);
const total = ref(0);
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
});
const getList = async () => {
  // Toast.loading({
  //   className: 'hierarchy',
  //   duration: 0,
  //   forbidClick: true,
  //   message: "loading...",
  // });
  await getPointsdetailsList({
    ...queryParams.value,
    tab: tabsActive.value || ''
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
const fnRefresh = () => {
  queryParams.value.pageNum = 1;
  getList();
};
fnRefresh();

onMounted(() => {
  userStore?.fnPointsCount();
});
</script>

<style scoped lang="scss">
.point-details-content {
  box-sizing: border-box;
  padding: 10px 0;
}
.point-details-card {
  box-sizing: border-box;
  border-radius: 8px;
  overflow: hidden;
  background-color: #ddd;
  box-shadow: 0 0 2px rgba(0, 0, 0, 0.1);
  .title-box {
    background-color: var(--theme-green);
    box-sizing: border-box;
    padding: 10px 20px;
    color: #fff;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .btn-li {
    cursor: pointer;
    color: var(--theme-green);
    background: rgb(230, 242, 232);
    height: 32px;
    border: 1px solid #fff;
    box-sizing: border-box;
    border-radius: 16px;
    padding: 0 15px;
    &:hover {
      color: #fff;
      background-color: var(--theme-green);
    }
  }
}
.tabs-our-box {
  background-color: #fff;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
  .tabs-our-li {
    cursor: pointer;
    text-align: center;
    box-sizing: border-box;
    padding: 13px 0 18px 0;
    position: relative;
    &::after {
      content: "";
      position: absolute;
      bottom: 11px;
      left: calc(50% - 25px);
      width: 50px;
      height: 3px;
      background-color: var(--theme-green);
      opacity: 0;
    }
    &.active {
      color: var(--theme-green);
      &::after {
        opacity: 1;
      }
    }
  }
}
.tabs-our-content {
  box-sizing: border-box;
  padding: 10px;
  background-color: rgb(249, 250, 251);
  .tabs-our-content-box {
    background-color: #fff;
    border-radius: 8px;
    overflow: hidden;
    box-sizing: border-box;
    padding: 0 20px 20px;
    &>h5 {
      padding-top: 10px;
      color: rgb(107, 114, 128);
    }
  }
}
:deep.tabs-our-cont-box {
  border-bottom: 1px solid rgb(243, 244, 246);
  padding-top: 15px;
  padding-bottom: 7px;
  color: rgb(75, 85, 99);
  &:last-child {
    border: 0;
  }
  h3 {
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: var(--theme-green);
    .dict-box {
      span {
        background-color: transparent !important;
        border-color: transparent !important;
      }
    }
  }
}
:deep.tabs-our-timeline-box {
  box-sizing: border-box;
  padding: 20px 0 0 5px;
  .el-timeline-item:last-child {
    padding-bottom: 0;
  }
  .el-timeline-item__node {
    background-color: var(--theme-green);
  }
  .el-timeline-item__timestamp.is-top {
    display: none !important;
  }
  .tabs-our-timeline-li {
    background-color: #F9F9F9;
    box-sizing: border-box;
    padding: 15px;
    border-radius: 8px;
    overflow: hidden;
    h5 {
      display: flex;
      justify-content: space-between;
      color: rgb(31, 41, 55);
      margin-bottom: 3px;
      &>span {
        color: var(--theme-green);
      }
    }
    p {
      display: flex;
      justify-content: flex-start;
      align-items: center;
      color: rgb(75, 85, 99);
      &>i {
        margin-right: 5px;
      }
    }
  }
}
.tabs-our-disappear-box {
  border-bottom: 1px solid rgb(243, 244, 246);
  padding-top: 15px;
  color: rgb(75, 85, 99);
  &:last-child {
    border: 0;
  }
  h5 {
    display: flex;
    justify-content: space-between;
    color: rgb(31, 41, 55);
    &>span {
      color: rgb(239, 68, 68);
      &.grey {
        color: rgb(107, 114, 128);
      }
    }
  }
  p {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    color: rgb(75, 85, 99);
    &>i {
      margin-right: 5px;
    }
  }
}
</style>
