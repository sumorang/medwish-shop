<template>
  <div class="my-content">
    <!--  -->
    <div class="header">
      <div class="header-top">
        <div class="header-top-left" @click="router.push('/my-info')">
          <div class="avatar">
            <!-- :style="`background-image: url(${userStore.userInfo?.avatar});`" -->
            <div class="avatar-img">
              <imageCom
                :src="userStore.userInfo?.avatar"
                :resizeFlag="[ 120 ]"
                errorFlag="4"
                :srcList="[]"
                fit="cover"
                :lazy="true"
                :watermarkFlag="true"
              />
            </div>
            <img v-if="userStore.token" class="level-img" src="@/assets/images/wrap/img/icon_vip.png" />
          </div>
          <div class="info avatar-info" v-if="userStore.token">
            <div class="text-uniline-two name line" v-if="userStore.userInfo?.firstName || userStore.userInfo?.lastName">
              {{ (userStore.userInfo?.firstName || "") + " " + (userStore.userInfo?.lastName || '') }}
            </div>
            <div class="text-uniline line">{{ userStore.userInfo?.companyName || '' }}</div>
            <div class="text-uniline">{{ userStore.userInfo?.companyPosition || '' }}</div>
          </div>
          <div class="info avatar-info" v-else>
            <div class="name line">{{ $t('my.noLoginStr') }}</div>
          </div>
        </div>
        <div class="header-top-right" @click="router.push({ path: '/settings' })">
          <!-- <img class="icon" src="@/assets/images/wrap/img/icon_alarm.png"> -->
          <img class="icon" src="@/assets/images/wrap/img/icon_setting.png" />
        </div>
      </div>
      <div class="header-bottom" @click="router.push('/grade')">
        <i class="icon-shop icon-shop-huangguan"></i>
        <!-- <img class="icon" src="@/assets/images/wrap/img/icon_meset.png" /> -->
        Membership and Points
      </div>
    </div>
    <!--  -->
    <div class="article">
      <!-- 订单 -->
      <nav class="article-nav">
        <div class="nav-common-title">
          {{ $t('my.orderTitleStr') }}
          <span class="right" @click="router.push('/order')">
            {{ $t('my.allStr') }}
            <van-icon name="arrow" />
          </span>
        </div>
        <div class="menu">
          <div class="menu-li" @click="router.push({ path: '/order', query: { tabFlag: 1 } })">
            <img src="@/assets/images/wrap/img/my/icon_services1.svg" />
            <div class="text">{{ $t('orderList.unpaidStr') }}</div>
          </div>
          <div class="menu-li" @click="router.push({ path: '/order', query: { tabFlag: 2 } })">
            <img src="@/assets/images/wrap/img/my/icon_services2.svg" />
            <div class="text">{{ $t('orderList.processingStr') }}</div>
          </div>
          <!-- <div class="menu-li" @click="router.push({ path: '/order', query: { tabFlag: 3 } })">
            <img src="@/assets/images/wrap/img/icon_order3.png" />
            <div class="text">{{ $t('orderList.shippedStr') }}</div>
          </div> -->
          <div class="menu-li" @click="router.push('/after-sale')">
            <img src="@/assets/images/wrap/img/my/icon_services3.svg" />
            <div class="text">After Sales</div>
          </div>
          <div class="menu-li" @click="router.push({ path: '/order', query: { tabFlag: 5 } })">
            <img src="@/assets/images/wrap/img/my/icon_services4.svg" />
            <div class="text">{{ $t('orderList.completedStr') }}</div>
          </div>
        </div>
      </nav>
      <!-- 静态介绍 -->
      <nav class="article-nav">
        <div class="nav-common-title">{{ $t('my.servicesStr') }}</div>
        <div class="menu">
          <div
            class="menu-li"
            @click="() => {
              trackWhatsAppClick(); // 埋点 - WhatsApp点击
              fnGoUrl(proxy?.comLinkOutObj[0]?.dictValue)
            }"
          >
            <img src="@/assets/images/wrap/img/my/icon_services5.svg" />
            <div class="text">Support</div>
          </div>
          <div class="menu-li" @click="router.push('/daily-check-in')">
            <img src="@/assets/images/wrap/img/my/icon_services6.svg" />
            <div class="text">Check In</div>
          </div>
          <div class="menu-li" @click="router.push('/faq-issue')">
            <img src="@/assets/images/wrap/img/my/icon_services7.svg" />
            <div class="text">FAQ</div>
          </div>
          <div class="menu-li" @click="router.push('/contact-us')">
            <img src="@/assets/images/wrap/img/my/icon_services8.svg" />
            <div class="text">Contact us</div>
          </div>
        </div>
        <div class="menu">
          <div class="menu-li" @click="router.push('/about-medwish')">
            <img src="@/assets/images/wrap/img/my/icon_services9.svg" />
            <div class="text">About MedWish.com</div>
          </div>
          <div class="menu-li" @click="router.push('/coupon')">
            <img src="@/assets/images/wrap/img/my/icon_services10.svg" />
            <div class="text">My Coupons</div>
          </div>
          <div class="menu-li" @click="router.push('/grade')">
            <img src="@/assets/images/wrap/img/my/icon_services11.svg" />
            <div class="text">Membership and Points</div>
          </div>
          <div class="menu-li" @click="router.push('/invite-for-rewards')">
            <img src="@/assets/images/wrap/img/my/icon_services12.svg" />
            <div class="text">Member Invitation</div>
          </div>
        </div>
      </nav>
      <!-- 商品 -->
      <div class="article-content">
        <div class="tab">
          <div
            class="tab-li"
            :class="{ 'active': productActive === index }"
            @click="fnProductListChange(index)"
            v-for="(item, index) in productTitlist"
            :key="item.lable"
          >
            {{ item.lable }}
          </div>
        </div>
        <div class="clearfix product-cont">
          <ProductListView :token="userStore.token" :collectFlag="productActive === 1"></ProductListView>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { trackWhatsAppClick } from "@/utils/track";
import ProductListView from "@/views/index/list.vue";
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

// 商品
const productActive = ref(0);
const productTitlist = ref([
  {
    lable: t('my.productStr'),
  },
  {
    lable: t('my.wishlistStr'),
  }
]);
const fnProductListChange = (index) => {
  if (!userStore.token && index === 1) {
    // 特殊：收藏是需要登录的
    appStore.changeFirstUrl('/my');
    router.push({ path: '/login' })
    return;
  }
  productActive.value = index;
}
// 跳转其他页
const fnGoUrl = (url) => {
  if (url) window.open(url, '_blank')
}
</script>

<style scoped lang="scss">
.menu-li>img {
  width: 0.5rem;
}

.product-cont {
  box-sizing: border-box;
  padding: 0 0.14rem;
}

.avatar-img {
  border-radius: 50%;
  overflow: hidden;
  background-color: #D9D9D9;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
}

.header-top-left {
  width: calc(100% - 0.5rem);
  .info.avatar-info {
    width: calc(100% - 1.7rem);
  }
}

//
.header {
  width: 100%;
  height: 2.9rem;
  background: #008016;
  border-radius: 0rem 0rem 0rem 0rem;
}

.header-top {
  padding: 0.2rem 0.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header-top-left {
  padding-left: 0.07rem;
  display: flex;
  align-items: center;

}

.header-top-left .avatar {
  position: relative;
  text-align: center;
  font-size: 0;
  width: 1.12rem;
  height: 1.12rem;
}

.header-top-left .avatar-img {

  width: 1.12rem;
  height: 1.12rem;
}

.header-top-left .level-img {
  position: absolute;
  width: 0.5rem;
  height: 0.5rem;
  bottom: -0.25rem;
  left: 50%;
  margin-left: -0.25rem;
}

.header-top-left .info {
  margin-left: 0.17rem;

  font-size: 0.21rem;
  color: #FFFFFF;
  line-height: 0.21rem;
  text-transform: none;
}

.header-top-left .info .name {
  font-size: 0.28rem;
  line-height: 1.1;
}

.header-top-left .info .line {
  margin-bottom: 0.07rem;
}

.header-top-right {
  font-size: 0;
}

.header-top-right .icon {
  width: 0.42rem;
  margin-left: 0.21rem;

}

.header-bottom {
  margin: 0.22rem 0.58rem;
  padding: 0.21rem 0 0.2rem;

  background: #FFFFFF;
  box-shadow: 0rem 0.07rem 0.28rem 0rem rgba(0, 0, 0, 0.06);
  border-radius: 0.28rem;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
  display: flex;
  align-items: center;
  font-size: 0.21rem;
  color: #666666;
  line-height: 0.21rem;

  i {
    font-size: 0.36rem;
    color: var(--theme-green);
    margin: 0 5px 0 8px;
  }
}

.header-bottom .icon {
  width: 0.42rem;
  margin-right: 0.14rem;
  margin-left: 0.21rem;
}

.article {
  position: relative;
  background: #F4F8FB;
  border-radius: 0.5rem 0.5rem 0px 0px;
  margin-top: -0.4rem;
  padding-top: 0.35rem;
  z-index: 1;
}

.article .article-nav {
  margin: 0 0.21rem;
  padding: 0.19rem 0.21rem 0.31rem;
  background: #fff;
  border-radius: 0.14rem;
  margin-bottom: 0.28rem;
}

.article-nav .nav-common-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.28rem;
  color: #000000;
  font-weight: 700;
  line-height: 0.33rem;
  text-align: left;
  font-style: normal;
  text-transform: none;
  margin-bottom: 0.14rem;
}

.article-nav .nav-common-title .right {
  display: flex;
  align-items: center;
  font-size: 0.21rem;
  color: #666666;
  line-height: 0.25rem;
  text-transform: none;
  font-weight: 500;
  i {
    font-size: 0.2rem;
    margin-left: 0.1rem;
  }
}

.article-nav .nav-common-title .right .arrow {
  position: relative;
  padding: 0 0.16rem;
}

.article-nav .nav-common-title .right .arrow::after {
  content: "";
  position: absolute;
  width: 0.08rem;
  height: 0.08rem;
  border-top: 0.02rem solid;

  border-right: 0.02rem solid;
  border-color: #666;
  transform: rotate(45deg);
  top: 50%;
  margin-top: -0.06rem;
}

.article-nav .menu {
  display: flex;
  justify-content: space-between;
  margin-top: 0.21rem;
  padding-bottom: 0.14rem;
}

.article-nav .menu .menu-li {
  width: 25%;
  box-sizing: border-box;
  padding: 0 0.2rem;
  margin-top: 0.14rem;
  text-align: center;
  font-size: 0.21rem;
  color: #000000;
  line-height: 0.25rem;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  i {
    font-size: 25px;
  }
}

.article-nav .menu .menu-li .text {
  margin-top: 0.07rem;
}

.article-content {
  width: 100%;

  background: linear-gradient(180deg, rgba(120, 192, 113, 0.3) 0%, rgba(120, 192, 113, 0) 100%);
  border-radius: 0px 0px 0px 0px;
}

.article-content .tab {
  display: flex;
  align-items: center;
  padding: 0.56rem 0;
  font-size: 0.28rem;
  font-weight: bold;
  color: #000000;
  line-height: 0.28rem;
  text-align: center;
  font-style: normal;
  text-transform: none;
}

.article-content .tab .tab-li {
  flex: 1;
  position: relative;
}

.article-content .tab .tab-li.active::after {
  position: absolute;
  left: 50%;
  margin-left: -0.525rem;
  content: '';
  width: 1.05rem;
  height: 0.05rem;
  background: #000000;
  bottom: -0.2rem;

}

.article-content .product {
  display: flex;
  flex-wrap: wrap;

}

.article-content .product .product-li {
  width: calc(50% - 0.21rem);
  margin-left: 0.14rem;
  border-radius: 0.07rem;
  margin-bottom: 0.14rem;
}

.article-content .product .li-img {
  width: 100%;
  height: 3.98rem;
  background: #666;
  border-top-left-radius: 0.07rem;
  border-top-right-radius: 0.07rem;
}

.article-content .product .li-title {
  padding: 0.09rem 0.14rem;
  background: #fff;
}

.article-content .product .main-title {

  font-size: 0.26rem;
  color: #000000;
  line-height: 0.26rem;
  text-align: left;

  text-transform: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.article-content .product .sub-title {
  height: 0.3rem;
  padding: 0.12rem 0;
  font-size: 0.22rem;
  color: #666666;
  line-height: 0.22rem;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
