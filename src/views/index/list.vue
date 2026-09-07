<template>
  <div class="title-text-cont" v-if="titleShow">
    <h3 class="font-size-18 font-line-1-6 font-weight-600" v-if="titleStr">{{ titleStr || '' }}</h3>
    <h5 class="font-size-12 font-line-1-1" style="margin-bottom: 10px;" v-if="titleDec" v-html="titleDec"></h5>
  </div>
  <!-- 首页和个人中心收藏公用 + 商品详情列表 - h5 -->
  <div class="com-list" :class="boxShadow ? 'box-shadow' : ''" v-if="listArr && listArr.length > 0">
    <van-pull-refresh v-model="refreshing" :loosing-text="$t('common.pageLoosingText')" @refresh="fnRefresh">
      <van-list
        v-model:loading="loading"
        :finished="finished"
        :finished-text="$t('common.pageFinishedText')"
        :loading-text="$t('common.pageLoadingText')"
        :error-text="$t('common.pageErrorText')"
        @load="fnLoad"
        :offset="10"
        :immediate-check="false"
      >
        <div class="waterfall-container">
          <div class="product-item-box" v-for="item in listArr" :key="item.id">
            <div
              class="product-item"
              :style="boxShadow ? 'box-shadow: 0 0 10px rgba(0, 0, 0, 0.1)' : ''"
              @click="$router.push({ path: '/product-detail', query: { id: item.id, titleStr: item.productName, crumbs: $route?.query?.crumbs || '', pointexchangeFlag: pointexchangeFlag ? '1' : '' } })"
            >
              <div class="img" style="position: relative;">
                <div style="position: absolute;z-index: 99;top: 0;right: 0;font-size: 0;display: flex;">
                  <i
                    @click.stop="() => {
                      let routeData = this.$router.resolve({path: '/product-detail', query: { id: collectFlag ? item.id : item.id, titleStr: item.productName, crumbs: $route?.query?.crumbs || '' }});
                      this.proxy?.fnOpenRoute(routeData);
                    }"
                    class="icon-shop icon-shop-tiaozhuan"
                    style="font-size: 20px;color: #dddddd;margin-right: 3px;cursor: pointer;"
                  ></i>
                  <el-tag v-if="item?.isPrivate == '1'" type="success" effect="dark" size="small" round style="margin-top: 6px;margin-right: 3px;">
                    private
                  </el-tag>
                </div>
                <imageCom :src="item?.mainImgUrl" :resizeFlag="[ 360 ]" :srcList="[]" fit="contain" :lazy="true" :watermarkFlag="true" />
              </div>
              <div class="text-box">
                <h3 class="text-uniline">{{ item.productName }}</h3>
                <!-- 注意409价格 -->
                <!-- 积分 - 钱 -->
                <div class="money-cont" v-if="item?.productPrice">
                  <template v-if="pointexchangeFlag">
                    <div class="money-text" style="padding-right: 0;">
                      <div class="text-uniline money-iem notranslate" v-if="item?.activityPrice">
                        {{ 
                          proxy?.fnComCurrency(item?.activityPrice).divide(5).format({ 
                            symbol: '', // 不显示单位
                            precision: 0, // 保留两位小数
                            formatWithSymbol: false, // 不显示货币符号
                            decimal: '.', // 小数点
                            thousand: ',' // 千位分隔符
                          })
                        }}
                        <span class="font-size-12" style="color: #999999;">points</span>
                      </div>
                    </div>
                  </template>
                  <template v-else>
                    <div class="money-text">
                      <div class="text-uniline money-iem notranslate">
                        {{ (item?.activityPrice || item?.productPrice) ? fnComCurrency(item.activityPrice || item.productPrice).divide(100).format() : '0' }}
                      </div>
                      <!-- 价格横线 -->
                      <div class="text-uniline money-iem gray notranslate" v-if="!(item?.activityVo?.id == 17 || item?.activityVo?.id == 18)">
                        {{ item?.productPrice ? fnComCurrency(item.productPrice).divide(100).format() : '0' }}
                      </div>
                    </div>
                    <!-- 注意409价格 -->
                    <div
                      class="flex-center transition-3 cart-box"
                      v-if="token"
                      :class="item?.isCartItem == 'Y' ? 'active' : ''"
                      @click.stop="fnShopping(item)"
                    >
                      <van-icon name="shopping-cart-o" />
                      <span class="transition-3 text-info"> Add to cart </span>
                    </div>
                  </template>
                </div>
                <div class="btn-box quotation-btn-box" v-else>
                  <van-button class="com-van-btn" round style="width: 100%;" type="primary" size="small" @click.stop="fnQuotation(item)">
                    {{ $t("common.quotationStr") }}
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
    <div class="text-box" v-if="collectFlag">{{ $t('common.nolistText') }}</div>
  </div>
</template>

<script>
import { getProductList, getCollectFlagProductList, getProductDetailList, changeShoppingCart, getProductListIndex } from '@/api/shop/common';
import { trackCartAddClick } from '@/utils/track';
import { useI18n } from 'vue-i18n';
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
import useDialogStore from '@/store/modules/dialog';
export default {
  props: {
    token: {
      type: [String, Number, null],
      default: ''
    },
    navActiveId: {
      type: Number,
      default: 0
    },
    navAloneTwoList: {
      type: Object,
      default: () => []
    },
    collectFlag: { // 收藏标识
      type: Boolean,
      default: false
    },
    productDetail: { // 商品产品详情标识
      type: Boolean,
      default: false
    },
    productDetailId: {
      type: Number,
      default: 0
    },
    pointexchangeFlag: { // 积分兑换标识
      type: Boolean,
      default: false
    },
    titleShow: { // 标题显示
      type: Boolean,
      default: false
    },
    boxShadow: { // 样式 - 阴影
      type: Boolean,
      default: false
    },
    setmealFlag: { // 套餐标识
      type: Boolean,
      default: false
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
      titleStr: '',
      titleDec: '',
    };
  },
  setup() {
    const { t } = useI18n();
    const appStore = useAppStore();
    const userStore = useUserStore();
    const dialogStore = useDialogStore();
    const instance = getCurrentInstance();
    const proxy = instance.proxy;
    return {
      t,
      appStore,
      userStore,
      dialogStore,
      proxy,
    };
  },
  created() {
    this.fnInit();
  },
  watch: {
    navActiveId: {
      handler(val) {
        this.fnRefresh();
      },
      deep: true
    },
    // navAloneTwoList: {
    //   handler(val) {
    //     this.fnRefresh();
    //   },
    //   deep: true
    // },
    collectFlag: {
      handler(val) {
        this.fnRefresh();
      },
      deep: true
    },
    productDetailId: {
      handler(val) {
        this.fnRefresh();
      },
      deep: true
    },
    pointexchangeFlag: {
      handler(val) {
        this.fnRefresh();
      },
      deep: true
    },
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
      if (this.collectFlag) {
        await getCollectFlagProductList({
          ...this.page,
          userId: this.userStore?.userInfo?.userId || '',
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
      } else if(this.pointexchangeFlag) {
        await getProductListIndex({
          ...this.page,
          id: 16,
        })
          .then((res) => {
            // that.$toast.clear();
            that.loading = false;
            that.titleStr = res?.data?.activityName || '';
            that.titleDec = res?.data?.description || '';
            if (res?.data && res?.data?.productVoList) {
              let rows = res?.data?.productVoList || [];
              that.total = res?.data?.productTotal || 0;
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
      } else if (this.productDetail) {
        await getProductDetailList({
          ...this.page,
          userId: this.userStore?.userInfo?.userId || '',
          id: this.productDetailId || ''
        })
          .then((res) => {
            // that.$toast.clear();
            that.loading = false;
            // 暂无分页开始
            // if(res && res.data) {
            //   let rows = res.data || [];
            //   that.total = rows.length || 0;
            //   that.listArr = that.listArr.concat(rows);
            //   if (that.listArr.length >= that.total) {
            //     //如果列表数据条数>=总条数，不再触发滚动加载
            //     that.finished = true;
            //   }
            // }
            // if (res && res.rows) {
            //   let rows = res.rows || [];
            //   that.total = rows.length || 0;
            //   that.listArr = that.listArr.concat(rows);
            //   if (that.listArr.length >= that.total) {
            //     //如果列表数据条数>=总条数，不再触发滚动加载
            //     that.finished = true;
            //   }
            // }
            // 暂无分页结束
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
      } else if(this.setmealFlag) {
        await getProductListIndex({
          ...this.page,
          id: 17,
        })
          .then((res) => {
            // that.$toast.clear();
            that.loading = false;
            that.titleStr = res?.data?.activityName || '';
            that.titleDec = res?.data?.description || '';
            if (res?.data && res?.data?.productVoList) {
              let rows = res?.data?.productVoList || [];
              that.total = res?.data?.productTotal || 0;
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
      } else {
        // let ids = '';
        // if(this.navActiveId && this.navActiveId != 0) {
        //   ids = this.navActiveId + '';
        //   ids = this.fnArrDispose(this.navAloneTwoList, ids);
        // }
        await getProductList({
          ...this.page,
          userId: this.userStore?.userInfo?.userId || '',
          // productTypes: ids || ""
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
          message: this.$t('common.successOperation')
        });
        if(item?.isCartItem == 'N') item.isCartItem = 'Y';
        this.userStore.fnCartCount(); // 记录购物车数量
      }).catch(() => {
        loadingToast.clear();
      })
    },
    fnArrDispose(arr, ids) {
      if(arr && arr.length > 0) {
        arr.forEach(item => {
          if(item?.id) ids += ',' + item?.id;
          if(item?.children && Array.isArray(item?.children)) ids = this.fnArrDispose(item?.children, ids);
        });
        return ids;
      }
      return ids;
    },
    fnQuotation(item) {
      this.dialogStore.openDialog({
        title: this.t("quotation.titleStr"),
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
.waterfall-container {
  // column-count: 2; /* 列数 */
  // column-gap: 0.14rem; /* 列间距 */
}
.product-item-box {
  display: inline-block;
  margin-bottom: 0.2rem;
  width: calc(50% - 0.07rem);
  &:nth-child(2n+1) {
    margin-right: 0.14rem;
  }
}
:deep.box-shadow {
  .van-pull-refresh {
    overflow: visible;
  }
}
</style>
