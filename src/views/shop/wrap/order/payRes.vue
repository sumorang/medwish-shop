<template>
  <!-- 支付成功/失败页面 -->
  <div class="login-other" :class="{ 'pc': appStore.winW > proxy?.$winW }">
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
    <div class="btn-box com-bot-btn-box">
      <van-button
        v-if="appStore.winW > proxy?.$winW"
        class="com-van-btn round-four"
        style="width: 100%;"
        type="primary"
        size="normal"
        @click="router.push({ path: '/order' })"
      >
        view Order
      </van-button>
      <van-button
        v-else
        class="com-van-btn round-four"
        style="width: 100%;"
        type="primary"
        size="normal"
        @click="router.push({ path: '/confirm', query: { id: route?.query?.id } })"
      >
        view Order
      </van-button>
      <van-button
        class="com-van-btn round-four"
        style="width: 100%; margin-top: 10px;"
        type="primary"
        size="normal"
        plain
        @click="router.push('/index')"
      >
        Home
      </van-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import NavBarView from "@/views/common/wrap/navBar.vue";
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
const route = useRoute();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

const statusFlag = ref(true);
statusFlag.value = route?.query?.status === '1';
</script>

<style lang="scss" scoped>
.box {
  height: calc(100vh - 210px);
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 200px;
  box-sizing: content-box;
  padding-bottom: 110px;
}
.com-bot-btn-box {
  bottom: calc(env(safe-area-inset-bottom) + 50px);
}
//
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
// pc端
.login-other.pc {
  width: 1200px;
  max-width: 100%;
  margin: 0 auto;
  padding-bottom: 100px;
  .box {
    height: auto;
    padding: 100px 0 50px 0;
  }
  .com-bot-btn-box {
    position: relative;
    bottom: auto;
    top: 0;
  }
}
</style>
