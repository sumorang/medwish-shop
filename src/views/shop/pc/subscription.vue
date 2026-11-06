<template>
  <!-- 订阅 - 弹框 -->
  <div class="subscribe-content-box">
    <div class="title-cont">Subscribe to marketing messages to get</div>
    <div class="subscribe-item-box">
      <div class="subscribe-item">
        <div class="icon">
          <i class="icon-shop icon-shop-subscribe-left"></i>
        </div>
        <div class="text-cont">Exclusive coupons</div>
      </div>
      <div class="subscribe-item">
        <div class="icon">
          <i class="icon-shop icon-shop-subscribe-center"></i>
        </div>
        <div class="text-cont">Amazing discount</div>
      </div>
      <div class="subscribe-item">
        <div class="icon">
          <i class="icon-shop icon-shop-subscribe-right"></i>
        </div>
        <div class="text-cont">Special promotions</div>
      </div>
    </div>
    <div class="subscribe-bottom-box">
      <div class="submit-item">
        <div class="submit-item-inp">
          <el-input v-model="emailVal" type="text" placeholder="Your Email Address" size="large" auto-complete="off"></el-input>
        </div>
        <div class="submit-item-btn" @click="fnSubscription('email')">Subscribe</div>
      </div>
      <!-- <div class="submit-item" style="margin-top: 10px;">
        <div class="submit-item-inp">
          <el-input v-model="phoneVal" placeholder="WhatsApp Account" size="large" auto-complete="off">
            <template #prepend>
              <el-select v-model="countryPhoneVal" size="large" filterable placeholder=" " style="width: 93px">
                <el-option
                  v-for="item in flagIconList"
                  :key="item.countryId"
                  :label="item.countryPhoneNumber ? '+' + item.countryPhoneNumber : ''"
                  :value="item.countryPhoneNumber"
                >
                  <span class="flag-icon" :class="'flag-icon-' + item?.countryDomainName?.toLowerCase()"></span>
                  {{ item.countryPhoneNumber ? '+' + item.countryPhoneNumber : '' }}
                </el-option>
              </el-select>
            </template>
          </el-input>
        </div>
        <div class="submit-item-btn" @click="fnSubscription('phone')">Subscribe</div>
      </div> -->
      <!-- rule -->
      <div class="rules-box" style="text-align: left;margin-top: 6px;">Subscribe to our newsletter.</div>
      <div class="rules-box" style="text-align: left;margin-top: 0px;">
        <el-checkbox style="height: 16px;box-sizing: border-box;padding-top: 2px;margin-right: 3px;" v-model="checkedS" size="small" />By clicking the
        SUBSCRIBE button, you are agreeing to our
        <span class="cursor transition-3" @click="dialogComStore.fnDialogComPrivacyPolicy">Privacy & Cookie Policy.</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast } from 'vant';
import { useI18n } from 'vue-i18n';
import { FlagIconInfo } from '@/api/types';
import { getFlagIconData } from '@/api/shop/flagIcon';
import { subscriptionForm } from '@/api/shop/common';
import useDialogStore from '@/store/modules/dialog';
import useDialogComStore from '@/store/modules/dialogCom';
const { t } = useI18n();
const dialogStore = useDialogStore();
const dialogComStore = useDialogComStore();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
//
const flagIconList = ref<FlagIconInfo[]>([]);
const fnGetFlagIconData = async () => {
  const { data } = await getFlagIconData();
  flagIconList.value = data || [];
}
//
const checkedS = ref(true);
const emailVal = ref('' as string);
const phoneVal = ref('' as string);
const countryPhoneVal = ref('1' as string);
const fnSubscription = (flag: any) => {
  if(!checkedS.value) {
    Toast({
      className: 'hierarchy',
      type: 'fail',
      message: 'Please you are agreeing to our Privacy & Cookie Policy.'
    });
    return;
  }
  if(flag === 'email') {
    if(!emailVal.value) {
      Toast({
        className: 'hierarchy',
        type: 'fail',
        message: 'Please fill in the email'
      });
      return;
    }
    Toast.loading({
       className: 'hierarchy',
      duration: 0,
      forbidClick: true,
      // message: "loading...",
    });
    subscriptionForm({
      email: emailVal.value
    }).then(() => {
      Toast.clear();
      Toast({
        className: 'hierarchy',
        type: 'success',
        message: proxy?.$commonTitObj?.common?.formSuccessHint || '',
        onClose: () => {
          emailVal.value = '';
          dialogStore.closeDialog();
        }
      });
    }).catch(() => {
      Toast.clear();
    })
  }else if(flag === 'phone') {
    if(!(phoneVal.value && countryPhoneVal.value)) {
      Toast({
        className: 'hierarchy',
        type: 'fail',
        message: 'Please fill in the phone'
      });
      return;
    }
    Toast.loading({
       className: 'hierarchy',
      duration: 0,
      forbidClick: true,
      // message: "loading...",
    });
    subscriptionForm({
      phonenumber: phoneVal.value,
      country_phonenumber: countryPhoneVal.value
    }).then(() => {
      Toast.clear();
      Toast({
        className: 'hierarchy',
        type: 'success',
        message: proxy?.$commonTitObj?.common?.formSuccessHint || '',
        onClose: () => {
          phoneVal.value = '';
          countryPhoneVal.value = '';
          dialogStore.closeDialog();
        }
      });
    }).catch(() => {
      Toast.clear();
    })
  }
}
//
onMounted(() => {
  fnGetFlagIconData();
})
</script>

<style scoped lang="scss">
.subscribe-content-box {
  .title-cont {
    padding: 15px 0;
    font-weight: bold;
    font-size: 24px;
    color: #000000;
    line-height: 1.1;
    text-align: center;
  }
  .subscribe-item-box {
    padding-bottom: 33px;
    text-align: center;
    font-size: 0;
    .subscribe-item {
      display: inline-block;
      vertical-align: top;
      width: 175px;
      box-sizing: border-box;
      padding: 0 5px;
      padding-top: 20px;
      .icon {
        width: 30px;
        margin: 0 auto;
        height: 30px;
        i {
          font-size: 30px;
          color: #000000;
        }
      }
      .text-cont {
        font-size: 12px;
        color: #000000;
        line-height: 1.1;
        text-align: center;
        padding: 7px 0;
      }
    }
  }
  .subscribe-bottom-box {
    background-color: #fff;
    padding: 44px 75px 45px;
    overflow: hidden;
    position: relative;
    &::before {
      content: "";
      position: absolute;
      top: -42px;
      left: 50%;
      margin-left: -25px;
      width: 49px;
      height: 49px;
      background: #c3ebbf;
      transform: rotate(45deg);
      -webkit-transform: rotate(45deg);
      -moz-transform: rotate(45deg);
      -ms-transform: rotate(45deg);
      -o-transform: rotate(45deg);
    }
  }
}
.submit-item {
  display: flex;
  .submit-item-inp {
    width: calc(100% - 164px);
  }
  .submit-item-btn {
    cursor: pointer;
    width: 164px;
    height: 40px;
    background: var(--theme-green);
    font-weight: bold;
    font-size: 14px;
    color: #FFFFFF;
    line-height: 40px;
    text-align: center;
  }
}
.rules-box {
  margin-top: 12px;
  font-size: 12px;
  color: #999999;
  line-height: 16px;
  text-align: center;
  &>span {
    text-decoration: underline;
    transform: translateX(5px);
    &:hover {
      color: var(--theme-green);
      font-style: italic;
      transform: translateX(5px);
    }
  }
}
</style>
