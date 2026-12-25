<template>
  <!-- 会员等级 -->
  <div class="grade-wrap">
    <NavBarView title="Membership Level"></NavBarView>
    <div class="grade-wrap-content">
      <!-- top -->
      <div class="grade-wrap-top">
        <!-- 规则 -->
        <div class="rule-box" @click="router.push('/level-rules')">
          <i class="icon-shop icon-shop-tishi1"></i>
        </div>
        <div class="star-cont">
          <div class="star-text">
            <h3 class="font-size-20 font-line-1-3 font-weight-600">
              {{ gradeList[((gradeCount || 1) - 1)]?.titleStr || '' }}
              <span
                style="font-size: 10px;background-color: #fff;color: var(--theme-green);margin-left: 3px;margin-top: 5px;display: inline-block;vertical-align: top;padding: 1px 5px;border-radius: 10px;"
                v-if="userStore?.rolesFlag == 'cp' || userStore?.rolesFlag == 'sales'"
              >
                {{ userStore?.rolesFlag == 'cp' ? 'City Partner' : '' }}
                {{ userStore?.rolesFlag == 'sales' ? 'Sales' : '' }}
              </span>
              <i v-if="userStore?.userInfo?.yearCard == 'Y'" style="display: inline-block;color: #fdb722;transform: rotate(-45deg);" class="icon-shop icon-shop-huangguan2"></i>
            </h3>
            <p class="font-size-12 font-line-1-3" style="margin-top: 3px;display: flex;justify-content: space-between;align-items: center;" v-if="userStore?.levelObj?.startTime">
              <span style="margin-top: 3px;">Member since {{ userStore?.levelObj?.startTime || '' }}</span>
              <div class="font-size-16 star-box">
                <van-icon style="margin-left: 2px;" name="star-o" v-for="item in (gradeCount || 1)" :key="item" />
              </div>
            </p>
          </div>
        </div>
        <!-- 进度条 -->
        <div class="progress-bar-box">
          <div class="font-size-14 font-line-1-3 top-title-box">
            <p>Points: {{ userStore?.pointsCount || 0 }}</p>
            <p v-if="gradeList[((gradeCount || 1) - 1)]?.nextLevelPoints">
              Next Level: {{ gradeList[((gradeCount || 1) - 1)]?.nextLevelPoints || '' }} points
            </p>
          </div>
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
          <el-row :gutter="10" style="width: 120%;margin-left: -10%;">
            <el-col :span="5">
              <div class="font-size-12 font-line-1-6 font-align-left bar-text-box">
                <h3 class="font-size-14 font-line-1-2" :class="gradeCount >= 1 ? 'act' : ''">1<van-icon style="margin-left: 2px;" name="star" /></h3>
              </div>
            </el-col>
            <el-col :span="5">
              <div class="font-size-12 font-line-1-6 font-align-left bar-text-box">
                <h3 class="font-size-14 font-line-1-2" :class="gradeCount >= 2 ? 'act' : ''">2<van-icon style="margin-left: 2px;" name="star" /></h3>
              </div>
            </el-col>
            <el-col :span="5">
              <div class="font-size-12 font-line-1-6 font-align-left bar-text-box">
                <h3 class="font-size-14 font-line-1-2" :class="gradeCount >= 3 ? 'act' : ''">3<van-icon style="margin-left: 2px;" name="star" /></h3>
              </div>
            </el-col>
            <el-col :span="5">
              <div class="font-size-12 font-line-1-6 font-align-left bar-text-box">
                <h3 class="font-size-14 font-line-1-2" :class="gradeCount >= 4 ? 'act' : ''">4<van-icon style="margin-left: 2px;" name="star" /></h3>
              </div>
            </el-col>
            <el-col :span="5">
              <div class="font-size-12 font-line-1-6 font-align-left bar-text-box">
                <h3 class="font-size-12 font-line-1-2" :class="gradeCount >= 5 ? 'act' : ''">5<van-icon style="margin-left: 2px;" name="star" /></h3>
              </div>
            </el-col>
          </el-row>
        </div>
        <div class="check-in-box">
          <div class="check-in-text" v-if="userStore?.levelObj?.endTime">
            <h3 class="font-size-12 font-line-1-3">Valid until</h3>
            <p class="font-size-14 font-line-1-3 font-weight-600">{{ userStore?.levelObj?.endTime || '' }}</p>
          </div>
          <div class="btn-box">
            <!-- 签到 -->
            <div class="font-size-14 font-line-1-3 btn-li" @click="router.push('/daily-check-in')">Check In</div>
          </div>
        </div>
      </div>
      <div
        class="points-detail-cont"
        style="padding: 0 !important;cursor: pointer;box-shadow: none;margin-top: 5px;"
        @click="router.push('/invite-for-rewards')"
      >
        <img style="display: block;width: 100%;height: auto;" src="@/assets/images/pointbg.png" />
      </div>
      <!-- 积分明细 -->
      <div class="points-detail-cont" style="margin-top: 5px;">
        <div class="title-text">
          <h3 class="font-size-16 font-line-1-3">Points Summary</h3>
          <div class="font-size-14 font-line-1-3 btn-link" @click="router.push({ path: '/pointsdetails' })">View Details</div>
        </div>
        <el-row :gutter="10">
          <el-col :span="8">
            <div class="font-size-12 font-line-1-3 points-detail-li">
              <h3 class="font-size-18 font-line-1-1 font-weight-600">{{ userStore?.pointsCount || 0 }}</h3>
              <p>Current Shopping Points</p>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="font-size-12 font-line-1-3 points-detail-li">
              <h3 class="font-size-18 font-line-1-1 font-weight-600">{{ userStore?.pointsGainMonth || 0 }}</h3>
              <p>This Month</p>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="font-size-12 font-line-1-3 points-detail-li">
              <h3 class="font-size-18 font-line-1-1 font-weight-600">{{ userStore?.pointsExpired || 0 }}</h3>
              <p>Expiring Soon</p>
            </div>
          </el-col>
        </el-row>
      </div>
      <!-- 会员专享 -->
      <div class="benefits-cont">
        <h3 class="font-size-16 font-line-1-3">Current Benefits</h3>
        <template v-for="item in gradeList" :key="item?.value">
          <el-row :gutter="10" v-if="item?.value == gradeCount">
            <el-col
              :span="12"
              v-for="(itemTwo, indexTwo) in item?.list || []"
              :key="indexTwo"
              style="padding-bottom: 10px;"
              :class="itemTwo?.showFlag ? '' : 'hide-box'"
            >
              <div class="benefits-li">
                <div class="flex-normal icon-box">
                  <i class="font-size-18" :class="itemTwo?.iconStr"></i>
                </div>
                <div class="font-size-12 font-line-1-3 text-uniline-two text-box">{{ itemTwo?.des || '' }}</div>
              </div>
            </el-col>
          </el-row>
        </template>
      </div>
      <!-- 积分兑换 -->
      <div class="point-exchange-cont">
        <h3 class="font-size-16 font-line-1-3">Points Exchange Center</h3>
        <ProductListView :token="userStore.token" :pointexchangeFlag="true" :boxShadow="true"></ProductListView>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import NavBarView from "@/views/common/wrap/navBar.vue";
import ProductListView from "@/views/index/list.vue";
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
  userStore?.fnLevelObj();
  userStore?.fnPointsGainMonth();
  userStore?.fnPointsExpired();
});
</script>

<style lang="scss" scoped>
.grade-wrap-content {
  box-sizing: border-box;
  padding: 20px 15px;
}
.grade-wrap-top {
  border-radius: 8px;
  overflow: hidden;
  background-color: var(--theme-green);
  box-sizing: border-box;
  padding: 20px 15px;
  position: relative;
  .rule-box {
    cursor: pointer;
    position: absolute;
    top: 1px;
    right: 8px;
    font-size: 12px;
    color: #fff;
  }
  .star-cont {
    color: #fff;
    .star-text {
      p {
        color: rgba(255, 255, 255, 0.6);
      }
    }
    .star-box {
      color: #FBDA2B;
    }
  }
  .check-in-box {
    margin-top: 8px;
    color: #fff;
    display: flex;
    justify-content: space-between;
    align-items: center;
    .check-in-text {
      h3 {
        color: rgba(255, 255, 255, 0.6);
      }
    }
    .btn-li {
      cursor: pointer;
      background-color: #fff;
      color: var(--theme-green);
      padding: 5px 15px;
      border-radius: 30px;
    }
  }

}
:deep.progress-bar-box {
  margin-top: 15px;
  .top-title-box {
    color: rgba(255, 255, 255, 0.8);
    display: flex;
    justify-content: space-between;
    margin-bottom: 3px;
  }
  .el-col-5{
    width: 20%;
    max-width: 20%;
    display: flex;
    justify-content: center;
  }
  .bar-text-box {
    h3 {
      color: rgba(229, 231, 235, 0.5);
      margin-bottom: 3px;
      &.act {
        color: #FBDA2B;
      }
    }
  }
  .bar-main-box {
    margin-bottom: 5px;
    position: relative;
    border-radius: 10px;
    overflow: hidden;
    .bar-main-bg {
      position: relative;
      z-index: 111;
      width: 100%;
      height: 10px;
      border-radius: 10px;
      background-color: rgba(229, 231, 235, 0.3);
    }
    .bar-main-body {
      position: absolute;
      z-index: 333;
      top: 0;
      left: 0;
      width: 0%;
      height: 100%;
      background-color: #FBDA2B;
      border-top-right-radius: 10px;
      border-bottom-right-radius: 10px;
    }
  }
}
.points-detail-cont {
  margin-top: 20px;
  background-color: #fff;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  box-sizing: border-box;
  padding: 18px 15px;
  .title-text {
    color: #000;
    display: flex;
    justify-content: space-between;
    .btn-link {
      cursor: pointer;
      color: var(--theme-green);
      color: #94BC8B;
    }
  }
  .points-detail-li {
    margin-top: 16px;
    text-align: center;
    h3 {
      margin-bottom: 5px;
    }
    p {
      color: #BABCC2;
    }
  }
}
.benefits-cont {
  color: #000;
  padding-top: 15px;
  &>h3 {
    margin-bottom: 8px;
  }
  .benefits-li {
    box-sizing: border-box;
    padding: 10px 8px;
    background-color: #fff;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    border-radius: 8px;
    color: #BABCC2;
    overflow: hidden;
    min-height: 100%;
    .icon-box {
      float: left;
      margin-right: 6px;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background-color: #E5F3E4;
      color: var(--theme-green);
    }
    .text-box {
      color: #AFB2B7;
    }
  }
  .hide-box {
    position: relative;
    .benefits-li {
      opacity: 0.4;
    }
  }
}
.point-exchange-cont {
  color: #000;
  padding-top: 5px;
  &>h3 {
    margin-bottom: 10px;
  }
}
</style>
