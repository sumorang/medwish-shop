<template>
  <div class="coupon-pc">
    <div class="clearfix com-leftnav-cont">
      <div class="leftnav-box">
        <LeftNavView :navActive="6"></LeftNavView>
      </div>
      <div class="right-content" v-if="listArr && listArr.length > 0">
        <template v-for="(item, index) in listArr" :key="item?.id + '-' + index">
          <div class="coupon-list-box" :class="{ 'no-btn': !item?.code }">
            <div class="shu">Coupon</div>
            <div class="coupon-text-cont">
              <h3>{{ item?.name || '' }}</h3>
              <h5>{{ item?.desc1 || '' }}</h5>
              <p>{{ item?.desc2 || '' }}</p>
            </div>
            <div class="btn-box" :class="{ 'btn-dan': item?.codefalg }" v-if="item?.code">
              <div
                class="green-btn"
                @click="async () => {
                  item.codefalg = true;
                  if(item?.code) await toClipboard(item?.code);
                }"
              >
                {{ item?.codefalg ? item?.code : 'Get Coupone Code' }}
              </div>
              <p>Expires in 30 days</p>
            </div>
          </div>
        </template>
        <!-- 优惠券 -->
        <!-- <pagination
          class="com-page-pc"
          v-show="total > 0"
          :total="total"
          v-model:page="queryParams.pageNum"
          v-model:limit="queryParams.pageSize"
          @pagination="getList"
          :autoScroll="false"
        /> -->
      </div>
      <div class="right-content" v-else>
        <div class="com-list-no">
          <div class="img">
            <img src="@/assets/images/orderImg.png" alt="" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import clipboard3 from 'vue-clipboard3';
const { toClipboard } = clipboard3();
import LeftNavView from "@/views/common/pc/leftNav.vue";
import { getCouponList } from '@/api/shop/common';
//
const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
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
  await getCouponList({
    ...queryParams.value,
  }).then((res) => {
    listArr.value = res?.data || [];
  })
}
getList();
</script>

<style lang="scss" scoped>
:deep.coupon-list-box {
  position: relative;
  background: #FFFFFF;
  border-radius: 5px 5px 5px 5px;
  border: 1px solid #C4C4C4;
  margin-bottom: 12px;
  height: 160px;
  overflow: hidden;
  box-sizing: border-box;
  padding-left: 88px;
  padding-right: 230px;
  .shu {
    width: 160px;
    height: 88px;
    font-size: 24px;
    font-weight: 600;
    color: #008016;
    line-height: 40px;
    text-align: center;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #CCE6D0;
    position: absolute;
    left: -160px;
    top: 0;
    transform: rotate(-90deg);
    transform-origin: right top;
  }
  .coupon-text-cont {
    box-sizing: border-box;
    padding: 0 0 0 32px;
    font-size: 12px;
    color: #4D4D4D;
    line-height: 1.2;
    text-align: left;
    height: 100%;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: center;
    h3 {
      font-weight: 600;
      font-size: 32px;
      color: #333333;
      line-height: 1.2;
      text-align: left;
    }
    h5 {
      font-size: 16px;
      color: #4D4D4D;
      line-height: 1.2;
      text-align: left;
      margin-bottom: 8px;
    }
  }
  .btn-box {
    position: absolute;
    right: 24px;
    top: 0;
    width: 200px;
    height: auto;
    box-sizing: border-box;
    padding-top: 54px;
    .green-btn {
      cursor: pointer;
      width: 100%;
      height: 40px;
      box-sizing: border-box;
      padding: 8px 3px;
      background: #008016;
      font-size: 15px;
      color: #FFFFFF;
      line-height: 24px;
      text-align: center;
      border-radius: 5px 5px 5px 5px;
      box-sizing: border-box;
      border: 1px solid #008016;
    }
    p {
      margin-top: 12px;
      font-size: 15px;
      color: #666666;
      line-height: 1.2;
      text-align: right;
    }
    &.btn-dan {
      .green-btn {
        background-color: rgba(0, 128, 22, 0.1);
        color: var(--theme-green);
        border: 1px dashed var(--theme-green);
      }
    }
  }
  &.no-btn {
    padding-right: 24px;
    .btn-box {
      display: none !important;
    }
  }
}
</style>
