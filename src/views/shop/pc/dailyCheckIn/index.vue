<template>
  <!-- 每日签到 -->
  <div class="daily-check-in-pc">
    <div class="clearfix com-leftnav-cont">
      <div class="leftnav-box">
        <LeftNavView :navActive="7"></LeftNavView>
      </div>
      <div class="right-content grade-content">
        <div class="checkin-content">
          <!-- 标题 -->
          <div class="title-content">
            <h3 class="font-size-18 font-line-1-3 font-weight-600">Daily Check-in</h3>
            <div class="flex-normal">
              <h5 class="font-size-12 font-line-1-3 font-weight-600">
                Welcome back,
                <span style="color: var(--theme-green);">
                  {{ userStore?.userInfo?.firstName && userStore?.userInfo?.lastName ? (userStore?.userInfo?.lastName + ' ' + userStore?.userInfo?.firstName ) : ''}}
                </span>
              </h5>
              <div class="font-size-12 font-line-1-3 font-weight-600 flex-normal piont-box">
                <van-icon class="font-size-14 font-weight-600" style="margin-right: 3px;margin-top: -2px;" name="star-o" />
                <p>{{ userStore?.pointsCount || 0 }} Points</p>
              </div>
            </div>
          </div>
          <!-- 内容 -->
          <div class="checkin-content-cont">
            <!-- 签到 -->
            <div class="checkin-com-box checkin-day-box">
              <div class="text-box">
                <h3 class="font-size-16 font-line-1-3 font-weight-600">Today's Check-in Status</h3>
                <div class="icon-box">
                  <div class="font-line-12 font-line-1-3 icon-li" v-if="!userStore?.signInFlag">
                    <div class="icon-gray"></div>
                    Not checked-in
                  </div>
                  <div class="font-line-12 font-line-1-3 icon-li" v-else>
                    <div class="icon-gray" style="background-color: red;"></div>
                    signed in
                  </div>
                  <div class="font-line-12 font-line-1-3 icon-li" v-if="userStore?.signInLastTime">
                    <el-icon style="color: #F2A840;"><Timer /></el-icon>
                    Last check-in: {{ userStore?.signInLastTime }}
                  </div>
                </div>
              </div>
              <div class="font-line-12 font-line-1-3 btn-li" :class="userStore?.signInFlag ? 'disable' : ''" @click="fnCheckInNow">Check In Now</div>
            </div>
            <!-- 连签 -->
            <div class="checkin-com-box gift-box">
              <div class="title-box">
                <h3 class="font-size-16 font-line-1-3 font-weight-600">Weekly Check-in Progress</h3>
                <div class="font-line-12 font-line-1-3 font-weight-600 icon-li" style="margin: 0;">
                  <el-icon style="color: var(--theme-green);"><Calendar /></el-icon>
                  Current total: <span style="color: var(--theme-green);margin-left: 5px;">{{ userStore?.signInCount || 0 }} days</span>
                </div>
              </div>
              <div class="progress-bar-content">
                <div class="progress-bar-box">
                  <div class="progress-bar-box-cont">
                    <div class="bar-cont">
                      <div class="bar-cont-box" :style="`width: calc(100% / 7 * ${ (userStore?.signInCount || 0) % 7 });`"></div>
                    </div>
                  </div>
                </div>
                <div class="progress-bar-text-box">
                  <div class="progress-bar-text-box-cont">
                    <div
                      class="progress-bar-li"
                      :class="{ 'hover': item == ((userStore?.signInCount || 0) % 7), 'active': item < ((userStore?.signInCount || 0) % 7) }"
                      v-for="item in 7"
                      :key="item"
                    >
                      <div class="flex-normal font-size-14 font-line-1-1 icon-box">
                        <template v-if="item < ((userStore?.signInCount || 0) % 7)">
                          <el-icon><Check /></el-icon>
                        </template>
                        <template v-else>
                          {{ item }}
                        </template>
                      </div>
                      <p class="font-size-12 font-line-1-3">Day {{ item }}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div class="gift-box-cont">
                <div class="icon-box">
                  <img src="@/assets/icons/png/woodbx.png" />
                </div>
                <p class="font-size-14 font-line-1-3" style="margin-top: 8px;">Complete 7 days to unlock</p>
                <p class="font-size-14 font-line-1-3" style="margin-top: 10px;">
                  Complete 7 days in total to unlock the surprise treasure chest (5 points)
                </p>
              </div>
            </div>
            <!-- 累签 -->
            <div class="checkin-com-box checkin-continuous-box">
              <h3 class="font-size-16 font-line-1-3 font-weight-600">Achievement Milestones</h3>
              <div class="checkin-continuous-box-cont">
                <el-row :gutter="15">
                  <el-col :span="8">
                    <div class="checkin-continuous-li">
                      <h5 class="font-size-14 font-line-1-3 font-weight-600">
                        <el-icon><Box /></el-icon>
                        7 Days Total
                      </h5>
                      <div class="progress-cont">
                        <el-icon class="font-size-12 icon-bg"><Box /></el-icon>
                        <div class="progress-box">
                          <div class="progress-box-act" :style="`width: calc(100% / 7 * ${ ((userStore?.signInCount || 0) % 7) });`"></div>
                        </div>
                        <div class="font-size-12 font-line-1-3 text-box">
                          <h6>Progress</h6>
                          <p>{{ (userStore?.signInCount || 0) % 7 }}/7 days</p>
                        </div>
                      </div>
                      <div class="font-size-12 font-line-1-3 reward-box">
                        <van-icon name="star-o" />
                        Reward: 5 points
                      </div>
                    </div>
                  </el-col>
                  <el-col :span="8">
                    <div class="checkin-continuous-li">
                      <h5 class="font-size-14 font-line-1-3 font-weight-600">
                        <el-icon><Medal /></el-icon>
                        30 Days Total
                      </h5>
                      <div class="progress-cont">
                        <el-icon class="font-size-12 icon-bg"><Medal /></el-icon>
                        <div class="progress-box">
                          <div class="progress-box-act" :style="`width: calc(100% / 30 * ${ ((userStore?.signInCount || 0) % 30) });`"></div>
                        </div>
                        <div class="font-size-12 font-line-1-3 text-box">
                          <h6>Progress</h6>
                          <p>{{ (userStore?.signInCount || 0) % 30 }}/30 days</p>
                        </div>
                      </div>
                      <div class="font-size-12 font-line-1-3 reward-box">
                        <van-icon name="star-o" />
                        Reward: 20 points
                      </div>
                    </div>
                  </el-col>
                  <el-col :span="8">
                    <div class="checkin-continuous-li">
                      <h5 class="font-size-14 font-line-1-3 font-weight-600">
                        <el-icon><Trophy /></el-icon>
                        360 Days Total
                      </h5>
                      <div class="progress-cont">
                        <el-icon class="font-size-12 icon-bg"><Trophy /></el-icon>
                        <div class="progress-box">
                          <div class="progress-box-act" :style="`width: calc(100% / 360 * ${ ((userStore?.signInCount || 0) % 360) });`"></div>
                        </div>
                        <div class="font-size-12 font-line-1-3 text-box">
                          <h6>Progress</h6>
                          <p>{{ (userStore?.signInCount || 0) % 360 }}/360 days</p>
                        </div>
                      </div>
                      <div class="font-size-12 font-line-1-3 reward-box">
                        <van-icon name="star-o" />
                        Reward: 100 points
                      </div>
                    </div>
                  </el-col>
                </el-row>
              </div>
            </div>
            <!-- 附加 -->
            <el-row :gutter="18" style="margin-top: 18px;">
              <el-col :span="8">
                <div class="checkin-com-box activity-box" style="min-height: 100%;">
                  <h3 class="font-size-16 font-line-1-3 font-weight-600">Sign-In Rewards</h3>
                  <div class="activity-box-cont">
                    <div class="activity-li" v-for="item in pointList" :key="item?.id">
                      <div class="text-cont">
                        <h3 class="font-size-12 font-line-1-3 font-weight-600" v-if="item?.points == 5">7 Days Total</h3>
                        <h3 class="font-size-12 font-line-1-3 font-weight-600" v-else-if="item?.points == 20">30 Days Total</h3>
                        <h3 class="font-size-12 font-line-1-3 font-weight-600" v-else-if="item?.points == 100">360 Days Total</h3>
                        <h3 class="font-size-12 font-line-1-3 font-weight-600" v-else>Sign In</h3>
                        <p class="font-size-10 font-line-1-3">{{ item?.createTime || '' }}</p>
                      </div>
                      <div class="font-size-12 font-line-1-3 font-weight-600 poins-cont">+{{ item?.points || 0 }} pts</div>
                    </div>
                  </div>
                </div>
              </el-col>
              <el-col :span="16">
                <div class="checkin-com-box rules-box" style="min-height: 100%;">
                  <h3 class="font-size-16 font-line-1-3 font-weight-600">Daily Sign-In Rules</h3>
                  <div class="rules-box-cont">
                    <div class="rules-li" v-for="(item, index) in rulesList" :key="index">
                      <div class="icon-box">
                        <div class="font-size-12 font-line-1-3 font-weight-600 flex-normal icon-text">{{ index + 1 }}</div>
                      </div>
                      <div class="text-box">
                        <h3 class="font-size-12 font-line-1-3 font-weight-600">{{ item?.label || '' }}</h3>
                        <p class="font-size-12 font-line-1-3">{{ item?.describe || '' }}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </el-col>
            </el-row>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast } from "vant";
import { useI18n } from 'vue-i18n';
import LeftNavView from "@/views/common/pc/leftNav.vue";
import { checkInNow, getPointsdetailsList } from '@/api/shop/common';
import useUserStore from '@/store/modules/user';
const { t } = useI18n();
const userStore = useUserStore();
const route = useRoute();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

// 签到规则
const rulesList = ref([
  {
    label: 'Daily Login',
    describe: 'Members must log in to the platform daily to complete the sign-in process.',
  },
  {
    label: '7-Day Cumulative Sign-In Bonus',
    describe: 'After accumulating a total of 7 sign-in days, members will receive a bonus gift package containing 5 points.',
  },
  {
    label: '30-Day Cumulative Sign-In Bonus',
    describe: 'After accumulating a total of 30 sign-in days, members will receive an additional bonus gift package containing 20 points.',
  },
  {
    label: '360-Day Cumulative Sign-In Bonus',
    describe: 'After accumulating a total of 360 sign-in days, members will receive an exclusive bonus gift package containing 100 points.',
  }
] as any);

// 签到
const fnCheckInNow = () => {
  if(userStore?.signInFlag) return;
  checkInNow().then((res: any) => {
    Toast({
      className: 'hierarchy',
      type: 'success',
      message: proxy?.$commonTitObj?.common?.successOperationText || ''
    });
    refresh();
  })
}

// 签到积分明细
const pointList = ref([] as any);
const fnGetPointsdetailsList = () => {
  getPointsdetailsList({
    pageNum: 1,
    pageSize: 10,
    source: 1,
  }).then((res) => {
    pointList.value = res?.rows || [];
  })
}

// 刷新
const refresh = () => {
  userStore?.fnPointsCount();
  userStore?.fnSignInFlag();
  userStore?.fnSignInLastTime();
  userStore?.fnSignInCount();
  fnGetPointsdetailsList();
}

onMounted(() => {
  refresh();
});
</script>

<style lang="scss" scoped>
.checkin-content {
  background: #f9fafb;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  overflow: hidden;
  .title-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: #fff;
    box-sizing: border-box;
    padding: 10px 15px;
    color: #000;
    // box-shadow: 0 0 3px rgba(0, 0, 0, 0.1);
    .piont-box {
      margin-left: 15px;
      color: var(--theme-green);
      background-color: rgb(243, 244, 246);
      padding: 5px 12px;
      border-radius: 20px;
    }
  }
  .checkin-content-cont {
    box-sizing: border-box;
    padding: 20px 15px;
  }
}
.checkin-com-box {
  background-color: #fff;
  box-sizing: border-box;
  padding: 15px;
  border-radius: 8px;
  // box-shadow: 0 2px 10px 3px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  margin-top: 18px;
  &:first-child {
    margin-top: 0;
  }
}
.checkin-day-box {
  .text-box {
    float: left;
    width: calc(100% - 110px);
  }
  .btn-li {
    cursor: pointer;
    float: right;
    color: #fff;
    background-color: var(--theme-green);
    box-sizing: border-box;
    padding: 8px 12px;
    &.disable {
      cursor: not-allowed;
      opacity: 0.6;
    }
  }
}
.icon-li {
  display: inline-flex;
  vertical-align: top;
  justify-content: flex-start;
  align-items: center;
  margin-right: 15px;
  margin-top: 3px;
  color: rgb(75, 85, 99);
  .icon-gray {
    width: 9px;
    height: 9px;
    background-color: rgb(209, 213, 219);
    border-radius: 50%;
    margin-right: 5px;
  }
  &>i {
    margin-right: 3px;
  }
}
.gift-box {
  .title-box {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
.progress-bar-content {
  margin-top: 20px;
  .progress-bar-box {
    overflow: hidden;
    border-radius: 10px;
    .progress-bar-box-cont {
      width: calc(((100% - 34px) / 6) * 7);
      margin-left: calc(34px - ((100% - 34px) / 6));
    }
    .bar-cont {
      width: 100%;
      height: 10px;
      background-color: rgb(229, 231, 235);
      position: relative;
      .bar-cont-box {
        position: absolute;
        top: 0;
        left: 0;
        width: 0;
        height: 100%;
        background-color: var(--theme-green);
        border-radius: 10px;
      }
    }
  }
  .progress-bar-text-box {
    overflow: hidden;
    margin-top: 20px;
    .progress-bar-text-box-cont {
      width: calc(((100% - 34px) / 6) * 7);
      margin-left: calc(34px - ((100% - 34px) / 6));
    }
    .progress-bar-li {
      cursor: pointer;
      display: inline-block;
      vertical-align: top;
      width: calc(100% / 7);
      box-sizing: border-box;
      padding-right: 1px;
      overflow: hidden;
      .icon-box {
        float: right;
        width: 32px;
        height: 32px;
        box-sizing: border-box;
        border: 2px solid #E9EBEE;
        border-radius: 50%;
        margin-bottom: 2px;
        color: #585F6D;
      }
      p {
        color: #626876;
        float: right;
        width: 100%;
        text-align: right;
      }
      &.active {
        .icon-box {
          color: var(--theme-green);
          background-color: rgb(230, 244, 232);
          border-color: var(--theme-green);
        }
      }
      &.hover {
        .icon-box {
          background-color: rgb(230, 244, 232);
          border-color: var(--theme-green);
        }
      }
    }
  }
}
.gift-box-cont {
  box-sizing: border-box;
  padding-top: 15px;
  text-align: center;
  .icon-box {
    width: 100%;
    height: 60px;
    img {
      display: block;
      margin: 0 auto;
      width: auto;
      height: 100%;
    }
  }
}
.checkin-continuous-box-cont {
  padding-top: 10px;
  .checkin-continuous-li {
    margin-top: 10px;
    border-radius: 8px;
    // box-shadow: 0 0 3px rgba(0, 0, 0, 0.08);
    box-sizing: border-box;
    padding: 13px 13px 33px;
    background-image: linear-gradient(to right bottom, rgb(230, 244, 232) 20%, rgb(255, 255, 255) 100%);
    h5 {
      i {
        color: var(--theme-green);
        margin-left: 2px;
        transform: translateY(2px);
      }
    }
    .progress-cont {
      padding-top: 8px;
      position: relative;
      .icon-bg {
        position: absolute;
        top: -4px;
        right: 12px;
        color: var(--theme-green);
        opacity: 0.2;
      }
      .progress-box {
        width: 100%;
        height: 6px;
        background-color: rgb(229, 231, 235);
        position: relative;
        border-radius: 10px;
        overflow: hidden;
        .progress-box-act {
          position: absolute;
          top: 0;
          left: 0;
          width: 0;
          height: 100%;
          border-radius: 10px;
          background-color: var(--theme-green);
        }
      }
    }
    .text-box {
      margin-top: 5px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: #3B4351;
      p {
        color: var(--theme-green);
      }
    }
    .reward-box {
      margin-top: 6px;
      color: #2A3240;
      i {
        color: #ED8B00;
      }
    }
  }
}
.activity-box-cont {
  .activity-li {
    display: flex;
    justify-content: space-between;
    box-sizing: border-box;
    padding: 8px 0;
    border-top: 1px solid rgb(221, 221, 221);
    &:first-child {
      border: 0;
    }
    .text-cont {
      color: #000;
      p {
        color: #5D6472;
      }
    }
    .poins-cont {
      color: var(--theme-green);
    }
  }
}
.rules-box-cont {
  .rules-li {
    overflow: hidden;
    margin-top: 10px;
    .icon-text {
      float: left;
      background-color: #E1F2E2;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      color: var(--theme-green);
    }
    .text-box {
      float: right;
      width: calc(100% - 34px);
    }
  }
}
</style>
