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
        <div class="waterfall-container">
          <div class="product-item-box" v-for="item in listArr" :key="item.id">
            <div class="cursor product-list-item" @click="fnProductDetailClick(item)">
              <div class="img">
                <imageCom :src="item?.mainImgUrl" :resizeFlag="[ 160 ]" :srcList="[]" fit="contain" :lazy="true" :watermarkFlag="true" />
              </div>
              <div class="text-box">
                <h3 class="text-uniline-two">{{ item.productName }}</h3>
                <!-- 注意409价格 -->
                <div class="money-cont" v-if="item?.productPrice">
                  <div class="money-text">
                    <div class="text-uniline money-iem notranslate">
                      <!-- <span>$</span> -->
                      {{ (item.activityPrice || item.productPrice) ? fnComCurrency(item.activityPrice || item.productPrice).divide(100).format() : '0' }}
                    </div>
                    <div class="text-uniline money-iem gray">{{ $t('product.soldStr') }}: {{ item?.sold || 0 }}</div>
                  </div>
                  <!-- 注意409价格 -->
                  <div class="flex-center cart-box" v-if="token" @click.stop="fnShopping(item)">
                    <van-icon name="shopping-cart-o" />
                  </div>
                </div>
                <div class="btn-box quotation-btn-box" v-else>
                  <van-button class="com-van-btn" round style="width: 100%;" type="primary" size="small" @click.stop="fnQuotation(item)">
                    {{ proxy?.$commonTitObj?.quotationText }}
                  </van-button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style="clear: both;"></div>
      </van-list>
    </van-pull-refresh>
  </div>
  <div class="com-list-no" v-else>
    <div class="img">
      <img src="@/assets/images/wishlistImg.png" alt="" />
    </div>
    <!-- <div class="text-box">{{ proxy?.$commonTitObj?.common?.nolistText || '' }}</div> -->
  </div>
</template>

<script>
import { getProductListSolution, changeShoppingCart } from '@/api/shop/common';
import { trackCartAddClick } from '@/utils/track';
import { useI18n } from 'vue-i18n';
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
import useDialogStore from '@/store/modules/dialog';
import { useProductDetailClick } from '@/composables/useProductDetailPageturns';
export default {
  props: {
    token: {
      type: String,
      default: ''
    },
    productID: {
      type: String,
      default: ''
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
        pageSize: 20,
      },
      total: 0,
      // list
    };
  },
  setup() {
    const { t } = useI18n();
    const appStore = useAppStore();
    const userStore = useUserStore();
    const dialogStore = useDialogStore();
    const { fnProductDetailClick } = useProductDetailClick();
    const instance = getCurrentInstance();
    const proxy = instance.proxy;
    return {
      t,
      appStore,
      userStore,
      dialogStore,
      fnProductDetailClick,
      proxy,
    };
  },
  created() {
    this.fnInit();
  },
  watch: {
    $route: {
      handler(val) {
        this.fnRefresh();
      },
      deep: true
    },
    productID: {
      handler(val) {
        console.log(val);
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
      await getProductListSolution({
        ...this.page,
        categoryId: this.productID || ''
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
    // 加入购物车
    fnShopping(item) {
      if (!item?.id) return;
      trackCartAddClick(item?.id, '1', item?.leastNum || 1); // 埋点 - 加入购物车
      const loadingToast = this.$toast.loading({
        className: 'hierarchy',
        duration: 0,
        forbidClick: true,
        // message: "loading...",
      });
      changeShoppingCart({
        productId: item?.id,
        count: item?.leastNum || 1,
        flag: '1'
      }).then(() => {
        loadingToast.clear();
        this.$toast({
          className: 'hierarchy',
          type: 'success',
          message: this.proxy?.$commonTitObj?.common?.successOperationText || ''
        });
        if(item?.isCartItem == 'N') item.isCartItem = 'Y';
        this.userStore.fnCartCount(); // 记录购物车数量
      }).catch(() => {
        loadingToast.clear();
      })
    },
    fnQuotation(item) {
      this.dialogStore.openDialog({
        title: this.proxy?.$commonTitObj?.quotationText,
        class: "com-dialog-box com-dialog-title com-dialog-pull",
        router: "quotationView",
        width: "500px",
        pares: item || {}
      });
    }
  },
};
</script>

<style lang="scss" scoped>
.product-item-box {
  width: 100%;
  height: auto;
}
:deep.product-list-item {
  background-color: #fff;
  width: 100%;
  height: auto;
  overflow: hidden;
  box-sizing: border-box;
  padding: 0.21rem 0;
  text-align: left;
  border-bottom: 1px solid #DDDDDD;

  .img {
    float: left;
    margin-right: 0.14rem;
    width: 1.57rem;
    height: 1.57rem;
    overflow: hidden;
  }

  .text-box {
    height: auto;
    overflow: hidden;
  }

  h3 {
    font-weight: 500;
    font-size: 0.24rem;
    color: #0B1527;
    line-height: 1.4;
    text-align: left;
    margin-bottom: 0.13rem;
  }

  .money-cont {
    position: relative;
    min-height: 0.5rem;

    .money-text {
      font-weight: bold;
      font-size: 0.36rem;
      color: #F86339;
      line-height: 0.42rem;
      box-sizing: border-box;
      padding-right: 0.9rem;

      .money-iem {
        display: inline-block;
        display: block;

        &>span {
          font-size: 0.22rem;
        }

        &.gray {
          font-size: 0.26rem;
          color: #999999;
          margin-left: 0.06rem;
        }
      }
    }

    .cart-box {
      position: absolute;
      right: 0;
      bottom: 0;
      width: 0.84rem;
      height: 0.42rem;
      overflow: hidden;
      box-sizing: border-box;
      border-radius: 0.3rem;
      border: 1px solid var(--theme-green);

      .van-badge__wrapper {
        font-size: 0.3rem;
        color: var(--theme-green);
      }
    }
  }
}
</style>
