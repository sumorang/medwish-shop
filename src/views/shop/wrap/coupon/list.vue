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
        <template v-for="(item, index) in listArr" :key="item?.id + '-' + index">
          <div class="coupon-list-box" @click="fnPopupCode(item)">
            <div class="shu">Coupon</div>
            <div class="coupon-text-cont">
              <h3>{{ item?.name || '' }}</h3>
              <h5 v-if="item?.reducePrice">{{ item?.desc1 || '' }}</h5>
              <p>Expires in 30 days</p>
            </div>
          </div>
        </template>
      </van-list>
    </van-pull-refresh>
  </div>
  <div class="com-list-no" v-else>
    <div class="img">
      <img src="@/assets/images/orderImg.png" alt="" />
    </div>
  </div>
</template>

<script>
import clipboard3 from 'vue-clipboard3';
const { toClipboard } = clipboard3();
import { getCouponList } from '@/api/shop/common';
export default {
  data() {
    return {
      refreshing: false,
      loading: false,
      finished: false,
      listArr: [],
      page: {
        pageNum: 1,
        pageSize: 10000,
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
      await getCouponList({
        ...this.page,
      })
        .then((res) => {
          // that.$toast.clear();
          that.loading = false;
          if (res && res.data) {
            let rows = res.data || [];
            that.total = rows.length || 0;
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
    /** 详情弹框 */
    fnPopupCode(item) {
      let that = this;
      if(item?.id || item?.id === 0) {
        this.$dialog.alert({
          className: `com-coupon-wrap-dialog ${ item?.code ? '' : 'btn-no' }`,
          title: 'coupon',
          message: `<div class="coupon-wrap-detail-box">
            <div class="top-cont">
              <h3>${ item?.name || '' }</h3>
              <h5>${ item?.desc1 || '' }</h5>
              <p>${ item?.desc2 || '' }</p>
            </div>
            <div class="bottom-cont ${ item?.code ? '' : 'btn-no' }">
              <div class="code-box">${ item?.code || '' }</div>
              <div class="btn-box" @click="${ that.fnCopyCode(item?.code) }">Get Coupone Code</div>
            </div>
          </div>`,
          showCancelButton: true,
          cancelButtonText: '×',
          showConfirmButton: false,
          closeOnClickOverlay: true,
          allowHtml: true,
          overlayStyle: {
            backgroundColor: '#008016'
          }
        }).then(() => {
          console.log(1111);
        });
      }
    },
    async fnCopyCode(code) {
      if(code) await toClipboard(code);
    },
  },
};
</script>

<style lang="scss" scoped>
.com-list {
  box-sizing: border-box;
  padding: 12px 32px 0;
}
:deep.coupon-list-box {
  position: relative;
  margin-bottom: 12px;
  height: 104px;
  overflow: hidden;
  background:#fff;
  border-radius: 8px 8px 8px 8px;
  box-sizing: border-box;
  padding: 10px 24px;
  padding-left: 52px;
  &::before {
    content: "";
    position: absolute;
    top: 50%;
    left: -16px;
    margin-top: -16px;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background-color: var(--theme-green);
  }
  &::after {
    content: "";
    position: absolute;
    top: 50%;
    right: -16px;
    margin-top: -16px;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background-color: var(--theme-green);
  }
  .shu {
    width: 83px;
    height: 40px;
    font-size: 16px;
    font-weight: 600;
    color: #008016;
    line-height: 40px;
    text-align: center;
    display: flex;
    justify-content: center;
    align-items: center;
    position: absolute;
    left: -73px;
    top: 9px;
    transform: rotate(-90deg);
    transform-origin: right top;
  }
  .coupon-text-cont {
    border-left: 1px dashed rgba(102, 102, 102, 0.2);
    width: 100%;
    height: 100%;
    overflow: hidden;
    box-sizing: border-box;
    padding-left: 20px;
    padding-top: 8px;
    position: relative;
    font-size: 14px;
    color: #000000;
    line-height: 1.2;
    text-align: left;
    h3 {
      font-weight: 600;
      font-size: 24px;
      color: #000000;
      line-height: 1.1;
      text-align: left;
    }
    p {
      position: absolute;
      bottom: 0;
      left: 20px;
      right: 0;
      width: calc(100% - 20px);
      font-size: 12px;
      color: rgba(0,0,0,0.3);
      line-height: 1.1;
      text-align: left;
    }
  }
}
</style>
