<template>
  <div class="com-list" v-if="listArr && listArr.length > 0">
    <van-pull-refresh v-model="refreshing" :loosing-text="proxy?.$commonTitObj?.common?.pageLoosingText || ''" @refresh="fnRefresh">
      <van-list
        v-model:loading="loading"
        :finished="finished"
        :finished-text="proxy?.$commonTitObj?.common?.pageFinishedText || ''"
        :loading-text="proxy?.$commonTitObj?.common?.pageLoadingText || ''"
        :error-text="proxy?.$commonTitObj?.common?.pageErrorText || ''"
        @load="fnLoad"
        :offset="10"
        :immediate-check="false"
      >
        <div class="product-li" v-for="item in listArr" :key="item.orderId" @click="$router.push({ path: '/confirm', query: { id: item.orderId } })">
          <div class="img">
            <imageCom :src="item.orderItems[0]?.pic" :resizeFlag="[ 170 ]" :srcList="[]" fit="contain" :lazy="true" :watermarkFlag="true" />
          </div>
          <div class="info info-box">
            <div class="main-title">{{ item.orderCode + ' ' + selectDictLabel(statusList, item.status) }}</div>
            <div class="text-uniline sub-title">{{ item?.createTime }}</div>
            <div class="text-uniline price notranslate">
              {{ item?.realTotalPrice ? fnComCurrency(item?.realTotalPrice).divide(100).format() : '0' }}
            </div>
          </div>
          <div class="cursor pay-btn" v-if="item.status == 1 && (item?.payType == 4 || item?.payType == 7)" @click.stop="fnPay(item)">
            {{ $t('orderList.payBtn') }}
          </div>
          <div class="cursor pay-btn" v-if="item.status == 1 && item?.isPayed != 1 && item?.payType == 10" @click.stop="fnPay(item)">
            {{ $t('orderList.payBtn') }}
          </div>
        </div>
        <div style="clear: both;"></div>
      </van-list>
    </van-pull-refresh>
  </div>
  <div class="com-list-no" v-else>
    <div class="img">
      <img src="@/assets/images/orderImg.png" alt="" />
    </div>
    <div class="text-box">{{ proxy?.$commonTitObj?.common?.nolistText || '' }}</div>
  </div>
</template>

<script>
import { getOrderList, orderPay, orderPayCreditCard, getOrderInfoPayCreditCard } from '@/api/shop/common';
export default {
  props: {
    tabActive: {
      type: String,
      default: '0'
    },
    statusList: {
      type: Object,
      default: []
    }
  },
  data() {
    return {
      refreshing: false,
      loading: false,
      finished: false,
      listArr: [],
      page: {
        pageNum: 1,
        pageSize: 10,
      },
      total: 0,
    };
  },
  setup() {
    const instance = getCurrentInstance();
    const proxy = instance.proxy;
    return {
      proxy,
    };
  },
  created() {
    this.fnInit();
  },
  watch: {
    tabActive: {
      handler() {
        this.fnRefresh();
      },
      deep: true
    }
  },
  methods: {
    fnInit() {
      this.fnGetListArr();
    },
    /** 底部上拉加载 */
    fnLoad() {
      let that = this;
      setTimeout(() => {
        //setTimeout是为了解决vant加载更多时，页面自动滚动顶部的问题
        if (that.refreshing) that.refreshing = false;
        that.page.pageNum++;
        that.fnGetListArr();
      }, 100);
    },
    /** 顶部下拉刷新 */
    fnRefresh() {
      this.listArr = [];
      this.page.pageNum = 0;
      this.total = 0;
      this.finished = false;
      this.loading = true;
      this.fnLoad();
    },
    /** 获取列表数据 */
    async fnGetListArr() {
      let that = this;
      // this.$toast.loading({
      //   className: 'hierarchy',
      //   duration: 0,
      //   forbidClick: true,
      //   message: "loading...",
      // });
      await getOrderList({
        ...this.page,
        status: this.tabActive === '0' ? '' : this.tabActive
      })
        .then((res) => {
          // that.$toast.clear();
          that.loading = false;
          if (res && res.rows) {
            let rows = res.rows || [];
            that.total = res.total || 0;
            that.listArr = that.listArr.concat(rows);
            if (that.listArr.length >= that.total) {
              //如果列表数据条数>=总条数，不再触发滚动加载
              that.finished = true;
            }
          }
        })
        .catch(() => {
          // that.$toast.clear();
          that.loading = false;
          that.finished = true;
        });
    },
    // 支付
    fnPay(item) {
      if(!item.orderId) return;
      if(!(item?.payType && (item?.payType == 4 || item?.payType == 7 || item?.payType == 10))) {
        this.$toast({
          className: 'hierarchy',
          message: t('orderConfirm.payTypeHint')
        });
        return;
      }
      let that = this;
      this.$dialog.confirm({
        title: ' ',
        message: this.$t('orderConfirm.payHint'),
        confirmButtonText: this.proxy?.$commonTitObj?.common?.confirmText || '',
        cancelButtonText: this.proxy?.$commonTitObj?.common?.cancelText || '',
      }).then(async () => {
        // 支付接口
        that.$toast.loading({
          className: 'hierarchy',
          duration: 0,
          forbidClick: true,
          // message: "loading...",
        });
        if(item?.payType == 10) { // 信用卡支付
          if(item?.isPayed == 1) {
            that.$toast.clear();
            that.$toast({
              className: 'hierarchy',
              message: 'Order already paid. Do not retry!',
            });
            return;
          }
          const payStatus = await fnGetPayStatus(item);
          if(payStatus == 1) {
            that.$toast.clear();
            that.$toast({
              className: 'hierarchy',
              message: 'Order already paid. Do not retry!',
            });
            return;
          }
          // 以上是判断是否支付
          await orderPayCreditCard({ orderIds: [item?.orderId], payType: item?.payType }).then(res => {
            that.$toast.clear();
            if(res?.data) {
              window.location.href = res?.data;
            } else if(res?.msg) {
              window.location.href = res?.msg;
            } else {
              that.$router.push({ path: '/pay', query: { id: item.orderId, status: '0' } });
            }
          }).catch(() => {
            that.$toast.clear();
            that.$router.push({ path: '/pay', query: { id: item.orderId, status: '0' } });
          });
        } else {
          await orderPay({ orderIds: [item.orderId], payType: item.payType }).then(res => {
            that.$toast.clear();
            if(res?.msg) {
              window.location.href = res?.msg;
              // that.$router.push({ path: '/pay', query: { id: item.orderId, status: '1' } });
            } else {
              that.$router.push({ path: '/pay', query: { id: item.orderId, status: '0' } });
            }
          }).catch(() => {
            that.$toast.clear();
            that.$router.push({ path: '/pay', query: { id: item.orderId, status: '0' } });
          });
        }
      })
    },
    // 详情信息 - 信用卡支付 - 获取状态
    async fnGetPayStatus(item) {
      if(item?.payType == 10 && item?.isPayed != 1 && (item?.payInfoList && item?.payInfoList?.length > 0 && item?.payInfoList[0]?.payId)) {
        const res = await getOrderInfoPayCreditCard(item?.payInfoList[0]?.payId);
        if(res?.data?.paid) {
          item.isPayed = 1;
          return 1;
        } else {
          return 0;
        }
      } else {
        return 0;
      }
    }
  },
};
</script>

<style lang="scss" scoped>
.com-list {
  .product-li {
    width: 100%;
    .info.info-box {
      width: calc(100% - 1.9rem);
      overflow: hidden;
      .price {
        width: calc(100% - 100px);
      }
    }
  }
}
.product-li {
  position: relative;
  padding: 0.21rem;
  display: flex;
  border-bottom: 0.01rem solid #ddd;
  position: relative;
  .pay-btn {
    position: absolute;
    right: 7px;
    bottom: 0.21rem;
    font-size: 12px;
    line-height: 19px;
    height: 19px;
    background-color: var(--theme-green);
    color: #fff;
    padding: 0 16px;
    border-radius: 20px;
  }
}

.product-li .img {
  width: 1.67rem;
  height: 1.67rem;
  margin-right: 0.21rem;

  img {
    display: block;
  }
}

.product-li .info {
  font-size: 0.21rem;
}

.product-li .main-title {
  color: #0b1527;
  line-height: 0.24rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 0.14rem;
  font-weight: bold;
}

.product-li .sub-title {
  color: #999999;
  line-height: 0.28rem;
  margin-bottom: 0.21rem;
}

.product-li .sub-title .split {
  display: inline-block;
  width: 0.02rem;
  height: 0.21rem;
  background: #999999;
  margin: 0 0.14rem;
}

.product-li .price {
  font-weight: bold;
  font-size: 0.35rem;
  color: #000000;
  line-height: 0.41rem;
}
</style>
