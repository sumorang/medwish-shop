<template>
  <!-- 首页和个人中心收藏公用 + 商品详情列表 - pc -->
  <!-- 收藏写在了/my -->
  <div class="com-list-pc" :class="{ 'product-detail' : productDetail }" v-if="listArr && listArr.length > 0">
    <div
      class="product-item"
      v-for="item in listArr"
      :key="item.id"
      @click="$router.push({ path: '/product-detail', query: { id: collectFlag ? item.id : item.id, titleStr: item.productName, crumbs: $route?.query?.crumbs || '' } })"
    >
      <div class="transition-3 img" style="position: relative;">
        <div style="position: absolute;z-index: 99;top: 0;right: 0;font-size: 0;display: flex;">
          <i
            @click.stop="() => {
              let routeData = $router.resolve({path: '/product-detail', query: { id: collectFlag ? item.id : item.id, titleStr: item.productName, crumbs: $route?.query?.crumbs || '' }});
              proxy?.fnOpenRoute(routeData);
            }"
            class="icon-shop icon-shop-tiaozhuan"
            style="font-size: 20px;color: #dddddd;margin-right: 3px;cursor: pointer;"
          ></i>
          <el-tag v-if="item?.isPrivate == '1'" type="success" effect="dark" size="small" round style="margin-top: 6px;margin-right: 3px;">
            private
          </el-tag>
        </div>
        <imageCom :src="item?.mainImgUrl" :resizeFlag="[ 280 ]" :srcList="[]" fit="contain" :lazy="true" :watermarkFlag="true" />
      </div>
      <div class="text-box">
        <h3 class="text-uniline-two">{{ item?.productName }}</h3>
        <!-- 注意409价格 -->
        <div class="money-cont" v-if="item?.productPrice">
          <div class="money-text">
            <div class="text-uniline money-iem notranslate">
              {{ (item?.activityPrice || item?.productPrice) ? proxy?.fnComCurrency(item.activityPrice || item.productPrice).divide(100).format() : '0' }}
            </div>
            <!-- 价格横线 -->
            <div class="text-uniline money-iem gray notranslate" v-if="!(item?.activityVo?.id == 17 || item?.activityVo?.id == 18)">
              {{ item?.productPrice ? proxy?.fnComCurrency(item.productPrice).divide(100).format() : '0' }}
            </div>
          </div>
          <!-- 注意409价格 -->
          <div class="flex-center transition-3 cart-box" v-if="token" :class="item?.isCartItem == 'Y' ? 'active' : ''" @click.stop="fnShopping(item)">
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
    <pagination
      class="com-page-pc"
      v-show="total > 0"
      :total="total"
      v-model:page="queryParams.pageNum"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
      :autoScroll="false"
    />
  </div>
  <div class="com-list-no" v-else>
    <div class="img">
      <img src="@/assets/images/wishlistImg.png" alt="" />
    </div>
    <div class="text-box" v-if="collectFlag">{{ $t('common.nolistText') }}</div>
  </div>
</template>

<script setup lang="ts">
import { Toast } from "vant";
import { useI18n } from 'vue-i18n';
import { getProductList, getCollectFlagProductList, getProductDetailList, changeShoppingCart, getProductListIndex } from '@/api/shop/common';
import { trackCartAddClick } from '@/utils/track';
import useUserStore from '@/store/modules/user';
import useAppStore from '@/store/modules/app';
import useDialogStore from '@/store/modules/dialog';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const dialogStore = useDialogStore();
const props = defineProps({
  token: {
    type:[String, Number],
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
    type: null,
    default: 0
  },
  setmealFlag: { // 套餐标识
    type: Boolean,
    default: false
  }
})

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
//
const listArr = ref([] as any);
const total = ref(0);
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
});
const fnArrDispose = (arr: any, ids: string) => {
  if(arr && arr.length > 0) {
    arr.forEach(item => {
      if(item?.id) ids += ',' + item?.id;
      if(item?.children && Array.isArray(item?.children)) ids = fnArrDispose(item?.children, ids);
    });
    return ids;
  }
  return ids;
};
const getList = async () => {
  // Toast.loading({
  //   className: 'hierarchy',
  //   duration: 0,
  //   forbidClick: true,
  //   // message: "loading...",
  // });
  //
  if(props?.productDetail) {
    await getProductDetailList({
      ...queryParams.value,
      userId: userStore?.userInfo?.userId || '',
      id: props.productDetailId || ''
    }).then(res => {
      // Toast.clear();
      if (res && res?.rows) {
        let rows = res.rows || [];
        total.value = res.total || 0;
        listArr.value = rows || [];
      }
    }).catch(() => {
      // Toast.clear();
    });
  } else if(props?.setmealFlag) {
    await getProductListIndex({
      ...queryParams.value,
      userId: userStore?.userInfo?.userId || '',
      id: 17,
    }).then(res => {
      // Toast.clear();
      if (res && res?.data?.productVoList) {
        let rows = res?.data?.productVoList || [];
        total.value = res?.data?.productTotal || 0;
        listArr.value = rows || [];
      }
    }).catch(() => {
      // Toast.clear();
    });
  }else {
    // let ids = '';
    // if(props.navActiveId && props.navActiveId != 0) {
    //   ids = props.navActiveId + '';
    //   ids = fnArrDispose(props.navAloneTwoList, ids);
    // }
    await getProductList({
      ...queryParams.value,
      userId: userStore?.userInfo?.userId || '',
      // productTypes: ids || ""
    })
      .then((res) => {
        // Toast.clear();
        if (res && res?.rows) {
          let rows = res.rows || [];
          total.value = res.total || 0;
          listArr.value = rows || [];
        }
      })
      .catch(() => {
        // Toast.clear();
      });
  }
};
getList();
const fnRefresh = () => {
  total.value = 0;
  queryParams.value.pageNum = 1;
  queryParams.value.pageSize = 10;
  getList();
}
watch(() => props.navActiveId, () => {
  fnRefresh();
}, { deep: true })
watch(() => props.productDetailId, () => {
  fnRefresh();
}, { deep: true })
// 加入购物车
const fnShopping = (item: any) => {
  if (!item?.id) return;
  trackCartAddClick(item?.id, '1', item?.leastNum || 1); // 埋点 - 加入购物车
  Toast.loading({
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
    Toast.clear();
    Toast({
      className: 'hierarchy',
      type: 'success',
      message: t('common.successOperation')
    });
    getList();
    userStore.fnCartCount(); // 记录购物车数量
  }).catch(() => {
    Toast.clear();
  })
}
//
const fnQuotation = (item: any) => {
  dialogStore.openDialog({
    title: t("quotation.titleStr"),
    class: "com-dialog-box com-dialog-title com-dialog-pull",
    router: "quotationView",
    width: "500px",
    pares: item || {}
  });
}
// token - 刷新
watch(() => userStore.token, (val) => {
  if(val) {
    getList();
  }
}, { deep: true });
</script>

<style lang="scss" scoped>
.product-item {
  width: 259px;
  margin: 0 6px 12px 6px;
  .img {
    height: 321px;
  }
}

@media (max-width: $winWS) {
  .product-item {
    width: 3.15rem;
    margin: 0 0.075rem 0.146rem 0.075rem;
    .img {
      height: 3.9rem;
    }
  }
}
// 详情
.com-list-pc.product-detail {
  .product-item {
    width: calc((100% - 48px) / 5);
    margin-left: 0;
    margin-right: 12px;
    &:nth-child(5n) {
      margin-right: 0;
    }
  }
}
</style>
