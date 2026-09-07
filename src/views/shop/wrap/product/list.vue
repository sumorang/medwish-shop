<template>
  <div class="com-list" v-if="listArr && listArr.length > 0">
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
            <div class="product-item" @click="fnDetail(item)">
              <div class="transition-3 img" style="position: relative;">
                <div style="position: absolute;z-index: 99;top: 0;right: 0;font-size: 0;display: flex;">
                  <i
                    @click.stop="fnDetail(item, 'open')"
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
                <div class="money-cont" v-if="item?.productPrice">
                  <div class="money-text">
                    <div class="text-uniline money-iem notranslate">
                      {{ (item.activityPrice || item.productPrice) ? fnComCurrency(item.activityPrice || item.productPrice).divide(100).format() : '0' }}
                    </div>
                    <!-- 价格横线 -->
                    <div class="text-uniline money-iem gray notranslate" v-if="!(item?.activityVo?.id == 17 || item?.activityVo?.id == 18)">
                      {{ item.productPrice ? fnComCurrency(item.productPrice).divide(100).format() : '0' }}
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
    <!-- <div class="text-box">{{ $t('common.nolistText') }}</div> -->
  </div>
</template>

<script>
import { fnBaseToFile, compressFileRecursive } from "@/utils/index";
import { removeEmptyValues } from '@/utils/index';
import productListObj from "@/api/productList.json";
import productListOneObj from "@/api/productListOne.json";
import { getProductList, getProductListIndex, changeShoppingCart, getProductListPicSearch } from '@/api/shop/common';
import { trackCartAddClick } from '@/utils/track';
import { useI18n } from 'vue-i18n';
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
import useDialogStore from '@/store/modules/dialog';
export default {
  props: {
    token: {
      type: String,
      default: ''
    },
    sortObj: {
      default: () => {}
    },
    navBrandId: null
  },
  data() {
    return {
      refreshing: false,
      loading: false,
      finished: false,
      listArr: [],
      page: {
        pageNum: 1,
        pageSize: 20, // 以图搜图没有分页 - 后端说最高20条
      },
      total: 0,
      // list
      productListData: JSON.parse(JSON.stringify(productListObj)),
      productListOneData: JSON.parse(JSON.stringify(productListOneObj)),
    };
  },
  setup() {
    const instance = getCurrentInstance();
    const proxy = instance.proxy;
    const { t } = useI18n();
    const appStore = useAppStore();
    const userStore = useUserStore();
    const dialogStore = useDialogStore();
    return {
      t,
      appStore,
      userStore,
      dialogStore,
      proxy,
    };
  },
  computed: {
    routeQueryId() {
      let idJson = this.productListOneData[this.$route?.path || ''] || '';
      let routeItem = this.appStore.navTreeObjId[idJson || ''] || {};
      // let routeStrArr = this.$route?.path?.split('/');
      // routeStrArr = removeEmptyValues(routeStrArr);
      // let routeStr = routeStrArr.pop();
      // if(routeStr && routeStr.indexOf('page') !== -1) {
      //   routeStr = routeStrArr.pop();
      // }
      // let routeItem = this.appStore.navTreeObj[routeStr] || {};
      // // json 对应数据
      // if(!routeItem?.id) {
      //   let idJson = this.productListData[routeStr] || '';
      //   if(idJson) routeItem = this.appStore.navTreeObjId[idJson] || {};
      // }
      //
      let ids = '';
      if(routeItem?.id) ids = this.fnArrDispose(routeItem?.children, routeItem?.id);
      //
      let specialId = '';
      if(this.$route?.path === '/fda-product') {
        specialId = '3';
      }else if(this.$route?.path === '/ce-product') {
        specialId = '2';
      }
      //
      return this.$route.query?.id || ids + '' || specialId || '';
    },
    routeQueryCrumbs() {
      let idJson = this.productListOneData[this.$route?.path || ''] || '';
      let routeItem = this.appStore.navTreeObjId[idJson || ''] || {};
      // let routeStrArr = this.$route?.path?.split('/');
      // routeStrArr = removeEmptyValues(routeStrArr);
      // let routeStr = routeStrArr.pop();
      // if(routeStr && routeStr.indexOf('page') !== -1) {
      //   routeStr = routeStrArr.pop();
      // }
      // let routeItem = this.appStore.navTreeObj[routeStr] || {};
      // // json 对应数据
      // if(!routeItem?.id) {
      //   let idJson = this.productListData[routeStr] || '';
      //   if(idJson) routeItem = this.appStore.navTreeObjId[idJson] || {};
      // }
      return this.$route.query?.crumbs || routeItem?.crumbsArr?.join(',') || '';
    },
    routeQuerySearchVal() {
      let routeStrArr = this.$route?.path?.split('/');
      routeStrArr = removeEmptyValues(routeStrArr);
      let routeStr = routeStrArr.pop();
      if(routeStr && routeStr.indexOf('page') !== -1) {
        routeStr = routeStrArr.pop();
      }
      let searchVal = '';
      if(routeStr === 'shtxc-medical-dialysis-scale' || routeStr === 'shtxc-medical-dialysis-scale-en') {
        searchVal = 'SHTXC Medical dialysis scale';
      }else if(routeStr === 'magnifying-glass') {
        searchVal = 'Magnifying glass';
      }
      return this.$route?.query?.searchVal || searchVal || '';
    },
    routeQueryFlag() {
      let routeStrArr = this.$route?.path?.split('/');
      routeStrArr = removeEmptyValues(routeStrArr);
      let routeStr = routeStrArr.pop();
      if(routeStr && routeStr.indexOf('page') !== -1) {
        routeStr = routeStrArr.pop();
      }
      let flag = '';
      if(routeStr === 'fda-product' || routeStr === 'ce-product') {
        flag = 'index';
      }
      return this.$route?.query?.flag || flag || '';
    }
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
    sortObj: {
      handler(val) {
        this.fnRefresh();
      },
      deep: true
    },
    navBrandId: {
      handler(val) {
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
      if(this.$route?.query?.brandFlag) { // 品牌
        await getProductList({
          ...this.page,
          newBrandId: this.$route?.query?.brandId || '',
          newBrandSignId: this?.navBrandId || '',
          orderByColumn: this.sortObj?.orderByColumn || '',
          isAsc: this.sortObj?.isAsc || ''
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
      } else if (this.routeQueryFlag === 'index') { // 从首页活动商品过来
        await getProductListIndex({
          ...this.page,
          userId: this.userStore?.userInfo?.userId || '',
          id: this.routeQueryId || "",
          orderByColumn: this.sortObj?.orderByColumn || '',
          isAsc: this.sortObj?.isAsc || ''
        })
          .then((res) => {
            let total = res?.data?.productTotal || 0;
            let rows = res?.data?.productVoList || [];
            // that.$toast.clear();
            that.loading = false;
            if (rows) {
              that.total = total || 0;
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
      } else if (this.$route?.query?.searchVal == 'picSearch' && this.$route?.query?.picSearchVal == 'picSearch') {
        // 以图搜图
        let file = fnBaseToFile(this?.appStore?.filePicSearchObj?.fileBlob || null);
        if(!file) {
          that.$toast({
            className: 'hierarchy',
            message: "Please operate again."
          })
          return
        }
        // 压缩
        let fileNew = await compressFileRecursive(file);
        if(!fileNew) {
          that.$toast({
            className: 'hierarchy',
            message: "Please operate again."
          })
          return
        }
        await getProductListPicSearch(fileNew)
          .then((res) => {
            // that.$toast.clear();
            that.loading = false;
            if (res && res?.data) {
              let rows = res?.data || [];
              that.total = res?.data?.length || 0;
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
        await getProductList({
          ...this.page,
          userId: this.userStore?.userInfo?.userId || '',
          productTypes: this.$route?.query?.searchVal ? "" : (this.routeQueryId || ""),
          productName: this.$route?.query?.searchVal || "",
          orderByColumn: this.sortObj?.orderByColumn || '',
          isAsc: this.sortObj?.isAsc || ''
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
    // 跳转商品详情
    fnDetail(item, flag = '') {
      if(flag == 'open') {
        let routeData = this.$router.resolve({path: '/product-detail', query: { id: item.id, titleStr: item.productName, crumbs: this.routeQueryCrumbs || '' }});
        this.proxy?.fnOpenRoute(routeData);
      } else {
        this.$router.push({ path: '/product-detail', query: { id: item.id, titleStr: item.productName, crumbs: this.routeQueryCrumbs || '' } })
      }
    },
// 打开报价弹窗
    fnQuotation(item) {
      this.dialogStore.openDialog({
        title: this.t("quotation.titleStr"), // 弹窗标题（国际化）
        class: "com-dialog-box com-dialog-title com-dialog-pull", // 弹窗样式
        router: "quotationView", // 弹窗路由
        width: "500px", // 弹窗宽度
        pares: item || {} // 传递给弹窗的商品数据
      });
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
  },
};
</script>

<style lang="scss" scoped>
// .waterfall-container {
//   column-count: 2; /* 列数 */
//   column-gap: 0.14rem; /* 列间距 */
// }
.product-item-box {
  display: inline-block;
  margin-bottom: 0.2rem;
  width: calc(50% - 0.07rem);
  &:nth-child(2n+1) {
    margin-right: 0.14rem;
  }
}
</style>
