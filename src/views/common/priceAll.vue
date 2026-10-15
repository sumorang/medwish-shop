<!-- 价格services-box展示 -->
<template>
  <el-affix target=".content-box" :offset="offsetFlag ? (appStore?.winW > 1000 ? 130 : 165) : 'none'" class="com-left-affix">
    <div class="coupon-pc-box" v-if="couponFlag == 'pc' && !route?.query?.pointexchangeFlag">
      <div class="submit-item">
        <div class="submit-item-inp" style="width: 100%;">
          <el-input v-model="couponVal" type="text" placeholder="Have coupons?" size="large" auto-complete="off"></el-input>
        </div>
        <!-- <div class="submit-item-btn" @click="fnCouponValBef()">
          <el-icon><Ticket /></el-icon> Verify
        </div> -->
      </div>
    </div>
    <div class="price-all-box">
      <div class="tit-box" v-if="priceAllObj?.titleStr">{{ priceAllObj?.titleStr }}</div>
      <!-- 积分 - 钱 -->
      <div class="price-all-item" :class="item?.extraClass" v-for="(item, index) in priceAllObj?.listArr || []" :key="index">
        <div class="main-box">
          <span class="money-tit">{{ item?.lable }}:</span>
          <span v-if="item?.specialFlag == 'shipping' && moneyObj?.deliveryWayObj?.shipping" class="money">
            {{ moneyObj?.deliveryWayObj?.shipping }}
          </span>
          <span v-else class="money notranslate" :class="item?.extraMoneyClass">
            <!-- 积分 - 钱 -->
            <template v-if="item?.pointsFlag">
              {{ item?.sign }}
              {{
                proxy?.fnComCurrency(moneyObj[item?.showKey] || 0).divide(5).format({ 
                  symbol: '', // 不显示单位
                  precision: 0, // 保留两位小数
                  formatWithSymbol: false, // 不显示货币符号
                  decimal: '.', // 小数点
                  thousand: ',' // 千位分隔符
                })
              }}
            </template>
            <template v-else>{{ item?.sign }}{{ proxy?.fnComCurrency(moneyObj[item?.showKey] || 0).divide(100).format() }}</template>
          </span>
        </div>
        <!-- 总价-运费 -->
        <div v-show="item?.specialFlag == 'grandTotal' && moneyObj?.deliveryWayObj?.shipping" class="text-uniline remark-text">
          ({{ priceAllObj?.shippingRemarkTit }} : {{ moneyObj?.deliveryWayObj?.shipping }})
        </div>
      </div>
      <!-- 积分抵扣 -->
      <el-form
        ref="ruleRef"
        label-position="top"
        v-if="!route?.query?.pointexchangeFlag && userStore?.pointsCount && userStore?.rolesFlag != 'sales'"
        style="position: relative;"
      >
        <el-form-item>
          <el-checkbox-group v-model="ruleFlag">
            <el-checkbox label="1" value="1" class="checkbox-green-box">
              {{ userStore?.pointsCount || 0 }} points (${{ (userStore?.pointsCount || 0) /20 }})
            </el-checkbox>
          </el-checkbox-group>
          <div class="font-size-12" style="color: #F86339;margin-top: -10px;">Max deduction per order: 30% of total order value</div>
        </el-form-item>
      </el-form>
      <div class="services-box" v-if="payType == 5">
        <div class="img">
          <img src="@/assets/images/index/pc_icon_finacial.png" />
        </div>
        <div class="text-uniline text">Financial Services</div>
      </div>
      <div class="btn-box">
        <van-button class="com-van-btn round-four" type="primary" size="large" @click="emits('btnSubmit')">
          {{ moneyObj?.deliveryWayObj?.shipping ? $t('common.submitStr') : $t('common.checkOutStr') }}
        </van-button>
      </div>
      <div class="coupon-pc-box" v-if="couponFlag == 'wrap' && !route?.query?.pointexchangeFlag">
        <div class="submit-item">
          <div class="submit-item-inp" style="width: 100%;">
            <el-input v-model="couponVal" type="text" placeholder="Have coupons?" size="large" auto-complete="off"></el-input>
          </div>
          <!-- <div class="submit-item-btn" @click="fnCouponValBef()">
            <el-icon><Ticket /></el-icon> Verify
          </div> -->
        </div>
      </div>
    </div>
    <div class="price-all-box sp-box" v-if="flag == 'settlement'">
      <el-form ref="remarkFromRef" :model="remarkFrom" label-position="top" style="position: relative;">
        <el-form-item prop="abcd1" label="Voltage">
          <el-radio-group v-model="remarkFrom.abcd1">
            <el-radio size="small" label="220V 50Hz"></el-radio>
            <el-radio size="small" label="110V 60Hz"></el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item prop="abcd2" label="Electric Socket">
          <el-radio-group v-model="remarkFrom.abcd2">
            <el-radio size="small" label="American Standard" style="margin-right: 15px;"></el-radio>
            <el-radio size="small" label="British Standard" style="margin-right: 15px;"></el-radio>
            <el-radio size="small" label="China Standard" style="margin-right: 15px;"></el-radio>
            <el-radio size="small" label="European Standard" style="margin-right: 15px;"></el-radio>
            <el-radio size="small" label="Large South Africa" style="margin-right: 15px;"></el-radio>
            <el-radio size="small" label="Small South Africa" style="margin-right: 15px;"></el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item prop="abcd3" label="Package" style="margin-bottom: 0;">
          <el-radio-group v-model="remarkFrom.abcd3">
            <el-radio size="small" label="Medwish"></el-radio>
            <el-radio size="small" label="Neutral"></el-radio>
            <el-radio size="small" label="Others"></el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item prop="abcd4" label=" ">
          <el-input class="inp-sp" v-model="remarkFrom.abcd4" type="text" placeholder=" " size="large" auto-complete="off" />
        </el-form-item>
      </el-form>
    </div>
  </el-affix>
</template>

<script setup lang="ts">
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
const appStore = useAppStore();
const userStore = useUserStore();
const route = useRoute();
const router = useRouter();
const props = defineProps({
  flag: null, // 页面标识
  offsetFlag: {
    type: Boolean,
    default: () => true
  },
  priceAllObj: {
    type: Object,
    default: () => {}
  },
  moneyObj: {
    type: Object,
    default: () => {}
  },
  payType: {
    type: [Number, String],
    default: ''
  },
  couponFlag: null, // 优惠券标识
});
const emits = defineEmits(['btnSubmit', 'fnCouponVal', 'fnRuleFlag', 'fnRemarkFrom']);

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
//
const couponVal = ref('' as any);
watch(() => couponVal.value, (val: any) => {
  emits('fnCouponVal', val || '');
}, { deep: true });
const fnCouponValBef = () => {
  emits('fnCouponVal', couponVal.value || '');
}
//
const ruleFlag = ref([]);
watch(() => ruleFlag.value, (val: any) => {
  emits('fnRuleFlag', val || '');
}, { deep: true });
//
const remarkFrom = ref({
  abcd1: '220V 50Hz',
  abcd2: 'American Standard',
  abcd3: 'Medwish',
  abcd4: ''
} as any);
watch(() => remarkFrom.value, (val: any) => {
  emits('fnRemarkFrom', val || null);
}, { deep: true });

onMounted(() => {
  userStore?.fnPointsCount();
});
</script>

<style lang="scss" scoped>
.coupon-pc-box {
  margin-bottom: 18px;
  .submit-item {
    display: flex;
    .submit-item-inp {
      width: calc(100% - 90px);
    }
    .submit-item-btn {
      display: flex;
      justify-content: center;
      align-items: center;
      cursor: pointer;
      width: 90px;
      height: 40px;
      overflow: hidden;
      background: var(--theme-green);
      font-weight: bold;
      font-size: 14px;
      color: #FFFFFF;
      line-height: 40px;
      text-align: center;
      i {
        font-size: 18px;
        line-height: 45px;
        margin-right: 5px;
      }
    }
  }
}
//
.com-left-affix {
  float: right;
  width: 31% !important;
}
.price-all-box {
  width: 100%;
  background: #F6F6F6;
  border-radius: 8px;
  overflow: hidden;
}
.price-all-box {
  box-sizing: border-box;
  padding: 44px 24px;
  text-align: left;
  .tit-box {
    text-transform: capitalize;
    font-weight: bold;
    font-size: 22px;
    color: #282828;
    line-height: 28px;
    margin-bottom: 24px;
  }
  .price-all-item {
    position: relative;
    padding: 10px 0;
    font-size: 14px;
    color: #000000;
    line-height: 16px;
    text-align: left;
    .main-box {
      display: flex;
      justify-content: space-between;
      span.money-tit {
        text-transform: capitalize;
      }
      span.money {
        width: calc(100% - 100px);
        white-space: normal;
        text-align: right;
        &.gray {
          color: #999999;
          text-decoration-line: line-through;
          text-transform: none;
        }
        &.tangerine {
          color: #F86339;
        }
      }
    }
    .remark-text {
      font-size: 12px;
      line-height: 20px;
      color: rgb(248, 99, 57);
      text-align: right;
    }
    &.price-all-item-all {
      margin-top: 6px;
      border-top: 1px solid var(--border-color);
      padding: 20px 0;
      font-weight: 600;
      font-size: 16px;
      color: #000000;
      line-height: 19px;
    }
  }
}
// 金融服务
.services-box {
  height: 110px;
  background-color: #fff;
  border-radius: 21px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-bottom: 16px;
  .img {
    width: 60px;
    height: auto;
    img {
      width: 100%;
      height: auto;
    }
  }
  .text {
    margin-top: 6px;
    font-weight: 500;
    font-size: 14px;
    color: #008016;
    line-height: 1.1;
    text-align: center;
  }
}
//
@media (max-width: $winW) {
  .price-all-box {
    .tit-box,
    .btn-box {
      display: none !important;
    }
  }
  :deep.com-left-affix {
    float: none;
    width: 100% !important;
    .el-affix--fixed {
      position: relative !important;
      top: 0 !important;
      transform: none !important;
    }
  }
  .price-all-box {
    background: transparent;
    border-radius: 0;
    //
    position: relative;
    width: 100%;
    margin: 0;
    //
    padding: 0.35rem 0 0 0;
    .price-all-item {
      padding: 0 0 0.35rem 0;
      &.price-all-item-all {
        margin: 0;
        padding: 0.45rem 0;
      }
    }
  }
}
:deep.price-all-box {
  &.sp-box {
    margin-top: 18px;
    padding-top: 22px;
    padding-bottom: 22px;
  }
  .el-radio__input.is-checked+.el-radio__label {
    color: var(--theme-green);
  }
  .el-radio__input.is-checked .el-radio__inner {
    border-color: var(--theme-green);
    background: var(--theme-green);
  }
  .el-form--default.el-form--label-top .el-form-item .el-form-item__label {
    margin-bottom: 0;
    color: #000;
  }
  .inp-sp {
    .el-input__wrapper {
      box-shadow: none;
      background: transparent;
      border-bottom: 2px solid #DDDDDD;
      border-radius: 0;
    }
  }
}
@media (max-width: $winW) {
  :deep.price-all-box {
    &.sp-box {
      margin-top: 0;
      padding-top: 0;
      padding-bottom: 0;
    }
  }
}
</style>
