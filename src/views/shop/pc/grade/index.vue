<template>
  <!-- 会员等级 -->
  <div class="grade-pc">
    <div class="clearfix com-leftnav-cont">
      <div class="leftnav-box">
        <LeftNavView :navActive="7"></LeftNavView>
      </div>
      <div class="right-content grade-content">
        <!-- 内容 -->
        <div class="grade-card-box">
          <!-- 规则 -->
          <div class="rule-box" @click="router.push('/level-rules')">
            <i class="icon-shop icon-shop-tishi1"></i>
          </div>
          <!-- 头部 -->
          <div class="flex-normal grade-top-box" style="justify-content: space-between;">
            <div class="flex-normal left-img-cont" style="justify-content: flex-start;">
              <div class="huangguang-bef">
                <div class="huangguang-box" v-if="userStore?.userInfo?.yearCard == 'Y'">
                  <i class="icon-shop icon-shop-huangguan2"></i>
                </div>
                <div class="profile-img">
                  <imageCom
                    :src="userStore.userInfo?.avatar"
                    :resizeFlag="[ 70 ]"
                    errorFlag="6"
                    :srcList="[]"
                    fit="cover"
                    :lazy="true"
                    :watermarkFlag="true"
                  />
                </div>
              </div>
              <div class="font-size-12 font-line-1-6 font-align-left text-cont">
                <h3 class="font-size-22 font-line-1-2 font-weight-600">
                  {{ gradeList[((gradeCount || 1) - 1)]?.titleStr || '' }}
                  <span style="margin-left: 3px;color: var(--theme-green);">
                    <van-icon style="margin-left: 2px;" name="star" v-for="item in (gradeCount || 1)" :key="item" />
                  </span>
                  <span
                    class="font-size-12"
                    style="background-color: var(--theme-green);color: #fff;margin: 4px 0 0 5px;padding: 2px 5px;border-radius: 12px;display: inline-block;vertical-align: top;"
                    v-if="userStore?.rolesFlag == 'cp' || userStore?.rolesFlag == 'sales'"
                  >
                    {{ userStore?.rolesFlag == 'cp' ? 'City Partner' : '' }}
                    {{ userStore?.rolesFlag == 'sales' ? 'Sales' : '' }}
                  </span>
                </h3>
                <p>
                  Welcome back,
                  {{ userStore?.userInfo?.firstName && userStore?.userInfo?.lastName ? (userStore?.userInfo?.lastName + ' ' + userStore?.userInfo?.firstName ) : ''}}
                </p>
              </div>
            </div>
            <div class="btn-box">
              <!-- 签到 -->
              <el-button color="#008016" @click="router.push('/daily-check-in')">Check In</el-button>
            </div>
          </div>
          <!-- 中上部 -->
          <div class="grade-cell-box">
            <el-row :gutter="30">
              <el-col :span="8" v-if="userStore?.levelObj?.startTime">
                <div class="flex-normal font-size-12 font-line-1-6 cell-box-cont">
                  <p>Membership Start</p>
                  <h3 class="font-size-20 font-line-1-2 font-weight-600">
                    {{ userStore?.levelObj?.startTime || '' }}
                  </h3>
                </div>
              </el-col>
              <el-col :span="8" v-if="userStore?.levelObj?.endTime">
                <div class="flex-normal font-size-12 font-line-1-6 cell-box-cont">
                  <p>Membership Expires</p>
                  <h3 class="font-size-20 font-line-1-2 font-weight-600">
                    {{ userStore?.levelObj?.endTime || '' }}
                  </h3>
                </div>
              </el-col>
              <el-col :span="8">
                <div class="flex-normal font-size-12 font-line-1-6 cell-box-cont">
                  <p>Current Shopping Points</p>
                  <h3 class="font-size-20 font-line-1-2 font-weight-600">{{ userStore?.pointsCount || 0 }}</h3>
                </div>
              </el-col>
            </el-row>
          </div>
          <!-- 进度条 -->
          <div class="progress-bar-box">
            <el-row :gutter="10" style="width: 120%;margin-left: -10%;">
              <el-col :span="5">
                <div class="font-size-12 font-line-1-6 font-align-left bar-text-box">
                  <h3 class="font-size-14 font-line-1-2" :class="gradeCount >= 1 ? 'act' : ''">
                    1<van-icon style="margin-left: 2px;" name="star-o" />
                  </h3>
                  <p>0 pts</p>
                </div>
              </el-col>
              <el-col :span="5">
                <div class="font-size-12 font-line-1-6 font-align-left bar-text-box">
                  <h3 class="font-size-14 font-line-1-2" :class="gradeCount >= 2 ? 'act' : ''">
                    2<van-icon style="margin-left: 2px;" name="star-o" />
                  </h3>
                  <p>5000 pts</p>
                </div>
              </el-col>
              <el-col :span="5">
                <div class="font-size-12 font-line-1-6 font-align-left bar-text-box">
                  <h3 class="font-size-14 font-line-1-2" :class="gradeCount >= 3 ? 'act' : ''">
                    3<van-icon style="margin-left: 2px;" name="star-o" />
                  </h3>
                  <p>20000 pts</p>
                </div>
              </el-col>
              <el-col :span="5">
                <div class="font-size-12 font-line-1-6 font-align-left bar-text-box">
                  <h3 class="font-size-14 font-line-1-2" :class="gradeCount >= 4 ? 'act' : ''">
                    4<van-icon style="margin-left: 2px;" name="star-o" />
                  </h3>
                  <p>50000 pts</p>
                </div>
              </el-col>
              <el-col :span="5">
                <div class="font-size-12 font-line-1-6 font-align-left bar-text-box">
                  <h3 class="font-size-14 font-line-1-2" :class="gradeCount >= 5 ? 'act' : ''">
                    5<van-icon style="margin-left: 2px;" name="star-o" />
                  </h3>
                  <p>100000 pts</p>
                </div>
              </el-col>
            </el-row>
            <div class="bar-main-box">
              <div class="bar-main-bg"></div>
              <!-- 一星 -->
              <div
                class="bar-main-body"
                v-if="gradeCount == 1 && userStore?.pointsCount >= 0 && userStore?.pointsCount < 5000"
                :style="`width: calc(${ ((userStore?.pointsCount || 0) / 5000 * 100 / 4).toFixed(0) }%);`"
              ></div>
              <!-- 二星 -->
              <div
                class="bar-main-body"
                v-if="gradeCount == 2 && userStore?.pointsCount >= 5000 && userStore?.pointsCount < 20000"
                :style="`width: calc(${ (((userStore?.pointsCount || 0) - 5000) / 15000 * 100 / 4 + 25).toFixed(0) }%);`"
              ></div>
              <!-- 三星 -->
              <div
                class="bar-main-body"
                v-if="gradeCount == 3 && userStore?.pointsCount >= 20000 && userStore?.pointsCount < 50000"
                :style="`width: calc(${ (((userStore?.pointsCount || 0) - 20000) / 30000 * 100 / 4 + 50).toFixed(0) }%);`"
              ></div>
              <!-- 四星 -->
              <div
                class="bar-main-body"
                v-if="gradeCount == 4 && userStore?.pointsCount >= 50000 && userStore?.pointsCount < 100000"
                :style="`width: calc(${ (((userStore?.pointsCount || 0) - 50000) / 50000 * 100 / 4 + 75).toFixed(0) }%);`"
              ></div>
              <!-- 五星 -->
              <div class="bar-main-body" v-if="gradeCount == 5 && userStore?.pointsCount >= 100000" :style="`width: 100%;`"></div>
            </div>
          </div>
          <!-- 会员福利 -->
          <div class="benefit-box">
            <div class="font-size-20 font-line-1-2 font-weight-600 font-align-left">Your Member Benefits</div>
            <template v-for="item in gradeList" :key="item?.value">
              <el-row :gutter="20" style="margin-top: 16px;" v-if="item?.value == gradeCount">
                <el-col
                  :span="6"
                  v-for="(itemTwo, indexTwo) in item?.list || []"
                  :key="indexTwo"
                  style="padding-bottom: 10px;"
                  :class="itemTwo?.showFlag ? '' : 'hide-box'"
                >
                  <div class="font-size-12 font-line-1-3 font-align-center benefit-box-cont">
                    <div class="flex-normal icon-box">
                      <i class="font-size-22" :class="itemTwo?.iconStr"></i>
                    </div>
                    <h3 class="font-size-14 font-line-1-4 font-weight-600">{{ itemTwo?.title || '' }}</h3>
                    <p>{{ itemTwo?.des || '' }}</p>
                  </div>
                </el-col>
              </el-row>
            </template>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import LeftNavView from "@/views/common/pc/leftNav.vue";
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
const appStore = useAppStore();
const userStore = useUserStore();
const route = useRoute();
const router = useRouter();

// 会员等级信息
const gradeCount = computed(() => {
  let count = userStore?.levelObj?.level || '1';
  count = parseFloat(count);
  return count;
});
const gradeList = ref([
  {
    main: '一星会员',
    titleStr: 'One-Star Member',
    nextLevelPoints: 5000,
    value: '1',
    list: [
      {
        title: 'Birthday Gift',
        des: '100 bonus points on your birthday',
        iconStr: 'icon-shop icon-shop-gift',
        showFlag: true
      },
      {
        title: 'Exclusive Discounts',
        des: 'Access to general promotional events',
        iconStr: 'icon-shop icon-shop-biaoqian',
        showFlag: true
      },
      {
        title: 'Priority Support',
        des: 'Dedicated customer service support',
        iconStr: 'icon-shop icon-shop-erji-F',
        showFlag: false
      }
    ]
  },
  {
    main: '二星会员',
    titleStr: 'Two-Star Member',
    nextLevelPoints: 20000,
    value: '2',
    list: [
      {
        title: 'Birthday Gift',
        des: '2,000 bonus points on your birthday',
        iconStr: 'icon-shop icon-shop-gift',
        showFlag: true
      },
      {
        title: 'Exclusive Discounts',
        des: 'Access to general promotional events',
        iconStr: 'icon-shop icon-shop-biaoqian',
        showFlag: true
      },
      {
        title: 'Priority Support',
        des: 'Dedicated customer service support',
        iconStr: 'icon-shop icon-shop-erji-F',
        showFlag: true
      },
      {
        title: 'Order Delivery',
        des: 'Priority order delivery service',
        iconStr: 'icon-shop icon-shop-fahuo',
        showFlag: false
      },
      {
        title: 'Logo Customization',
        des: 'Free product logo customization',
        iconStr: 'icon-shop icon-shop-dingzhijiaju',
        showFlag: false
      }
    ]
  },
  {
    main: '三星会员',
    titleStr: 'Three-Star Member',
    nextLevelPoints: 50000,
    value: '3',
    list: [
      {
        title: 'Birthday Gift',
        des: '10,000 bonus points on your birthday',
        iconStr: 'icon-shop icon-shop-gift',
        showFlag: true
      },
      {
        title: 'Exclusive Discounts',
        des: 'Access to exclusive promotional events',
        iconStr: 'icon-shop icon-shop-biaoqian',
        showFlag: true
      },
      {
        title: 'Priority Support',
        des: 'Dedicated customer service support',
        iconStr: 'icon-shop icon-shop-erji-F',
        showFlag: true
      },
      {
        title: 'Order Delivery',
        des: 'Priority order delivery service',
        iconStr: 'icon-shop icon-shop-fahuo',
        showFlag: true
      },
      {
        title: 'Logo Customization',
        des: 'Free product logo customization',
        iconStr: 'icon-shop icon-shop-dingzhijiaju',
        showFlag: true
      },
      {
        title: 'Financial Credit Granting',
        des: 'The annual interest rate for financial credit is 10% off',
        iconStr: 'icon-shop icon-shop-wallet',
        showFlag: false
      },
      {
        title: 'Warranty Period',
        des: 'The warranty period has been extended to two years',
        iconStr: 'icon-shop icon-shop-a-zhibao5',
        showFlag: false
      }
    ]
  },
  {
    main: '四星会员',
    titleStr: 'Four-Star Member',
    nextLevelPoints: 100000,
    value: '4',
    list: [
      {
        title: 'Birthday Gift',
        des: '20,000 bonus points on your birthday',
        iconStr: 'icon-shop icon-shop-gift',
        showFlag: true
      },
      {
        title: 'Exclusive Discounts',
        des: 'Annual procurement discount plan',
        iconStr: 'icon-shop icon-shop-biaoqian',
        showFlag: true
      },
      {
        title: 'Priority Support',
        des: 'One-on-one dedicated account manager',
        iconStr: 'icon-shop icon-shop-erji-F',
        showFlag: true
      },
      {
        title: 'Order Delivery',
        des: 'Priority order delivery service',
        iconStr: 'icon-shop icon-shop-fahuo',
        showFlag: true
      },
      {
        title: 'Logo Customization',
        des: 'Free product logo customization',
        iconStr: 'icon-shop icon-shop-dingzhijiaju',
        showFlag: true
      },
      {
        title: 'Financial Credit Granting',
        des: 'The annual interest rate for financial credit is 10% off',
        iconStr: 'icon-shop icon-shop-wallet',
        showFlag: true
      },
      {
        title: 'Warranty Period',
        des: 'The warranty period has been extended to two years',
        iconStr: 'icon-shop icon-shop-a-zhibao5',
        showFlag: true
      },
      {
        title: 'Customized Gifts',
        des: 'Annual exclusive customized gifts',
        iconStr: 'icon-shop icon-shop-liwu-03',
        showFlag: false
      },
      {
        title: 'Exchange Rate Preference',
        des: 'Lock the foreign exchange in advance',
        iconStr: 'icon-shop icon-shop-huishuai',
        showFlag: false
      }
    ]
  },
  {
    main: '五星会员',
    titleStr: 'Five-Star Member',
    nextLevelPoints: '',
    value: '5',
    list: [
      {
        title: 'Birthday Gift',
        des: '40,000 bonus points on your birthday',
        iconStr: 'icon-shop icon-shop-gift',
        showFlag: true
      },
      {
        title: 'Exclusive Discounts',
        des: 'Annual procurement discount plan',
        iconStr: 'icon-shop icon-shop-biaoqian',
        showFlag: true
      },
      {
        title: 'Priority Support',
        des: 'One-on-one dedicated account manager',
        iconStr: 'icon-shop icon-shop-erji-F',
        showFlag: true
      },
      {
        title: 'Order Delivery',
        des: 'Priority order delivery service',
        iconStr: 'icon-shop icon-shop-fahuo',
        showFlag: true
      },
      {
        title: 'Logo Customization',
        des: 'Free product logo customization',
        iconStr: 'icon-shop icon-shop-dingzhijiaju',
        showFlag: true
      },
      {
        title: 'Financial Credit Granting',
        des: 'The annual interest rate for financial credit is 15% off',
        iconStr: 'icon-shop icon-shop-wallet',
        showFlag: true
      },
      {
        title: 'Warranty Period',
        des: 'The warranty period has been extended to two years',
        iconStr: 'icon-shop icon-shop-a-zhibao5',
        showFlag: true
      },
      {
        title: 'Customized Gifts',
        des: 'Annual exclusive customized gifts',
        iconStr: 'icon-shop icon-shop-liwu-03',
        showFlag: true
      },
      {
        title: 'Exchange Rate Preference',
        des: 'Lock the foreign exchange in advance',
        iconStr: 'icon-shop icon-shop-huishuai',
        showFlag: true
      }
    ]
  }
] as any);

onMounted(() => {
  userStore?.fnPointsCount();
  userStore?.fnLevelObj()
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
</style>
