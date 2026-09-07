<template>
  <!-- 积分兑换 -->
  <div class="point-exchange-pc">
    <div class="clearfix com-leftnav-cont">
      <div class="leftnav-box">
        <LeftNavView :navActive="10"></LeftNavView>
      </div>
      <div class="right-content">
        <h3 class="font-size-24 font-line-1-3 font-weight-600" v-if="titleObj?.title">{{ titleObj?.title || '' }}</h3>
        <h5 class="font-size-12 font-line-1-3" style="margin-bottom: 15px;" v-if="titleObj?.titleDec" v-html="titleObj?.titleDec"></h5>
        <!-- list -->
        <div class="com-list-pc" v-if="listArr && listArr.length > 0">
          <div
            class="product-item"
            v-for="item in listArr"
            :key="item.id"
            @click="router.push({ path: '/product-detail', query: { id: item?.id, titleStr: item?.productName, pointexchangeFlag: '1'  } })"
          >
            <div class="transition-3 img" style="position: relative;">
              <div style="position: absolute;z-index: 99;top: 0;right: 0;font-size: 0;display: flex;">
                <i
                  @click.stop="() => {
                    let routeData = router.resolve({path: '/product-detail', query: { id: item?.id, titleStr: item?.productName, pointexchangeFlag: '1'  }});
                    proxy?.fnOpenRoute(routeData);
                  }"
                  class="icon-shop icon-shop-tiaozhuan"
                  style="font-size: 20px;color: #dddddd;margin-right: 3px;cursor: pointer;"
                ></i>
                <el-tag v-if="item?.isPrivate == '1'" type="success" effect="dark" size="small" round style="margin-top: 6px;margin-right: 3px;">
                  private
                </el-tag>
              </div>
              <imageCom :src="item?.mainImgUrl" :resizeFlag="[ 300 ]" :srcList="[]" fit="contain" :lazy="true" :watermarkFlag="true" />
            </div>
            <div class="text-box">
              <h3 class="text-uniline-two">{{ item?.productName }}</h3>
              <!-- 积分 - 钱 -->
              <div class="money-cont" v-if="userStore?.token && item?.productPrice">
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
                <!-- <div class="money-text">
                  <div class="text-uniline money-iem notranslate">
                    {{ (item?.activityPrice || item?.productPrice) ? proxy?.fnComCurrency(item.activityPrice || item.productPrice).divide(100).format() : '0' }}
                  </div>
                  <div class="text-uniline money-iem gray notranslate">
                    {{ item?.productPrice ? proxy?.fnComCurrency(item.productPrice).divide(100).format() : '0' }}
                  </div>
                </div> -->
                <!-- <div class="flex-center transition-3 cart-box" :class="item?.isCartItem == 'Y' ? 'active' : ''" @click.stop="fnShopping(item)">
                  <van-icon name="shopping-cart-o" />
                  <span class="transition-3 text-info"> Add to cart </span>
                </div> -->
              </div>
              <div class="btn quotation-btn-box" v-else>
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
            :pageSizes="[12, 24, 36, 60]"
          />
        </div>
        <div class="com-list-no" v-else>
          <div class="img">
            <img src="@/assets/images/wishlistImg.png" alt="" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast } from "vant";
import { useI18n } from 'vue-i18n';
import { trackCartAddClick } from "@/utils/track";
import { getProductListIndex, changeShoppingCart } from '@/api/shop/common';
import LeftNavView from "@/views/common/pc/leftNav.vue";
import useUserStore from '@/store/modules/user';
import useAppStore from '@/store/modules/app';
import useDialogStore from '@/store/modules/dialog';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const dialogStore = useDialogStore();
const route = useRoute();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

const titleObj = reactive({
  title: '',
  titleDec: '',
} as any);
// list
const listArr = ref([] as any);
const total = ref(0);
const queryParams = ref({
  pageNum: 1,
  pageSize: 12,
});
const getList = async () => {
  // Toast.loading({
  //   className: 'hierarchy',
  //   duration: 0,
  //   forbidClick: true,
  //   message: "loading...",
  // });
  await getProductListIndex({
    ...queryParams.value,
    id: 16,
  }).then((res) => {
    // Toast.clear();
    titleObj.title = res?.data?.activityName || '';
    titleObj.titleDec = res?.data?.description || '';
    if (res?.data && res?.data?.productVoList) {
      let rows = res?.data?.productVoList || [];
      total.value = res?.data?.productTotal || 0;
      listArr.value = rows || [];
    }
  }).catch(() => {
    // Toast.clear();
  });
};
getList();
const fnRefresh = () => {
  total.value = 0;
  queryParams.value.pageNum = 1;
  queryParams.value.pageSize = 12;
  getList();
}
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
//quotation
const fnQuotation = (item: any) => {
  dialogStore.openDialog({
    title: t("quotation.titleStr"),
    class: "com-dialog-box com-dialog-title com-dialog-pull",
    router: "quotationView",
    width: "500px",
    pares: item || {}
  });
};
</script>

<style lang="scss" scoped>
// list
.product-item {
  width: calc((100% - 40px) / 3);
  margin: 36px 20px 0 0;
  box-shadow: none !important;
  .img {
    height: 310px;
  }
  &:nth-child(3n) {
    margin-right: 0;
  }
  &:nth-child(1),
  &:nth-child(2),
  &:nth-child(3) {
    margin-top: 0;
  }
}
@media (max-width: 1200px) {
  .product-item .img {
    height: 4.9rem;
  }
}
</style>
