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
        <div
          class="product-li"
          v-for="item in listArr"
          :key="item?.id"
          @click="$router.push({ path: '/after-sale-detail', query: { id: item?.id } })"
        >
          <div class="img" v-if="item?.descriptionUrls">
            <imageCom :src="item?.descriptionUrls.split(',')[0]" :resizeFlag="[ 170 ]" :srcList="[]" fit="contain" :lazy="true" />
          </div>
          <div class="info info-box">
            <div class="main-title">{{ item?.descriptionContent }}</div>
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
import { getAfterSaleList, orderPay } from '@/api/shop/common';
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
      await getAfterSaleList({
        ...this.page,
        status: this.tabActive === 'All' ? '' : this.tabActive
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
  -webkit-line-clamp: 5;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-top: 0.2rem;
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
