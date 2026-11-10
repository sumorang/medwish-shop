<template>
  <!-- 每日签到 -->
  <div class="daily-check-in-wrap">
    <NavBarView title="Daily Check-in" :titleLeft="true"></NavBarView>
    <!-- <div class="font-size-12 font-line-1-3 text-uniline points-nav-box">
      <el-icon><GoldMedal /></el-icon>
      {{ userStore?.pointsCount || 0 }} Points
    </div> -->
    <div class="daily-check-in-wrap-content">
      <el-row :gutter="10">
        <el-col :span="12">
          <p class="font-size-12 font-line-1-3">Available Points</p>
          <h3 class="font-size-20 font-line-1-3 font-weight-600" style="color: var(--theme-green);margin-top: 5px;">
            {{ userStore?.pointsCount || 0 }}<span class="font-size-12 font-line-1-3"> Points</span>
          </h3>
        </el-col>
        <el-col :span="12" style="text-align: right;">
          <p class="font-size-12 font-line-1-3">Total Check-ins</p>
          <h3 class="font-size-18 font-line-1-3 font-weight-600" style="margin-top: 5px;">
            {{ userStore?.signInCount || 0 }} <span class="font-size-12 font-line-1-3"> Days</span>
          </h3>
        </el-col>
      </el-row>
      <!-- 每日签到 -->
      <div class="checkin-day-box">
        <div class="title-cont">
          <h3 class="font-size-14 font-line-1-3 font-weight-600">Today's Check-in</h3>
          <p class="font-size-12 font-line-1-3 font-weight-600" v-if="userStore?.signInLastTime">{{ userStore?.signInLastTime }}</p>
        </div>
        <!-- 签到过就禁用 -->
        <div class="font-size-12 font-line-1-3 btn-li" :class="userStore?.signInFlag ? 'disable' : ''" @click="fnCheckInNow">Check In Now</div>
      </div>
      <!-- 连签 -->
      <div class="checkin-continuous-box" v-if="dayList && dayList.length > 0">
        <h3 class="font-size-14 font-line-1-3 font-weight-600" style="margin-bottom: 10px;">Check-in History</h3>
        <div class="flex-normal checkin-continuous-box-cont">
          <div class="checkin-continuous-li" :class="{ 'act': index < ((userStore?.signInCount || 0) % 7) }" v-for="(item, index) in 7" :key="item">
            <p class="font-size-10 font-line-1-3">Day {{ item }}</p>
            <div class="font-size-14 font-line-1-3 flex-normal text-box" v-if="index < ((userStore?.signInCount || 0) % 7)">
              <el-icon><Check /></el-icon>
            </div>
            <div class="font-size-14 font-line-1-3 flex-normal text-box" v-else>{{ item }}</div>
          </div>
        </div>
        <div class="treasure-box">
          <div class="icon-box">
            <img src="@/assets/icons/png/woodbx.png" />
          </div>
          <p class="font-size-12 font-line-1-3" style="margin-top: 3px;">Complete 7 days to unlock</p>
          <p class="font-size-12 font-line-1-2" style="margin-top: 5px;">Complete 7 days in total to unlock the surprise treasure chest (5 points)</p>
        </div>
      </div>
      <!-- 累签 -->
      <h3 class="font-size-16 font-line-1-3 font-weight-600" style="margin-top: 20px;margin-bottom: 15px;">Reward Progress</h3>
      <div class="gift-li">
        <div class="text-cont">
          <h3 class="font-size-14 font-line-1-3 font-weight-600">
            7-Day Challenge
            <span class="font-size-10 font-size-1-3 font-weight-400">Basic</span>
          </h3>
          <h5 class="font-size-12 font-line-1-2">Complete the cumulative 7 days to unlock a mysterious box</h5>
          <div class="gift-nav-box">
            <div class="font-size-12 font-line-1-3 gift-nav-li">
              <el-icon><GoldMedal /></el-icon>
              5 Points
            </div>
            <div class="font-size-12 font-line-1-3 gift-nav-li">
              <el-icon><Calendar /></el-icon>
              {{ ((userStore?.signInCount || 0) % 7) }}/7 Days
            </div>
          </div>
          <div class="progress-box">
            <div class="progress-box-act" :style="`width: calc(100% / 7 * ${ (userStore?.signInCount || 0) % 7 });`"></div>
          </div>
        </div>
        <div class="icon-box">
          <img src="@/assets/icons/png/woodbx.png" />
        </div>
      </div>
      <div class="gift-li blue">
        <div class="text-cont">
          <h3 class="font-size-14 font-line-1-3 font-weight-600">
            30-Day Challenge
            <span class="font-size-10 font-size-1-3 font-weight-400">Advanced</span>
          </h3>
          <h5 class="font-size-12 font-line-1-2">Complete 30 days to earn a significant point bonus</h5>
          <div class="gift-nav-box">
            <div class="font-size-12 font-line-1-3 gift-nav-li">
              <el-icon><GoldMedal /></el-icon>
              20 Points
            </div>
            <div class="font-size-12 font-line-1-3 gift-nav-li">
              <el-icon><Calendar /></el-icon>
              {{ ((userStore?.signInCount || 0) % 30) }}/30 Days
            </div>
          </div>
          <div class="progress-box">
            <div class="progress-box-act" :style="`width: calc(100% / 30 * ${ (userStore?.signInCount || 0) % 30 });`"></div>
          </div>
        </div>
        <div class="icon-box">
          <img src="@/assets/icons/png/silverbx.png" />
        </div>
      </div>
      <div class="gift-li purple">
        <div class="text-cont">
          <h3 class="font-size-14 font-line-1-3 font-weight-600">
            360-Day Challenge
            <span class="font-size-10 font-size-1-3 font-weight-400">Premium</span>
          </h3>
          <h5 class="font-size-12 font-line-1-2">Complete a full year challenge formaximum rewards</h5>
          <div class="gift-nav-box">
            <div class="font-size-12 font-line-1-3 gift-nav-li">
              <el-icon><GoldMedal /></el-icon>
              100 Points
            </div>
            <div class="font-size-12 font-line-1-3 gift-nav-li">
              <el-icon><Calendar /></el-icon>
              {{ ((userStore?.signInCount || 0) % 360) }}/360 Days
            </div>
          </div>
          <div class="progress-box">
            <div class="progress-box-act" :style="`width: calc(100% / 360 * ${ (userStore?.signInCount || 0) % 360 });`"></div>
          </div>
        </div>
        <div class="icon-box">
          <img src="@/assets/icons/png/goldbx.png" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import moment from "moment";
import { Toast } from "vant";
import { useI18n } from 'vue-i18n';
import NavBarView from "@/views/common/wrap/navBar.vue";
import { checkInNow } from '@/api/shop/common';
import useUserStore from '@/store/modules/user';
const { t } = useI18n();
const userStore = useUserStore();
const route = useRoute();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

// 小型日历 - 暂时没用上
const dayList = ref([] as any);
const weekList = ref(['S', 'M', 'T', 'W', 'T', 'F', 'S'] as any);
const fnCalendar = () => {
  let dataNow = new Date() as any;
  let resArr = [] as any;
  for (let i = 0; i < 7; i++) {
    let timeStr = moment(dataNow).subtract(i, 'days').format('YYYY-MM-DD HH:mm:ss');
    let dayStr = moment(dataNow).subtract(i, 'days').format('DD');
    let weekIndex = new Date(timeStr).getDay();
    resArr.push({
      time: timeStr,
      day: dayStr,
      weekIndex
    });
  }
  dayList.value = resArr.reverse();
}
fnCalendar();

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

// 刷新
const refresh = () => {
  userStore?.fnPointsCount();
  userStore?.fnSignInFlag();
  userStore?.fnSignInLastTime();
  userStore?.fnSignInCount();
}

onMounted(() => {
  refresh();
});
</script>

<style lang="scss" scoped>
.treasure-box {
  margin-top: 12px;
  border-top: 1px solid rgb(221, 221, 221);
  text-align: center;
  .icon-box {
    padding-top: 10px;
    height: 60px;
    img {
      margin: 0 auto;
      display: block;
      height: 100%;
      width: auto;
    }
  }
}
.points-nav-box {
  position: fixed;
  z-index: 1000;
  top: calc(env(safe-area-inset-top, 0) + 10px);
  // top: 10px;
  right: 10px;
  color: #fff;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 24px;
  box-sizing: border-box;
  padding: 5px 10px;
  max-width: 50%;
  i {
    transform: translateY(1px);
  }
}
.daily-check-in-wrap {
  background-color: #F7F9FA;
  min-height: calc(100vh - 50px);
  box-sizing: border-box;
}
.daily-check-in-wrap-content {
  box-sizing: border-box;
  padding: 15px;
}
.checkin-day-box {
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.01);
  margin-top: 15px;
  box-sizing: border-box;
  padding: 15px;
  .title-cont {
    display: flex;
    justify-content: space-between;
    align-items: center;
    p {
      color: #585F6D;
    }
  }
  .btn-li {
    cursor: pointer;
    margin-top: 10px;
    background-color: var(--theme-green);
    border-radius: 8px;
    color: #fff;
    text-align: center;
    box-sizing: border-box;
    padding: 10px 10px;
    &.disable {
      cursor: not-allowed;
      opacity: 0.6;
    }
  }
}
.gift-li {
  margin-bottom: 15px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.01);
  box-sizing: border-box;
  padding: 15px;
  overflow: hidden;
  .icon-box {
    float: right;
    width: 58px;
    height: auto;
    img {
      display: block;
      width: 100%;
      height: auto;
    }
  }
  .text-cont {
    float: left;
    width: calc(100% - 65px);
    h3 {
      color: #000;
      &>span {
        display: inline-block;
        vertical-align: top;
        color: var(--theme-green);
        background-color: #E8F0E6;
        box-sizing: border-box;
        padding: 2px 8px;
        border-radius: 10px;
        margin-left: 5px;
      }
    }
    h5 {
      color: #3B4351;
      margin-top: 3px;
    }
  }
  .gift-nav-box {
    margin-top: 5px;
    text-align: left;
    .gift-nav-li {
      display: inline-block;
      vertical-align: top;
      box-sizing: border-box;
      margin-top: 5px;
      padding: 0 10px;
      position: relative;
      &::before {
        content: "";
        position: absolute;
        top: 2px;
        bottom: 2px;
        left: 0;
        width: 1px;
        height: calc(100% - 4px);
        background-color: #C7CBD3;
      }
      &:first-child {
        color: var(--theme-green);
        padding-left: 0;
        &::before {
          opacity: 0;
        }
      }
      &>i {
        transform: translateY(2px);
      }
    }
  }
  .progress-box {
    margin-top: 8px;
    height: 6px;
    border-radius: 10px;
    background-color: #DFE1E6;
    overflow: hidden;
    position: relative;
    .progress-box-act {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      width: 0;
      height: 100%;
      border-radius: 10px;
      background-color: var(--theme-green);
    }
  }
  &.blue {
    .text-cont h3>span {
      background-color: #D3E5FF;
      color: #2F6DF7;
    }
    .progress-box .progress-box-act {
      background-color: #2F6DF7;
    }
  }
  &.purple {
    .text-cont h3>span {
      background-color: #EFE1FF;
      color: #7A18E9;
    }
    .progress-box .progress-box-act {
      background-color: #7A18E9;
    }
  }
}
.checkin-continuous-box {
  margin-top: 15px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.01);
  box-sizing: border-box;
  padding: 15px;
  overflow: hidden;
  .checkin-continuous-box-cont {
    width: calc((100% + (100% - 36px * 7) / 6));
    margin-left: calc((100% - 36px * 7) / -12);
    .checkin-continuous-li {
      width: calc(100% / 7);
      display: flex;
      flex-direction: column;
      align-items: center;
      .text-box {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        overflow: hidden;
        background-color: #F0F1F4;
        color: #8B92A0;
      }
      &>p {
        color: #5B626F;
        text-align: center;
        margin-bottom: 3px;
      }
      &.act {
        .text-box {
          background-color: var(--theme-green);
          color: #fff;
        }
      }
    }
  }
}
</style>
