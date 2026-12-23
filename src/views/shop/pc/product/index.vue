<template>
  <!-- 面包屑内容 -->
  <BreadcrumbView :pageFlag="route?.query?.pageFlag" :categoryId="idCategory"></BreadcrumbView>
  <!-- 商品列表 -->
  <div class="product-pc-view">
    <div class="clearfix product-cont">
      <!-- list -->
      <div class="clearfix com-list-pc">
        <el-affix
          target=".product-pc-view"
          :offset="appStore?.winW > 1000 ? 130 : 165"
          class="com-left-affix"
          v-if="route?.query?.pageFlag == 'brand' && brandTagList && brandTagList.length > 0"
        >
          <div class="com-left-nav">
            <div
              class="transition-3 left-nav-item"
              :class="{ 'active': item?.id == navBrandId }"
              v-for="item in brandTagList"
              :key="item?.id"
              @click="fnNavBrandClick(item)"
            >
              {{ item?.signName }}<el-icon><ArrowRight /></el-icon>
            </div>
          </div>
        </el-affix>
        <el-affix target=".content-box" :offset="appStore?.winW > 1000 ? 130 : 165" class="com-left-affix" v-else-if="route?.query?.solutionFlag">
          <div class="com-left-nav">
            <div
              class="transition-3 left-nav-item"
              :class="{ 'active': item?.categoryId == solutionId }"
              v-for="item in solutionNavList"
              :key="item?.categoryId"
              @click="fnSolutionNavClick(item)"
            >
              {{ item?.categoryName }}<el-icon><ArrowRight /></el-icon>
            </div>
          </div>
        </el-affix>
        <el-affix
          target=".product-pc-view"
          :offset="appStore?.winW > 1000 ? 130 : 165"
          class="com-left-affix"
          v-else-if="routeQueryId && routeQueryFlag !== 'index' && navSubsetList && navSubsetList.length > 0"
        >
          <div class="com-left-nav">
            <div
              class="transition-3 left-nav-item"
              :class="{ 'active': item?.id == navSubsetId }"
              v-for="item in navSubsetList"
              :key="item?.id"
              @click="fnNavSubsetClick(item)"
            >
              {{ item?.label }}<el-icon><ArrowRight /></el-icon>
            </div>
          </div>
        </el-affix>

        <div
          class="clearfix com-list-all-box"
          :class="{ 'solution-box' : (route?.query?.pageFlag == 'brand' && brandTagList && brandTagList.length > 0) || route?.query?.solutionFlag || (routeQueryId && routeQueryFlag !== 'index' && navSubsetList && navSubsetList.length > 0) }"
        >
          <div v-if="route?.query?.pageFlag == 'brand'">
            <div class="tit-top-box" style="overflow: hidden;">
              <div style="width: 100px;height: auto;margin-right: 12px;float: left;" v-if="brandObj?.logoUrl">
                <imageCom :src="brandObj?.logoUrl" :resizeFlag="[ 100 ]" errorFlag="0" :srcList="[]" fit="contain" :lazy="true" />
              </div>
              <div class="title-box">
                {{ route?.query?.brandname || brandObj?.name || '' }}
              </div>
              <div class="info-box" v-html="brandObj?.description"></div>
            </div>
          </div>
          <div v-else>
            <div class="title-box">
              {{ navSubsetTit || routeQueryTitleName || (routeQuerySearchVal == 'picSearch' && route?.query?.picSearchVal == 'picSearch' ? '' : routeQuerySearchVal) || '' }}
            </div>
            <div class="info-box" v-html="navItemObj?.desc || seoObj?.description || ''"></div>
          </div>
          <!-- 以图搜图 -->
          <div v-if="routeQuerySearchVal == 'picSearch' && route?.query?.picSearchVal == 'picSearch'">
            <imagePreviewBase
              v-if="appStore?.filePicSearchObj?.url || appStore?.filePicSearchObj?.fileBlob"
              :width="80"
              :height="80"
              :src="appStore?.filePicSearchObj?.url || appStore?.filePicSearchObj?.fileBlob"
              :preview-src-list="[appStore?.filePicSearchObj?.url || appStore?.filePicSearchObj?.fileBlob]"
              fit="contain"
            />
          </div>
          <!-- FAQ -->
          <div class="sort-box" style="margin-top: 8px;display: block;">
            <div class="faq-collapse-box">
              <el-collapse style="width: 100%;">
                <el-collapse-item name="FAQ" title="FAQ">
                  <div v-for="(item, index) in faqList" :key="index" class="faq-item" :class="{ open: faqActive === Number(index) }">
                    <div class="faq-q" @click="fnFaqToggle(Number(index))">
                      <span>{{ item?.name }}</span>
                    </div>
                    <div class="faq-a">
                      {{ item?.text || '' }}
                    </div>
                  </div>
                </el-collapse-item>
              </el-collapse>
            </div>
          </div>
          <!-- 排序 -->
          <template v-if="!(routeQuerySearchVal == 'picSearch' && route?.query?.picSearchVal == 'picSearch')">
            <div class="sort-box" style="margin-top: 20px;">
              <el-icon><Finished /></el-icon>
              <span class="sort-info">Sort by:</span>
              <el-dropdown trigger="hover">
                <div class="sort-dropdown-box">
                  {{ sortObj?.lable }}<el-icon><ArrowDown /></el-icon>
                </div>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item
                      class="sort-dropdown-item"
                      :class="{ 'active': sortObj?.value == item.value }"
                      v-for="item in sortList"
                      :key="item.value"
                      @click="fnSortClick(item)"
                    >
                      {{ item?.lable }}
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
            </div>
          </template>
          <div class="com-list-all-cont" v-if="listArr && listArr.length > 0">
            <div class="product-item" v-for="item in listArr" :key="item.id" @click="fnProductDetailClick(item)">
              <div class="transition-3 img">
                <div style="position: absolute;z-index: 99;top: 0;right: 0;font-size: 0;display: flex;">
                  <i
                    @click.stop="fnProductDetailClick(item, true)"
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
                <h3 class="text-uniline-two">{{ item?.productName }} {{ item?.productModel }}</h3>
                <!-- 注意409价格 -->
                <div class="money-cont" v-if="item?.productPrice">
                  <div class="money-text">
                    <div class="text-uniline money-iem notranslate">
                      {{ proxy?.fnComPrice(item.activityPrice || item.productPrice || 0) }}
                    </div>
                    <!-- 价格横线 -->
                    <div class="text-uniline money-iem gray notranslate" v-if="!(item?.activityVo?.id == 17 || item?.activityVo?.id == 18)">
                      {{ proxy?.fnComPrice(item.productPrice || 0) }}
                    </div>
                  </div>
                  <!-- 注意409价格 -->
                  <div
                    class="flex-center transition-3 cart-box"
                    v-if="userStore?.token"
                    :class="item?.isCartItem == 'Y' ? 'active' : ''"
                    @click.stop="fnShopping(item)"
                  >
                    <van-icon name="shopping-cart-o" />
                    <span class="transition-3 text-info"> Add to cart </span>
                  </div>
                </div>
                <div class="btn-box quotation-btn-box" v-else>
                  <van-button class="com-van-btn" round style="width: 100%;" type="primary" size="small" @click.stop="fnQuotation(item)">
                    Get Quotation
                  </van-button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style="clear: both;"></div>
        <template v-if="!(routeQuerySearchVal == 'picSearch' && route?.query?.picSearchVal == 'picSearch')">
          <pagination
            v-if="listArr && listArr.length > 0"
            class="com-page-pc"
            v-show="total > 0"
            :total="total"
            v-model:page="queryParams.pageNum"
            v-model:limit="queryParams.pageSize"
            @pagination="getList"
            :autoScroll="false"
            :pageSizes="[12, 24, 36, 60]"
          />
        </template>
      </div>
      <div class="com-list-no" v-if="!(listArr && listArr.length > 0)">
        <div class="img">
          <img src="@/assets/images/wishlistImg.png" alt="" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast } from "vant";
import { trackCategoryClick, trackCartAddClick } from "@/utils/track";
import { fnBaseToFile, compressFileRecursive } from "@/utils/index";
import { removeEmptyValues } from '@/utils/index';
import { getProductList, getProductListIndex, changeShoppingCart, getSolutionDetail, getNavSubsetList, getNavAllTree, getProductListSolution, getNavParentId, getProductListPicSearch, listcooperativebrandDetail, listbrandTag } from '@/api/shop/common';
import BreadcrumbView from "./common/breadcrumb.vue";
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
import useUserStore from '@/store/modules/user';
const userStore = useUserStore();
import useDialogStore from '@/store/modules/dialog';
const dialogStore = useDialogStore();
import { useCategoryClick } from '@/composables/useProductPageturns';
const { fnArrDispose, fnCategoryClick } = useCategoryClick();
import { useProductDetailClick } from '@/composables/useProductDetailPageturns';
const { fnProductDetailClick } = useProductDetailClick();
const route = useRoute();
const router = useRouter();
const props = defineProps({
  listObj: {
    type: Object,
    default: () => {}
  },
})

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

// 对应分类id - 单个
const idCategory = computed(() => {
  let id = '';
  if(props?.listObj?.typeId) { // langCode跳转
    id = props?.listObj?.typeId;
  } else if(route?.query?.id) { // id跳转
    id = (route?.query?.id + '')?.split(',')[0];
  }
  return id || '';
});

// 备用路由
const navItemObj = ref({} as any);
const routeQueryId = computed(() => {
  let routeItem = appStore.navTreeObjId[props?.listObj?.typeId || ''] || {};
  //
  let ids = '';
  if(routeItem?.id) ids = fnArrDispose(routeItem?.children, routeItem?.id);
  //
  navItemObj.value = {};
  let idStr = route?.query?.id ? route?.query?.id + '' : (ids + '' || '') as string;
  if(idStr) {
    idStr = idStr?.split(",")[0];
    navItemObj.value = appStore.navTreeObjId[idStr] || {};
  }
  //
  let specialId = '';
  if(route?.path === '/fda-product') {
    specialId = '3';
  }else if(route?.path === '/ce-product') {
    specialId = '2';
  }
  //
  return route?.query?.id || ids + '' || specialId || '' as any;
});
const routeQueryTitleName = computed(() => {
  let routeItem = appStore.navTreeObjId[props?.listObj?.typeId || ''] || {};
  //
  let specialStr = '';
  if(route?.path === '/fda-product') {
    specialStr = 'FDA Products';
  }else if(route?.path === '/ce-product') {
    specialStr = 'CE Products';
  }
  //
  return route?.query?.titleName || routeItem?.label || specialStr || '';
});
const routeQuerySearchVal = computed(() => {
  let routeStrArr = route?.path?.split('/') as any;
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
  return route?.query?.searchVal || searchVal || '';
});
const routeQueryFlag = computed(() => {
  let routeStrArr = route?.path?.split('/') as any;
  routeStrArr = removeEmptyValues(routeStrArr);
  let routeStr = routeStrArr.pop();
  if(routeStr && routeStr.indexOf('page') !== -1) {
    routeStr = routeStrArr.pop();
  }
  let flag = '';
  if(routeStr === 'fda-product' || routeStr === 'ce-product') {
    flag = 'index';
  }
  return route?.query?.flag || flag || '';
});
//
appStore.changeNavImgObj({
  imgSrc: route?.query?.pagePlusImage || ''
});
// sort
const sortObj = ref({} as any);
const sortList = [
  {
    lable: 'Popular First',
    value: 0,
    orderByColumn: '',
    isAsc: ''
  },
  {
    lable: 'Newest Items First',
    value: 1,
    orderByColumn: 'create_time',
    isAsc: 'desc'
  },
  {
    lable: 'from A to Z',
    value: 2,
    orderByColumn: 'product_name',
    isAsc: 'asc'
  },
  {
    lable: 'from Z to A',
    value: 3,
    orderByColumn: 'product_name',
    isAsc: 'desc'
  },
  {
    lable: 'Price: Low to High',
    value: 4,
    orderByColumn: 'product_price',
    isAsc: 'asc'
  },
  {
    lable: 'Price: High to Low',
    value: 5,
    orderByColumn: 'product_price',
    isAsc: 'desc'
  }
];
sortObj.value = appStore?.productSortObj?.value ? appStore?.productSortObj : sortList[0];
const fnSortClick = (item: any) => {
  sortObj.value = item;
}
// list
const listArr = ref([] as any);
const total = ref(0);
const queryParams = ref({
  pageNum: 1,
  pageSize: 12,
});
watch(queryParams, (val) => {
  appStore?.changeProductQueryParams({
    id: routeQueryId.value || '',
    ...(val || {
      pageNum: 1,
      pageSize: 12
    }),
  });
}, { deep: true });

// solution
const solutionNavList = ref([] as any);
const solutionId = ref(null as any);
const fnGetSolutionNavList = async () => {
  let res = await getSolutionDetail(routeQueryId.value) as any;
  // if(res?.data?.productTypeVoList && res?.data?.productTypeVoList.length > 0) {
  //   solutionNavList.value = res?.data?.productTypeVoList;
  //   solutionId.value = res?.data?.productTypeVoList[0].typeId;
  //   getList();
  // }
  if(res?.data?.categoryVoList && res?.data?.categoryVoList.length > 0) {
    solutionNavList.value = res?.data?.categoryVoList;
    solutionId.value = res?.data?.categoryVoList[0].categoryId;
    getList();
  }
  return res;
};
const fnSolutionNavClick = (item: any) => {
  if(item?.categoryId) {
    solutionId.value = item?.categoryId;
    fnRefresh();
  }
}
// 有分类
const navSubsetId = ref('' as any);
const navSubsetIds = ref('' as any);
const navSubsetTit = ref('' as string);
const navSubsetList = ref([] as any);
const fnGetNavSubsetList = (id) => {
  navSubsetId.value = '';
  navSubsetIds.value = '';
  navSubsetTit.value = '';
  if(!id) return;
  getNavAllTree({ ancestors: id }).then(res => {
    navSubsetList.value = res?.data || [];
  })
};
const fnNavSubsetClick = (item: any) => {
  if(item?.id) {
    if(item?.children) {
      fnCategoryClick(item);
    }else {
      navSubsetId.value = item?.id;
      navSubsetIds.value = fnArrDispose(item?.children, item?.id);
      navSubsetTit.value = item?.label;
      trackCategoryClick(navSubsetId.value || ''); // 埋点 - 大分类点击
      fnRefresh();
    }
  }
};
//
const getList = async () => {
  // Toast.loading({
  //   className: 'hierarchy',
  //   duration: 0,
  //   forbidClick: true,
  //   message: "loading...",
  // });
  if(route?.query?.pageFlag == 'brand') { // 品牌
    await getProductList({
      ...queryParams.value,
      newBrandId: route?.query?.brandId || '',
      newBrandSignId: navBrandId.value || '',
      orderByColumn: sortObj.value?.orderByColumn || '',
      isAsc: sortObj.value?.isAsc || ''
    })
      .then((res) => {
        // Toast.clear();
        if (res && res?.rows) {
          let rows = res?.rows || [];
          total.value = res?.total || 0;
          listArr.value = rows || [];
        }
      })
      .catch(() => {
        // Toast.clear();
      });
  }else if (routeQueryFlag.value == 'index') { // 从首页活动商品过来
    await getProductListIndex({
      ...queryParams.value,
      userId: userStore?.userInfo?.userId || '',
      id: routeQueryId.value || "",
      orderByColumn: sortObj.value?.orderByColumn || '',
      isAsc: sortObj.value?.isAsc || ''
    })
      .then((res) => {
        // Toast.clear();
        if (res && res?.data) {
          let rows = res?.data?.productVoList || [];
          total.value = res?.data?.productTotal || 0;
          listArr.value = rows || [];
        }
      })
      .catch(() => {
        // Toast.clear();
      });
  }else if(route?.query?.solutionFlag) {
    await getProductListSolution({
      ...queryParams.value,
      userId: userStore?.userInfo?.userId || '',
      categoryId: solutionId.value,
      orderByColumn: sortObj.value?.orderByColumn || '',
      isAsc: sortObj.value?.isAsc || ''
    })
      .then((res) => {
        // Toast.clear();
        if (res && res?.rows) {
          let rows = res?.rows || [];
          total.value = res?.total || 0;
          listArr.value = rows || [];
        }
      })
      .catch(() => {
        // Toast.clear();
      });
  }else if (routeQuerySearchVal.value == 'picSearch' && route?.query?.picSearchVal == 'picSearch') {
    // 以图搜图
    let file = fnBaseToFile(appStore?.filePicSearchObj?.fileBlob || null) as any;
    if(!file) {
      Toast({
        className: 'hierarchy',
        message: 'Please operate again.'
      });
      return
    }
    // 压缩
    let fileNew = await compressFileRecursive(file);
    if(!fileNew) {
      Toast({
        className: 'hierarchy',
        message: 'Please operate again.'
      });
      return
    }
    await getProductListPicSearch(fileNew)
      .then((res) => {
        // Toast.clear();
        if (res && res?.data) {
          let rows = res?.data || [];
          total.value = res?.data?.length || 0;
          listArr.value = rows || [];
        }
      })
      .catch(() => {
        // Toast.clear();
      });
  }else {
    await getProductList({
      ...queryParams.value,
      userId: userStore?.userInfo?.userId || '',
      productTypes: routeQuerySearchVal.value ? "" : (navSubsetIds.value || routeQueryId.value || ""),
      productName: routeQuerySearchVal.value || "",
      orderByColumn: sortObj.value?.orderByColumn || '',
      isAsc: sortObj.value?.isAsc || ''
    })
      .then((res) => {
        // Toast.clear();
        if (res && res?.rows) {
          let rows = res?.rows || [];
          total.value = res?.total || 0;
          listArr.value = rows || [];
        }
      })
      .catch(() => {
        // Toast.clear();
      });
  }
};
const fnRefresh = () => {
  total.value = 0;
  queryParams.value.pageNum = 1;
  queryParams.value.pageSize = 12;
  if(appStore?.productQueryParams?.id == routeQueryId.value) {
    queryParams.value.pageNum = appStore?.productQueryParams?.pageNum || 1;
    queryParams.value.pageSize = appStore?.productQueryParams?.pageSize || 12;
  }
  getList();
}
// 品牌
const brandObj = ref({} as any);
const fnGetBrandObj = () => {
  if(!route?.query?.brandId) return;
  listcooperativebrandDetail(route?.query?.brandId).then(res => {
    brandObj.value = res?.data || {};
  })
}
// 品牌标签
const brandTagList = ref([] as any);
const fnGetBrandTagList = () => {
  if(!route?.query?.brandId) return;
  listbrandTag({ brandId: route?.query?.brandId }).then(res => {
    brandTagList.value = res?.data || [];
  })
}
const navBrandId = ref(null as any);
const fnNavBrandClick = (item: any) => {
  navBrandId.value = item?.id;
  fnRefresh();
}
//
const fnInit = () => {
  if(routeQueryId.value && routeQueryFlag.value != 'index') {
    fnGetNavSubsetList(routeQueryId.value?.split(',')[0]);
  }
  if(!route?.query?.solutionFlag){
    fnRefresh();
  }
}
// FAQ 手风琴
const faqActive = ref();
const fnFaqToggle = (index: number) => {
  faqActive.value = faqActive.value === index ? -1 : index;
}
// FAQ
const faqList = ref([] as any);
// seo
const seoObj = ref({} as any);
let schemaScript: HTMLScriptElement | null = null;
let keywordsMeta: HTMLMetaElement | null = null;
let descriptionMeta: HTMLMetaElement | null = null;
// 组件存活标识，卸载后不再向 head 插入标签
let seoAliveFlag = true;
// 手动在 <title> 后插入/更新 meta 标签（vue-meta 生成的标签只能追加到 head 末尾）
const fnUpsertMeta = (name: string, content: string) => {
  // 先清理 head 中已存在的同名 meta（含其他页面泄漏的），保证全局只有一份
  document.head.querySelectorAll(`meta[name="${name}"]`).forEach((item) => item.remove());
  const el = document.createElement('meta');
  el.name = name;
  el.setAttribute('data-seo-manual', '1');
  el.content = content || '';
  const titleEl = document.head.querySelector('title');
  document.head.insertBefore(el, titleEl ? titleEl.nextSibling : document.head.firstChild);
  return el;
};
const fnGetSeoData = async () => {
  let id, res: any = {};
  // 判断情况
  if(route?.query?.pageFlag == 'brand') { // 品牌
    return;
  }else if (routeQueryFlag.value == 'index') { // 首页活动商品
    return;
  }else if(route?.query?.solutionFlag) {
    let res = await fnGetSolutionNavList() as any;
    seoObj.value = {
      ...res?.data,
      pageTittle: '',
      metaName: res?.data?.solutionName || '',
      metaDescription: res?.data?.description || '',
      keyWords: res?.data?.solutionName || '',
      faq: res?.data?.faq || ''
    };
  }else if (routeQuerySearchVal.value == 'picSearch' && route?.query?.picSearchVal == 'picSearch') {
    // 以图搜图
    return;
  } else {
    id = routeQuerySearchVal.value ? "" : (navSubsetIds.value || routeQueryId.value || "");
    id = id?.split(",")[0] || '';
    if(!id) return;
    res = await getNavParentId(id);
    //
    seoObj.value = {
      ...res?.data,
      pageTittle: res?.data?.pageTitle || '',
      metaName: res?.data?.metaName || res?.data?.typeName || '',
      metaDescription: res?.data?.description || '',
      keyWords: res?.data?.metaKeywords || res?.data?.typeName || '',
      faq: res?.data?.faq || ''
    };
  }
  // 接口返回前组件可能已卸载，卸载后不再操作 head，避免标签泄漏/覆盖其他页面
  if(!seoAliveFlag) return;
  if(seoObj.value?.pageTittle) document.title = seoObj.value?.pageTittle + ' | Medwish.com';
  else document.title = (route?.meta?.title as string) || 'Medwish.com';
  // keywords/description 手动插入到 <title> 后面，保证在 head 中位置靠前
  keywordsMeta?.remove();
  descriptionMeta?.remove();
  descriptionMeta = fnUpsertMeta('description', seoObj.value?.metaDescription);
  keywordsMeta = fnUpsertMeta('keywords', seoObj.value?.keyWords);
  // FAQ
  if(seoObj.value?.faq) {
    let arrList = JSON.parse(seoObj.value?.faq);
    arrList = arrList.map(item => {
      return {
        name: item?.attrKey || '',
        text: item?.attrValue || ''
      }
    });
    faqList.value = arrList;
  }
  let faqSchemaList = faqList.value?.map(item => {
    return {
      "@type": "Question",
      "name": item?.name || '',
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item?.text || ''
      }
    }
  });
  // Schema
  const dynamicSchema: Record<string, any> = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "name": seoObj.value?.keyWords || '',
        "url": window.location.href,
        "description": seoObj.value?.metaDescription || '',
      },
      // FAQ
      {
        "@type": "FAQPage",
        "mainEntity": faqSchemaList || [],
      },
      // 企业组织
      {
        "@type": "Organization",
        "name": "MedWish",
        "url": "https://www.medwish.com",
        "logo": "https://www.medwish.com/favicon.ico",
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+86-13073336659",
          "email": "info@medwish.com",
          "availableLanguage": ["English", "Chinese", "Spanish"],
          "contactType": "customer service"
        },
        "certification": ["CE","ISO 13485","FDA"],
        "description": 'MedWish is a leading global B2B supplier of medical devices, providing hospitals worldwide with one-stop solutions that include hospital furniture and medical equipment supply, logistics, payment, financing, hospital construction, and after-sales services. The company holds CE, ISO, and FDA certifications.',
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Aoyang International Building",
          "addressLocality": "Zhangjiagang",
          "addressRegion": "Jiangsu",
          "postalCode": "215600",
          "addressCountry": "CN"
        },
        "sameAs": [
          "https://www.facebook.com/medicalequipmentmarketplace",
          "https://www.youtube.com/@medwishchina"
        ],
        "industry": "Medical Device Supply",
        "foundingLocation": "Suzhou, China"
      }
    ],
  };
  // 手动触发插入Schema，放在 description meta 后面
  schemaScript?.remove();
  document.head.querySelectorAll('script[type="application/ld+json"][data-seo-manual]').forEach((item) => item.remove());
  schemaScript = document.createElement('script');
  schemaScript.type = 'application/ld+json';
  schemaScript.setAttribute('data-seo-manual', '1');
  schemaScript.textContent = JSON.stringify(dynamicSchema);
  document.head.insertBefore(schemaScript, descriptionMeta ? descriptionMeta.nextSibling : null);
}
//
// onMounted(async () => {
//   await fnGetSeoData();
//   //
//   fnInit();
//   if(route?.query?.pageFlag == 'brand') {
//     fnGetBrandObj();
//     fnGetBrandTagList();
//   }
// });
onUnmounted(() => {
  seoAliveFlag = false;
  keywordsMeta?.remove();
  descriptionMeta?.remove();
  schemaScript?.remove();
  keywordsMeta = null;
  descriptionMeta = null;
  schemaScript = null;
});
watch(route, (val: any) => {
  if(val?.name?.split('-')[0] == 'product') {
    fnInit();
  }
}, { deep: true });
watch(() => sortObj.value, (val) => {
  appStore?.changeProductSortObj(val);
  fnInit();
}), { deep: true };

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
      message: proxy?.$commonTitObj?.common?.successOperationText || ''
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
    title: proxy?.$commonTitObj?.quotationText,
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
// id - 刷新
watch(() => routeQueryId.value, async (val) => {
  await fnGetSeoData();
  //
  fnInit();
  if(route?.query?.pageFlag == 'brand') {
    fnGetBrandObj();
    fnGetBrandTagList();
  }
}, { deep: true, immediate: true });
</script>

<style lang="scss" scoped>
.banner-img {
  width: 100%;
  height: auto;
  img {
    width: 100%;
    height: auto;
  }
}
.product-pc-view {
  margin-bottom: 20px;
  .product-cont {
    width: 1200px;
    max-width: 96%;
    margin: 0 auto;
    box-sizing: border-box;
    padding: 20px 0 30px 0;
  }
}
.product-cont {
  text-align: left;
  .title-box {
    font-weight: bold;
    font-size: 24px;
    color: #000000;
    line-height: 28px;
    margin-bottom: 12px;
  }
  .info-box {
    font-size: 14px;
    color: #666666;
    line-height: 16px;
  }
}
.com-list-all-box {
  width: 100%;
  height: auto;
  &.solution-box {
    float: right;
    width: calc(100% - 285px);
    min-width: calc(100% - ((100% - 60px) / 4));
    .tit-top-box {
      box-sizing: border-box;
      padding-left: 20px;
    }
    .title-box,
    .info-box,
    .sort-box {
      box-sizing: border-box;
      padding-left: 20px;
    }
    .product-item {
      width: 285px;
      max-width: calc((100% - 60px) / 3);
      margin-right: 0 !important;
      margin-left: 20px !important;
    }
  }
}
.com-left-affix {
  float: left;
  width: 285px !important;
  max-width: calc((100% - 60px) / 4) !important;
}
:deep.com-left-nav {
  width: 100%;
  background: #F6F6F6;
  box-sizing: border-box;
  padding: 12px 16px;
  border-radius: 8px;
  .left-nav-item {
    cursor: pointer;
    padding: 8px 0;
    font-weight: 500;
    font-size: 14px;
    color: #666666;
    line-height: 24px;
    text-align: left;
    display: flex;
    justify-content: space-between;
    align-items: center;
    .el-icon {
      font-size: 14px;
      color: #666666;
    }
    &:hover {
      font-size: 16px;
    }
    &.active {
      font-weight: bold;
      color: var(--theme-green);
      .el-icon {
        color: var(--theme-green);
      }
    }
  }
}
// list
.product-item {
  width: 285px;
  max-width: calc((100% - 60px) / 4);
  margin: 36px 20px 0 0;
  .img {
    height: 310px;
  }
  &:nth-child(4n) {
    margin-right: 0;
  }
}
@media (max-width: 1200px) {
  .product-item .img {
    height: 4.9rem;
  }
}
// FAQ（优化点）
:deep.faq-collapse-box {
  margin-top: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
  .el-collapse {
    border: 0 !important;
  }
  .el-collapse-item__header {
    box-sizing: border-box;
    padding-left: 15px;
    padding-right: 10px;
  }
  .el-collapse-item__arrow.is-active {
    color: var(--theme-green) !important;
  }
  .el-collapse-item__content {
    background-color: #f8fbf8;
    box-sizing: border-box;
    padding: 10px 20px 15px;
  }
}
.faq-item {
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  margin-bottom: 10px;
  background: #fff;
  .faq-q {
    padding: 13px 16px;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .faq-a {
    padding: 0 14px 14px;
    color: #4b5563;
    font-size: 13px;
    display: none;
  }
  &.open {
    border-color: #008016;
    .faq-a {
      display: block;
    }
  }
}
</style>
