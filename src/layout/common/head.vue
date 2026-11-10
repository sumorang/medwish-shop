<template>
  <!-- pc端导航 -->
  <div class="com-head">
    <!-- 头部信息 -->
    <div class="clearfix head-top">
      <div class="logo" @click="router.push({ path: '/index' });"></div>
      <!-- 搜索 -->
      <div class="search-cont" style="position: relative;">
        <!-- 以图搜图 -->
        <div class="font-size-16 pic-icon">
          <el-icon style="margin-right: 3px;" v-if="userStore?.token" @click.stop="fnListSearch"><Box /></el-icon>
          <el-icon @click.stop="fnPicSearch"><Camera /></el-icon>
        </div>
        <el-input
          v-model="searchVal"
          type="text"
          ref="searchValRef"
          size="large"
          auto-complete="off"
          placeholder="What can I do for you…"
          @keyup.enter="onSearch(searchVal)"
          @focus="searchBoxShow = true"
          @blur="fnSearchInpBlur"
        >
          <template #append>
            <el-button @click="onSearch(searchVal)" size="large">Search</el-button>
          </template>
        </el-input>
        <!-- 搜索页面 -->
        <!-- list匹配 -->
        <div class="search-show-box pic-search" v-show="listSearchFlag">
          <div class="font-size-18 close-icon" @click.stop="listSearchFlag = false">
            <el-icon><Close /></el-icon>
          </div>
          <div class="pic-search-content">
            <!-- 浏览器存文件 - 不上传至服务器 -->
            <el-upload
              class="upload-demo list-demo"
              drag
              multiple
              :file-list="listFileList"
              :limit="1"
              accept=".xlsx, .xls"
              :before-upload="listHandleUploadPush"
              :show-file-list="false"
              ref="listUploadRef"
            >
              <div
                class="el-upload__text"
                style="font-size: 12px !important;"
                @click.stop="fnGoUrl('https://medwish.oss-us-west-1.aliyuncs.com/2026/03/13/1efe7746a8f04286bfa392fe89aef935.xlsx')"
              >
                <em>Template Link</em>
              </div>
              <el-icon class="el-icon--upload" style="color: #dedfe0 !important;"><upload-filled /></el-icon>
              <div class="el-upload__text" style="font-size: 12px !important;">
                Please first download the template and fill in the complete product list. Then click "Upload" or drag and drop to upload.
                <br />
                Supported formats:excel | Max.{{ listFileSizeImg || 5 }} MB
              </div>
            </el-upload>
          </div>
        </div>
        <!-- 以图搜图 -->
        <div class="search-show-box pic-search" v-show="picSearchFlag">
          <div class="font-size-18 close-icon" @click.stop="picSearchFlag = false">
            <el-icon><Close /></el-icon>
          </div>
          <div class="pic-search-content">
            <!-- 浏览器存图片 - 不上传至服务器 -->
            <el-upload
              class="upload-demo"
              drag
              multiple
              :file-list="fileList"
              :limit="limitImg"
              accept="image/*"
              :before-upload="handleUploadPush"
              :show-file-list="false"
              ref="uploadRef"
            >
              <el-icon class="el-icon--upload" style="color: #dedfe0 !important;"><upload-filled /></el-icon>
              <div class="el-upload__text" style="font-size: 12px !important;">
                Drag and drop an image or <em>click to upload</em>
                <br />
                Supported formats:JPG,PNG | Max.{{ fileSizeImg || 5 }} MB Min.224px x 224px
              </div>
            </el-upload>
            <!-- <el-upload
                class="upload-demo"
                drag
                multiple
                :file-list="fileList"
                :limit="limitImg"
                accept="image/*"
                :action="upload.url"
                :before-upload="handleBeforeUpload"
                :on-success="handleUploadSuccess"
                :on-error="handleUploadError"
                :on-exceed="handleExceed"
                :show-file-list="false"
                :headers="upload.headers"
                ref="uploadRef"
              >
                <el-icon class="el-icon--upload" style="color: #dedfe0 !important;"><upload-filled /></el-icon>
                <div class="el-upload__text" style="font-size: 12px !important;">
                  Drag and drop an image or <em>click to upload</em>
                  <br />
                  Supported formats:JPG,PNG | Max.{{ fileSizeImg || 5 }} MB Min.224px x 224px
                </div>
              </el-upload> -->
          </div>
        </div>
        <div
          class="search-show-box"
          :class="{ 'search-none': !(searchVal && searchVal.length >= 3) }"
          :key="searchBoxShowKey"
          v-show="searchBoxShow && !picSearchFlag"
          @mouseover="searchBoxHoverFlag = true"
          @mouseout="searchBoxHoverFlag = false"
        >
          <div class="trending-text-box" v-if="!(searchVal && searchVal.length >= 3)">Enter at least 3 characters</div>
          <el-scrollbar style="height: 100%" wrap-class="scrollbar-wrapper" v-else>
            <div class="infinite-list-wrapper trending-search-box">
              <div class="title-box">Products search result ({{ countSearch || 0 }})</div>
              <div v-infinite-scroll="loadProduct" :infinite-scroll-disabled="disabledSearch">
                <div class="cursor trending-search-item" v-for="item in listSearch" :key="item.id" @click="fnProductDetailClick(item)">
                  <div class="img">
                    <imageCom :src="item?.mainImgUrl" :resizeFlag="[ 110 ]" :srcList="[]" fit="contain" :lazy="true" />
                  </div>
                  <div class="text-box" :class="{ 'hasToken': userStore?.token }">
                    <h3 class="text-uniline-two">{{ item?.productName }}</h3>
                    <p class="text-uniline">{{ item?.productModel }}</p>
                  </div>
                  <div class="btn-box" v-if="userStore?.token">
                    <div :class="{ 'green': (item?.isCollect && item?.isCollect == 'Y') }" @click.stop="fnCollect(item)">
                      <van-icon v-if="(item?.isCollect && item?.isCollect == 'Y')" name="like" />
                      <van-icon v-else name="like-o" />
                    </div>
                    <div :class="{ 'green': (item?.isCartItem && item?.isCartItem == 'Y') }" @click.stop="fnShopping(item)">
                      <van-icon v-if="item?.isCartItem && item?.isCartItem == 'Y'" name="shopping-cart" />
                      <van-icon v-else name="shopping-cart-o" />
                    </div>
                  </div>
                </div>
              </div>
              <!-- 误删 - 解决rem状态下滚动不触底问题 -->
              <div style="height: 10px;"></div>
            </div>
            <p class="info-p" v-if="loadSearch">{{ proxy?.$commonTitObj?.common?.pageLoadingText || '' }}</p>
            <p class="info-p" v-if="noMore && !startSearch">{{ proxy?.$commonTitObj?.common?.pageFinishedText || '' }}</p>
          </el-scrollbar>
        </div>
      </div>
      <!-- 右侧信息 -->
      <div class="right-cont">
        <!-- 登录 -->
        <div v-show="!userStore?.token" class="cursor badge-icon" title="login/register" :class="{ 'active' : dropdownLoginShow }">
          <el-dropdown trigger="hover" ref="dropdownLoginRef" @visible-change="(val) => dropdownLoginShow = val || false">
            <div class="badge-icon dropdown-perch">
              <div class="badge-icon-box">
                <div class="badge-img">
                  <img src="@/assets/images/icon/icon_me.png" />
                </div>
                <div class="badge-info">login/register</div>
              </div>
            </div>
            <template #dropdown>
              <div class="com-dropdown-cont-box">
                <div class="login-content-box">
                  <div class="btn-box">
                    <van-button
                      class="com-van-btn"
                      round
                      style="width: 100%;margin-bottom: 10px;"
                      type="primary"
                      size="normal"
                      @click="fnMyClick('/my-info-edit')"
                    >
                      Login
                    </van-button>
                    <van-button
                      class="com-van-btn"
                      round
                      style="width: 100%;margin-bottom: 10px;"
                      type="primary"
                      size="normal"
                      plain
                      @click="dialogStore.fnDialogRegister"
                    >
                      Register
                    </van-button>
                  </div>
                  <van-divider :style="{ color: '#999999', borderColor: '#DDDDDD', padding: '0', margin: '5px' }">Or</van-divider>
                  <div class="other-login-cont">
                    <div class="cursor flex-center other-login-item" @click="doSocialLogin('google')">
                      <img src="@/assets/images/wrap/Login_icon_google@2x.png" alt="" />
                    </div>
                    <div class="cursor flex-center other-login-item" style="margin-top: 5px;" @click="doSocialLogin('facebook')">
                      <img src="@/assets/images/wrap/Login_icon_facebook@2x.png" alt="" />
                    </div>
                  </div>
                </div>
              </div>
            </template>
          </el-dropdown>
        </div>
        <!-- 个人中心 -->
        <div v-show="userStore?.token" class="cursor badge-icon" title="my information" :class="{ 'active' : dropdownMyShow }">
          <el-dropdown trigger="hover" ref="dropdownMyRef" @visible-change="(val) => dropdownMyShow = val || false">
            <div class="badge-icon dropdown-perch">
              <div class="badge-icon-box">
                <div class="badge-img">
                  <img src="@/assets/images/icon/icon_me.png" />
                </div>
                <div class="badge-info">me</div>
              </div>
            </div>
            <template #dropdown>
              <div class=""></div>
              <div class="com-dropdown-cont-box">
                <div class="login-content-box" style="text-align: left;width: 200px;">
                  <div
                    class="cursor com-dropdown-item"
                    :class="{ 'active': route?.path == '/my-info-edit' }"
                    style="font-size: 16px;"
                    @click="fnMyClick('/my-info-edit');dropdownMyRef?.handleClose()"
                  >
                    <span style="line-height: 1.2;color: #666666;">Hi,</span>
                    <br />
                    <div class="text-uniline" style="font-weight: bold;display: 100%;">
                      {{ userStore?.userInfo?.firstName && userStore?.userInfo?.lastName ? (userStore?.userInfo?.lastName + ' ' + userStore?.userInfo?.firstName ) : ''}}
                    </div>
                  </div>
                  <el-divider style="margin: 5px 0;" />
                  <div
                    class="cursor com-dropdown-item"
                    :class="{ 'active': route?.path == item?.routerStr }"
                    v-for="item in navList"
                    :key="item.value"
                    @click="() => {
                      if(item?.value == 5) {
                        fnGoUrl('https://www.medwish.com/system/login');
                        dropdownMyRef?.handleClose()
                      }else {
                        fnMyClick(item?.routerStr);
                        dropdownMyRef?.handleClose()
                      }
                    }"
                  >
                    {{ item.lable }}
                  </div>
                  <el-divider style="margin: 5px 0;" />
                  <div class="cursor com-dropdown-item" style="color: #999999;" @click="fnLogOut();dropdownMyRef?.handleClose();">Sign out</div>
                </div>
              </div>
            </template>
          </el-dropdown>
        </div>
        <!-- 购物车 -->
        <div
          class="cursor badge-icon"
          title="my shopping cart"
          :class="{ 'active' : route?.path === '/cart' ? true : dropdownCartShow }"
          @click="fnMyClick()"
        >
          <el-dropdown
            trigger="click"
            :disabled="!userStore?.token || route?.path == '/cart'"
            ref="dropdownCartRef"
            @visible-change="(val) => { dropdownCartShow = val || false; if(val) dropdownCartKey++;}"
          >
            <div class="badge-icon dropdown-perch">
              <div class="badge-icon-box">
                <div class="badge-img">
                  <van-icon name="shopping-cart-o" />
                </div>
                <div class="badge-info">cart</div>
                <div class="badge-text" v-if="cartCount">
                  <span>{{ cartCount || '' }}</span>
                </div>
              </div>
            </div>
            <template #dropdown>
              <div class="cart-box" id="cartPopCont">
                <div class="cart-box-title">Shopping Cart<van-icon name="shopping-cart-o" /></div>
                <div class="cart-cont-box" v-if="dropdownCartKey" :key="dropdownCartKey">
                  <CartWrap :pcFlag="true" @fnDropdownCartShow="dropdownCartRef?.handleClose()"></CartWrap>
                </div>
              </div>
            </template>
          </el-dropdown>
        </div>
        <!-- 收藏 -->
        <div class="cursor badge-icon" title="my collection" @click="fnMyClick('/my')">
          <el-dropdown trigger="hover" :disabled="true">
            <div class="badge-icon dropdown-perch">
              <div class="badge-icon-box">
                <div class="badge-img">
                  <img src="@/assets/images/icon/pc_icon_like.png" />
                </div>
                <div class="badge-info">wishlist</div>
              </div>
              <div class="badge-text" v-if="collectCount">
                <span>{{ collectCount || '' }}</span>
              </div>
            </div>
          </el-dropdown>
        </div>
        <!-- 客服 -->
        <div
          class="cursor badge-icon"
          title="WhatsApp"
          @click="() => {
            trackWhatsAppClick(); // 埋点 - WhatsApp点击
            fnGoUrl(proxy?.comLinkOutObj[0]?.dictValue)
          }"
        >
          <el-dropdown trigger="hover" :disabled="true">
            <div class="badge-icon dropdown-perch">
              <div class="badge-icon-box">
                <div class="badge-img">
                  <img src="@/assets/images/icon/pc_icon_service.png" />
                </div>
                <div class="badge-info">service</div>
              </div>
            </div>
          </el-dropdown>
        </div>
        <!-- 货币 -->
        <div class="cursor badge-icon" title="currency" :class="{ 'active' : dropdownCurrencyShow }">
          <el-dropdown trigger="hover" ref="dropdownCurrencyRef" @visible-change="(val) => dropdownCurrencyShow = val || false">
            <div class="badge-icon dropdown-perch">
              <div class="badge-icon-box">
                <div class="badge-img">
                  <img src="@/assets/images/icon/Slice6@2x.png" />
                </div>
                <div class="badge-info">currency</div>
              </div>
            </div>
            <template #dropdown>
              <div class="com-dropdown-cont-box">
                <div class="com-dropdown-item active">U.S. dollar</div>
              </div>
            </template>
          </el-dropdown>
        </div>
        <!-- 语言 -->
        <div class="cursor badge-icon" title="language" :class="{ 'active' : dropdownLanguageShow }">
          <el-dropdown trigger="hover" ref="dropdownLanguageRef" @visible-change="(val) => dropdownLanguageShow = val || false">
            <div class="badge-icon dropdown-perch">
              <div class="badge-icon-box">
                <div class="badge-img">
                  <img src="@/assets/images/icon/pc_icon_set.png" />
                </div>
                <div class="badge-info">language</div>
              </div>
            </div>
            <template #dropdown>
              <div
                class="notranslate com-dropdown-cont-box"
                v-for="(item, index) in translatejsList"
                :key="index"
                @click="fnTranslatejsActChange(item)"
              >
                <a class="ignore com-dropdown-item" :class="{ 'active': item?.value == translatejsAct }" href="#">
                  {{ item?.label || '' }}
                </a>
              </div>
            </template>
          </el-dropdown>
        </div>
      </div>
    </div>
    <!-- 导航信息 -->
    <div class="nav-box">
      <!-- 所有导航树 -->
      <div class="nav-all-box">
        <NavAllView :navAllList="appStore.navTreeList" :searchKey="searchKey"></NavAllView>
      </div>
      <!-- 一级分类导航 -->
      <div class="nav-stair-box">
        <NavOneView :bannerList="appStore.navTreeList"></NavOneView>
      </div>
    </div>
  </div>
  <div class="com-head-perch"></div>
</template>

<script setup lang="ts">
import { Toast, Dialog } from "vant";
import { useI18n } from 'vue-i18n';
const { t } = useI18n();
import { fnFileToBase } from "@/utils/index";
import { trackWhatsAppClick, trackSearchClick, trackCartAddClick, trackLanguageSwitch } from "@/utils/track";
import { getSearchProductList, changeShoppingCart, changeCollectProduct, getProductList, uploadFileList } from '@/api/shop/common';
import { authBinding } from '@/api/system/social/auth';
import { HttpStatus } from "@/enums/RespEnum";
import { globalHeaders } from "@/utils/request";
import NavAllView from './navAll.vue';
import NavOneView from './navOne.vue';
import CartWrap from "@/views/shop/pc/cart/index.vue";
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
import useUserStore from '@/store/modules/user';
const userStore = useUserStore();
import useDialogStore from '@/store/modules/dialog';
const dialogStore = useDialogStore();
import { useProductDetailClick } from '@/composables/useProductDetailPageturns';
const { fnProductDetailClick } = useProductDetailClick();
const route = useRoute();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
// 跳转登录判断
const fnMyClick = (path: any = '') => {
  if(userStore?.token) {
    if(path) router.push(path);
  }else {
    dialogStore.fnDialogLogin(); // 登录
  }
};
// 我的-登录
const dropdownLoginRef = ref();
const dropdownLoginShow = ref(false);
// 我的
const dropdownMyRef = ref();
const dropdownMyShow = ref(false);
const navList = ref([
  {
    lable: "Order Center",
    value: 1,
    routerStr: "/order"
  },
  {
    lable: "My Coupons",
    value: 2,
    routerStr: "/coupon"
  },
  {
    lable: "Membership and Points",
    value: 3,
    routerStr: "/grade"
  },
  {
    lable: "Points Exchange Center",
    value: 4,
    routerStr: "/pointexchange"
  },
  {
    lable: "My Favourite",
    value: 6,
    routerStr: "/my"
  },
  {
    lable: "My Workspace",
    value: 5,
    routerStr: ""
  }
]);
// 货币
const dropdownCurrencyRef = ref();
const dropdownCurrencyShow = ref(false);
// 语言
const dropdownLanguageRef = ref();
const dropdownLanguageShow = ref(false);
const translatejsAct = ref(0 as any);
const translatejsList = ref([
  {
    label: 'English',
    value: 0,
    lang: 'english',
    gglang: 'en'
  },
  {
    label: 'Español',
    value: 1,
    lang: 'spanish',
    gglang: 'es'
  },
  {
    label: 'Français',
    value: 2,
    lang: 'french',
    gglang: 'fr'
  },
  {
    label: 'Português',
    value: 3,
    lang: 'portuguese',
    gglang: 'pt'
  },
  {
    label: '简体中文',
    value: 4,
    lang: 'chinese_simplified',
    gglang: 'zh-CN'
  },
] as any);
const fnGetTranslatejsActStart = () => {
  let lang = localStorage.getItem('translateLang') || 'english';
  let langIndex = translatejsList.value.findIndex((item: any) => item.lang == lang);
  if(langIndex == -1) langIndex = 0;
  translatejsAct.value = langIndex;
  fnTranslatejsActChange(translatejsList.value[translatejsAct.value || 0], 'start');
}
const fnTranslatejsActChange = (item: any, start: any = '') => {
  if(item?.value) {
    translatejsAct.value = item?.value;
    window.localStorage.setItem('translateLang', item?.lang);
    changeLang(item?.gglang, start);
  } else {
    translatejsAct.value = 0;
    window.localStorage.setItem('translateLang', translatejsList.value[0]?.lang);
    changeLang(translatejsList.value[0]?.gglang, start);
  }
};
const changeLang = (lang: any, start: any = '') => {
  const combo = document.querySelector('.goog-te-combo') as HTMLSelectElement;
  if (!combo) return;
  if(!start) trackLanguageSwitch(lang);

  combo.value = lang;
  combo.dispatchEvent(new Event('change'));
};
// 购物车
const dropdownCartRef = ref();
const dropdownCartShow = ref(false);
const dropdownCartKey = ref(0);
const cartCount = computed(() => {
  let count = '';
  if(userStore.cartCount) {
    if(Number(userStore.cartCount) > 99) {
      count = '99+';
    }else {
      count = userStore.cartCount + '';
    }
  }
  return count;
});
// 收藏
const collectCount = computed(() => {
  let count = '';
  if(userStore.collectCount) {
    if(Number(userStore.collectCount) > 99) {
      count = '99+';
    }else {
      count = userStore.collectCount + '';
    }
  }
  return count;
});
// 搜索
const searchVal = ref('');
const searchKey = ref(0);
const onSearch = (val: any) => {
  if (!val) return;
  // 存搜索历史
  if (appStore.searchHistory.indexOf(val) === -1) {
    appStore.changeSearchHistory(val)
  }
  trackSearchClick(val); // 埋点 - 搜索点击
  router.push({ path: '/product', query: { pageFlag: 'search', searchVal: val } });
  searchVal.value = '';
  searchKey.value++;
  fnSearchInpBlur();
};
let refreshProductTime = null as any;
watch(searchVal, (val) => {
  if(val && val.length >= 3) {
    refreshProductTime = setTimeout(() => {
      if(refreshProductTime) clearTimeout(refreshProductTime);
      refreshProduct();
    }, 1000);
  }
}, { deep: true });
const queryParams = ref({
  pageNum: 0,
  pageSize: 12,
});
const listSearch = ref([] as any);
const countSearch = ref(0);
const startSearch = ref(true);
const noMore = computed(() => listSearch.value?.length >= countSearch.value);
const disabledSearch = computed(() => loadSearch.value || noMore.value);
const loadSearch = ref(false);
const loadProduct = async () => {
  loadSearch.value = true;
  queryParams.value.pageNum++;
  await getProductList({
    ...queryParams.value,
    userId: userStore?.userInfo?.userId || '',
    productName: searchVal.value || ''
  }).then((res) => {
    startSearch.value = false;
    loadSearch.value = false;
    if(queryParams.value.pageNum == 1) { // 强制清除数据
      listSearch.value = [];
      countSearch.value = 0;
    }
    if (res && res?.rows) {
      listSearch.value = listSearch.value.concat(res?.rows || []);
      countSearch.value = res?.total || 0;
    }
  }).catch(() => {
    startSearch.value = false;
    loadSearch.value = false;
  });
};
const refreshProduct = () => {
  listSearch.value = [];
  countSearch.value = 0;
  startSearch.value = true;
  loadSearch.value = false;
  queryParams.value.pageNum = 0;
  loadProduct();
};
const searchBoxShow = ref(false);
const searchBoxShowKey = ref(0);
watch(searchBoxShow, () => {
  searchBoxShowKey.value++;
});
const searchValRef = ref();
const searchBoxHoverFlag = ref(false);
watch(searchBoxHoverFlag, (val) => {
  searchValRef.value?.focus();
});
const fnSearchInpBlur = () => {
  if(!searchBoxHoverFlag.value) searchBoxShow.value = false;
};
// 搜索-加购
const refreshItemKey = ref(0);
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
      message: proxy?.$commonTitObj?.common?.successOperationText || ''
    });
    if(item?.isCartItem == 'N') item.isCartItem = 'Y';
    userStore.fnCartCount(); // 记录购物车数量
  }).catch(() => {
    Toast.clear();
  })
};
// 搜索-收藏
const fnCollect = (item: any) => {
  if (!item?.id) return
  Toast.loading({
    className: 'hierarchy',
    duration: 0,
    forbidClick: true,
    // message: "loading...",
  });
  changeCollectProduct({ productId: item?.id }).then(res => {
    Toast.clear();
    Toast({
      className: 'hierarchy',
      type: 'success',
      message: proxy?.$commonTitObj?.common?.successOperationText || ''
    });
    if(item?.isCollect == 'N') item.isCollect = 'Y';
    userStore.fnCollectCount(); // 记录收藏数量
  }).catch(() => {
    Toast.clear();
  })
};
// 跳转
const fnGoUrl = (url) => {
  if (url) window.open(url, '_blank')
}
/**
 * 第三方登录
 * @param type
 */
const doSocialLogin = (type: string) => {
  authBinding(type).then((res: any) => {
    if (res.code === HttpStatus.SUCCESS) {
      // 获取授权地址跳转
      window.location.href = res.data;
    } else {
      ElMessage.error(res.msg);
    }
  });
};
// 注销
const fnLogOut = () => {
  Dialog.confirm({
    className: 'com-logout-dialog',
    title: proxy?.$commonTitObj?.common?.logoutTitleText || '',
    message: proxy?.$commonTitObj?.common?.logoutContText || '',
    confirmButtonText: proxy?.$commonTitObj?.common?.logoutConfirmText || '',
    cancelButtonText: proxy?.$commonTitObj?.common?.logoutCancelText || '',
  }).then(() => {
    userStore.logout();
    router.push('/index');
  })
}
// token - 刷新
watch(() => userStore.token, (val) => {
  if(val) {
    searchVal.value = '';
  }
}, { deep: true });
// list匹配
const listSearchFlag = ref(false as any); // list匹配标识
const fnListSearch = () => {
  listSearchFlag.value = true;
}
/* 上传文件开始 */
const listFileList = ref([] as any);
const listFileSizeImg = ref(30 as number);
// 文件上传前拦截
const listHandleBeforeUpload = (file: any) => {
  const type = ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"];
  const isJPG = type.includes(file.type?.toLowerCase());
  //检验文件格式
  if (!isJPG) {
    proxy?.$modal.msgError('The file format is incorrect.');
    return false;
  }
  // 校检文件大小
  if (fileSizeImg.value) {
    const isLt = file.size / 1024 / 1024 < fileSizeImg.value;
    if (!isLt) {
      proxy?.$modal.msgError(proxy?.$commonTitObj?.common?.fileSizeAstrictHint || '');
      return false;
    }
  }
  proxy?.$modal.loading();
  return true;
}
// 不上传至服务器
const listHandleUploadPush = async (file: any) => {
  const isContinueFlag = await listHandleBeforeUpload(file) as any;
  if(isContinueFlag) {
    listSearchFlag.value = false;
    //
    await uploadFileList(file).then(res => {
      appStore?.changeFileResultList(res?.data || []);
      // 跳转
      fileList.value = [];
      proxy?.$modal.closeLoading();
      router.push({
        path: '/matching'
      });
    }).catch(() => {
      proxy?.$modal.closeLoading();
    })
  } else {
    fileList.value = [];
    proxy?.$modal.closeLoading();
    proxy?.$modal.msgError(proxy?.$commonTitObj?.common?.fileFailTextHint || '');
  }
}
/* 上传文件结束 */
// 以图搜图
const picSearchFlag = ref(false as any); // 以图搜图标识
const fnPicSearch = () => {
  picSearchFlag.value = true;
}
/* 上传图片开始 */
const upload = reactive<UploadOption>({
  headers: globalHeaders(),
  url: import.meta.env.VITE_APP_BASE_API + '/resource/oss/upload'
})
const fileList = ref([] as any);
const limitImg = ref(1 as number);
const fileSizeImg = ref(30 as number);
// 图片上传成功返回图片地址
const handleUploadSuccess = async (res: any, file: any) => {
  if (res.code === 200) {
    picSearchFlag.value = false;
    fileList.value = [];
    proxy?.$modal.closeLoading();
    const fileBase = await fnFileToBase(file?.raw);
    appStore?.changeFilePicSearchObj({
      ...res?.data || {},
      fileBlobObj: file || {},
      fileBlob: fileBase || '',
    });
    // 跳转
    router.push({
      path: '/product',
      query: {
        pageFlag: 'search',
        searchVal: 'picSearch',
        picSearchVal: 'picSearch',
      }
    });
  } else {
    fileList.value = [];
    proxy?.$modal.closeLoading();
    proxy?.$modal.msgError(res?.msg || proxy?.$commonTitObj?.common?.fileFailTextHint || '');
  }

}
// 图片上传前拦截
const handleBeforeUpload = (file: any) => {
  const type = ["image/jpeg", "image/jpg", "image/png", "image/bmp", "image/svg"];
  const isJPG = type.includes(file.type?.toLowerCase());
  //检验文件格式
  if (!isJPG) {
    proxy?.$modal.msgError(proxy?.$commonTitObj?.common?.fileFormatAstrictHint || '');
    return false;
  }
  // 校检文件大小
  if (fileSizeImg.value) {
    const isLt = file.size / 1024 / 1024 < fileSizeImg.value;
    if (!isLt) {
      proxy?.$modal.msgError(proxy?.$commonTitObj?.common?.fileSizeAstrictHint || '');
      return false;
    }
  }
  proxy?.$modal.loading();
  return true;
}
// 图片失败拦截
const handleUploadError = (err: any) => {
  fileList.value = [];
  proxy?.$modal.closeLoading();
  proxy?.$modal.msgError(proxy?.$commonTitObj?.common?.fileFailTextHint || '');
}
// 图片个数超出
const handleExceed = () => {
  proxy?.$modal.msgError(proxy?.$commonTitObj?.common?.fileCountAstrictHint || '');
}
// 不上传至服务器 - 浏览器存图片源文件
const handleUploadPush = async (file: any) => {
  const isContinueFlag = await handleBeforeUpload(file) as any;
  if(isContinueFlag) {
    picSearchFlag.value = false;
    //
    const fileBase = await fnFileToBase(file);
    appStore?.changeFilePicSearchObj({
      fileBlobObj: { file: file },
      fileBlob: fileBase || '',
    });
    // 跳转
    fileList.value = [];
    proxy?.$modal.closeLoading();
    router.push({
      path: '/product',
      query: {
        pageFlag: 'search',
        searchVal: 'picSearch',
        picSearchVal: 'picSearch',
      }
    });
  } else {
    fileList.value = [];
    proxy?.$modal.closeLoading();
    proxy?.$modal.msgError(proxy?.$commonTitObj?.common?.fileFailTextHint || '');
  }
}
/* 上传图片结束 */

onMounted(() => {
  // 语言
  fnGetTranslatejsActStart();
});
</script>

<style scoped lang="scss">
.login-content-box {
  box-sizing: border-box;
  padding: 5px 8px;
}
.other-login-cont {
  overflow: hidden;
  box-sizing: border-box;
  padding-bottom: 20px;

  .other-login-item {
    float: left;
    // width: calc((100% - 36px) / 3);
    width: 100%;
    height: 40px;
    border-radius: 8px;
    border: 1px solid #DDDDDD;
    box-sizing: border-box;
    margin-right: 18px;
    display: flex;
    justify-content: center;
    align-items: center;

    &:nth-child(3n) {
      margin-right: 0;
    }

    img {
      height: 24px;
    }
  }
}
//
.com-head-perch {
  width: 100%;
  height: 117px;
}
:deep.com-head {
  position: fixed;
  z-index: 1999;
  top: 0;
  left: 0;
  width: 100%;
  background-color: var(--theme-green);
  text-align: center;
  // 头部信息
  .head-top {
    box-sizing: border-box;
    padding: 18px 64px;
    .right-cont {
      float: right;
      text-align: right;
    }
  }
  .logo {
    cursor: pointer;
    float: left;
    width: 230px;
    height: 36px;
    background: url(@/assets/logo/icon_logo@2x.png) center no-repeat;
    background-size: auto 29px;
  }
  .search-cont {
    display: inline-block;
    width: 566px;
    .pic-icon {
      cursor: pointer;
      position: absolute;
      z-index: 999;
      top: 2px;
      right: 85px;
      box-sizing: border-box;
      padding: 9px 10px 3px;
      color: var(--theme-green);
      background-color: transparent;
    }
    .el-input {
      border-radius: 8px;
      overflow: hidden;
    }
    .el-input__wrapper {
      padding-right: 55px;
    }
  }
  .badge-icon {
    display: flex;
    justify-content: center;
    align-items: center;
    float: left;
    margin: 0 2px;
    height: 45px;
    padding: 6px 0;
    border-radius: 4px;
    position: relative;
    .el-dropdown.is-disabled {
      cursor: pointer !important;
    }
    .badge-icon-box {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      &.none {
        opacity: 0;
        z-index: -1;
      }
    }
    .badge-img {
      height: 24px;
      display: flex;
      align-items: center;
      i {
        font-size: 22px;
        color: #FFFFFF;
      }
      img {
        height: 100%;
        width: auto;
      }
    }
    .badge-info {
      font-size: 12px;
      color: #FFFFFF;
      line-height: 1.7;
      text-align: center;
      word-wrap: break-word;
      text-transform: capitalize;
    }
    .badge-text {
      font-size: 12px;
      color: #FFFFFF;
      position: absolute;
      top: -3px;
      right: -3px;
      width: auto;
      padding: 0 5px;
      height: 18px;
      line-height: 18px;
      text-align: center;
      background: red;
      border-radius: 10px;
      &>span {
        position: relative;
        z-index: 3;
      }
      &::before {
        content: "";
        display: block;
        position: absolute;
        z-index: 1;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        background-color:  rgba(255, 0, 0, 0.3);
        animation: emergeBig linear 1s infinite;
        -webkit-animation: emergeBig linear 1s infinite;
        -moz-animation: emergeBig linear 1s infinite;
        -ms-animation: emergeBig linear 1s infinite;
        -o-animation: emergeBig linear 1s infinite;
      }
    }
    .dropdown-perch {
      // position: absolute;
      // top: -23px;
      // right: -50%;
      // top: -45px;
      // left: -50%;
      // opacity: 0;
      // z-index: -1;
      margin: 0;
      min-width: 60px;
    }
    &:hover {
      background-color: rgba(0, 0, 0, 0.3);
    }
    &.active {
      background-color: rgba(0, 0, 0, 0.3);
      .badge-img {
        i {
          color: #FEE893;
        }
      }
      .badge-info {
        color: #FEE893;
      }
    }
  }
  // 导航信息
  .nav-box {
    box-sizing: border-box;
    height: 36px;
    padding: 0 0.3rem 0 0.43rem;
    display: flex;
    .nav-all-box {
      width: 120px;
      height: 100%;
    }
    .nav-stair-box {
      width: calc(100% - 120px);
    }
  }
}
.search-cont {
  position: relative;
}
:deep.search-show-box {
  position: absolute;
  z-index: 2000;
  top: 50px;
  left: 0;
  width: 566px;
  height: 828px;
  height: calc(100vh - 150px);
  background-color: #FFFFFF;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0px 0 10px rgba(0, 0, 0, 0.3);
  &.pic-search {
    height: 260px !important;
    box-sizing: border-box;
    padding: 32px 20px;
    .close-icon {
      cursor: pointer;
      position: absolute;
      z-index: 999;
      top: 6px;
      right: 8px;
    }
  }
  &.search-none {
    height: 80px;
  }
  .trending-search-box {
    height: 100%;
    .title-box {
      font-weight: 500;
      font-size: 16px;
      color: #000000;
      line-height: 24px;
      text-align: center;
      padding: 20px 0;
      border-bottom: 1px solid #DDDDDD;
    }
    .trending-search-item {
      height: 136px;
      border-bottom: 1px solid #DDDDDD;
      box-sizing: border-box;
      padding: 12px 20px;
      padding-right: 32px;
      overflow: hidden;
      .img {
        float: left;
        margin-right: 23px;
        width: 105px;
        height: 112px;
        img {
          width: 100%;
        }
      }
      .text-box {
        float: left;
        width: calc(100% - 130px);
        height: 100%;
        overflow: hidden;
        box-sizing: border-box;
        padding-top: 16px;
        font-size: 16px;
        color: #999999;
        line-height: 20px;
        text-align: left;
        h3 {
          font-weight: 500;
          color: #666666;
          margin-bottom: 18px;
        }
        &.hasToken {
          width: calc(100% - 183px);
        }
      }
      .btn-box {
        float: right;
        width: 32px;
        height: 100%;
        overflow: hidden;
        box-sizing: border-box;
        padding-top: 16px;
        text-align: center;
        i {
          font-size: 28px;
          margin-bottom: 10px;
          &:hover {
            color: var(--theme-green);
          }
        }
        .green i {
          color: var(--theme-green);
        }
      }
    }
  }
}
.info-p {
  padding: 10px 0 30px;
  font-size: 12px;
  line-height: 1.6;
  color: #000;
}
@media (max-width: 1380px) {
  .com-head {
    .head-top {
      padding-left: 3%;
      padding-right: 3%;
    }
    .search-cont {
      width: calc(94% - 580px);
    }
  }
  .search-show-box {
    width: 100%;
  }
}
@media (max-width: 1000px) {
  .com-head {
    .head-top {
      padding-left: 3%;
      padding-right: 3%;
      position: relative;
      padding-bottom: 15px;
    }
    .search-cont {
      width: calc(100% - 280px);
      position: absolute;
      bottom: 5px;
      left: 5%;
      margin-right: 30px;
    }
  }
  .com-head-perch {
    height: 154px;
  }
}
@media (max-width: 1100px) {
  .search-cont {
    position: static;
  }
  .search-show-box {
    position: fixed;
    top: 68px;
    left: 10vw;
    width: 80vw;
  }
}
@media (max-width: 1000px) {
  .search-show-box {
    top: 120px;
  }
}
// 手机端
@media (max-width: 750px) {
  .com-head {
    display: none;
    .head-top,
    .nav-box {
      display: none;
    }
  }
  .search-show-box {
    display: none;
  }
}
// 购物车
:deep.cart-box {
  position: relative;
  width: 406px;
  height: 798px;
  max-height: calc(90vh - 76px);
  box-sizing: border-box;
  padding: 24px;
  .cart-box-title {
    font-weight: 600;
    font-size: 22px;
    color: #282828;
    line-height: 28px;
    text-align: left;
    margin-bottom: 26px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    i {
      font-size: 21px;
      color: var(--theme-green);
    }
  }
  .cart-cont-box {
    height: calc(100% - 55px);
  }
}
.com-dropdown-cont-box {
  min-width: 200px;
  padding: 5px 0;
  font-size: 14px;
  line-height: 1.6;
  text-align: center;
  .com-dropdown-item {
    padding: 5px 0;
    color: #000;
    &:hover,
    &.active {
      color: var(--theme-green);
    }
  }
}
.trending-text-box {
  text-align: left;
  font-size: 14px;
  line-height: 1.6;
  box-sizing: border-box;
  padding: 10px 10px;
}
// 以图搜图
:deep.pic-search-content {
  width: 100%;
  height: 100%;
  // border: 1px dashed #999;
  box-sizing: border-box;
  border-radius: 8px;
}
</style>
