<template>
  <div class="point-details-wrap">
    <NavBarView title="Point Details"></NavBarView>
    <div class="point-details-wrap-cont">
      <div class="point-details-content">
        <div class="point-details-card">
          <div class="fixed-box">
            <!-- 标题 -->
            <div class="font-size-18 font-line-1-2 font-weight-600 title-box">
              <div>
                <h3 class="font-size-12 font-line-1-3 font-weight-400" style="margin-bottom: 5px;">Available Points:</h3>
                <p class="font-size-28 font-line-1-0">{{ userStore?.pointsCount || 0 }}</p>
              </div>
              <div class="btn-box">
                <div
                  v-if="userStore?.rolesFlag != 'sales'"
                  class="flex-normal font-size-12 font-line-1-3 btn-li"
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
                    @click="tabsActive = item?.value || 0"
                  >
                    {{ item?.name || '' }}
                  </div>
                </el-col>
              </el-row>
            </div>
          </div>
          <!-- 对应选项卡内容 -->
          <div class="tabs-our-content">
            <PointsDetailsListView :tabsActive="tabsActive"></PointsDetailsListView>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast } from "vant";
import { useI18n } from 'vue-i18n';
import NavBarView from "@/views/common/wrap/navBar.vue";
import PointsDetailsListView from "./list.vue";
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

onMounted(() => {
  userStore?.fnPointsCount();
});
</script>

<style scoped lang="scss">
.fixed-box {
  position: fixed;
  z-index: 999;
  top: calc(env(safe-area-inset-top, 0) + 46px);
  // top: 46px;
  left: 0;
  width: 100%;
}
.point-details-card {
  padding-top: 102px;
  box-sizing: border-box;
  // border-radius: 8px;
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
    color: #fff;
    background-color: var(--theme-green);
    height: 32px;
    border: 1px solid #fff;
    box-sizing: border-box;
    border-radius: 16px;
    padding: 0 15px;
  }
}
.tabs-our-box {
  background-color: #fff;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
  .tabs-our-li {
    cursor: pointer;
    text-align: center;
    box-sizing: border-box;
    padding: 8px 0 8px 0;
    position: relative;
    &::after {
      content: "";
      position: absolute;
      bottom: 0;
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
.tabs-our-cont-box {
  border-bottom: 1px solid rgb(243, 244, 246);
  padding-top: 15px;
  padding-bottom: 7px;
  color: rgb(75, 85, 99);
  &:last-child {
    border: 0;
  }
  h3 {
    color: var(--theme-green);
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
