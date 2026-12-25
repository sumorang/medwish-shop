<template>
  <!-- 登录成功/失败页面 - 语言没做 -暂时无用 -->
  <div class="login-other">
    <NavBarView title="Payment" :leftBtnNo="true"></NavBarView>
    <div class="box">
      <div class="cont-box" v-if="statusFlag">
        <div class="img">
          <img src="@/assets/images/payment_icon_successful@2x.png" />
        </div>
        <div class="text-box">
          <h3>Payment Successful!</h3>
          <p>Thank you for your purchase.</p>
        </div>
      </div>
      <div class="cont-box" v-else>
        <div class="img">
          <img src="@/assets/images/payment_icon_failed@2x.png" />
        </div>
        <div class="text-box">
          <h3>Payment failed!</h3>
          <p>Please try again.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast } from 'vant';
import { uploadFile, editUserInfo } from '@/api/shop/common';
import NavBarView from "@/views/common/wrap/navBar.vue";
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
const appStore = useAppStore();
const userStore = useUserStore();
const router = useRouter();

const statusFlag = ref(true);
</script>

<style lang="scss" scoped>
.cont-box {
  box-sizing: border-box;
  padding: 0 10px;

  .img {
    width: 105px;
    margin: 0 auto;
    height: auto;
    margin-bottom: 20px;

    img {
      width: 100%;
    }
  }

  .text-box {
    font-size: 12px;
    color: #666666;
    line-height: 20px;
    text-align: center;

    h3 {
      font-size: 21px;
      color: #000000;
      line-height: 27px;
      margin-bottom: 10px;
    }
  }
}
</style>
