<template>
  <div class="product-view">
    <template v-if="route?.query?.pageFlag != 'brand'">
      <div class="product-top" v-if="appStore.navTreeList && appStore.navTreeList.length > 0">
        <SwiperList :bannerList="appStore.navTreeList"></SwiperList>
      </div>
    </template>
    <div class="com-left-nav">
      <el-scrollbar>
        <div class="scrollbar-flex-content">
          <div
            class="transition-3 left-nav-item scrollbar-demo-item"
            :class="{ 'active': item?.id == navBrandId }"
            v-for="item in brandTagList"
            :key="item?.id"
            @click="fnNavBrandClick(item)"
          >
            {{ item?.signName }}
          </div>
        </div>
      </el-scrollbar>
    </div>
    <div class="product-list">
      <template v-if="route?.query?.pageFlag == 'brand'">
        <div style="overflow: hidden;margin-bottom: 5px;">
          <div style="width: 100px;height: auto;margin-right: 12px;float: left;" v-if="brandObj?.logoUrl">
            <imageCom :src="brandObj?.logoUrl" :resizeFlag="[ 100 ]" errorFlag="0" :srcList="[]" fit="contain" :lazy="true" />
          </div>
          <div class="title-box">
            {{ route?.query?.brandname || brandObj?.name || '' }}
          </div>
          <div class="info-box" v-html="brandObj?.description"></div>
        </div>
      </template>
      <template v-else>
        <div class="product-list-title">
          {{ routeQueryTitleName || (routeQuerySearchVal == 'picSearch' && route?.query?.picSearchVal == 'picSearch' ? '' : routeQuerySearchVal) || '' }}
        </div>
        <!-- 以图搜图 -->
        <div v-if="routeQuerySearchVal == 'picSearch' && route?.query?.picSearchVal == 'picSearch'" style="margin-bottom: 10px;">
          <imagePreviewBase
            v-if="appStore?.filePicSearchObj?.url || appStore?.filePicSearchObj?.fileBlob"
            :width="80"
            :height="80"
            :src="appStore?.filePicSearchObj?.url || appStore?.filePicSearchObj?.fileBlob"
            :preview-src-list="[appStore?.filePicSearchObj?.url || appStore?.filePicSearchObj?.fileBlob]"
            fit="contain"
          />
        </div>
      </template>
      <div class="clearfix product-list-cont">
        <!-- FAQ -->
        <div class="faq-collapse-box" style="margin-top: 5px;">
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
        <!-- 排序 -->
        <template v-if="!(routeQuerySearchVal == 'picSearch' && route?.query?.picSearchVal == 'picSearch')">
          <div class="sort-box">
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
        <ProductList :token="userStore.token" :sortObj="sortObj" :listObj="listObj" :navBrandId="navBrandId"></ProductList>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { listcooperativebrandDetail, listbrandTag, getNavParentId, getSolutionDetail } from '@/api/shop/common';
import { removeEmptyValues } from '@/utils/index';
import SwiperList from "./swiperList.vue";
import ProductList from "./list.vue";
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
import useUserStore from '@/store/modules/user';
const userStore = useUserStore();
import { useCategoryClick } from '@/composables/useProductPageturns';
const { fnArrDispose } = useCategoryClick();
const route = useRoute();
const props = defineProps({
  listObj: {
    type: Object,
    default: () => {}
  },
})

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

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
const sortObj = ref((appStore.productSortObj || {}) as any);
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
watch(() => sortObj.value, (val) => {
  appStore?.changeProductSortObj(val);
}), { deep: true };

// 品牌
const brandObj = ref({} as any);
const fnGetBrandObj = () => {
  if(!route?.query?.brandId) return;
  listcooperativebrandDetail(route?.query?.brandId).then(res => {
    brandObj.value = res?.data || {};
  })
}
onMounted(() => {
  if(route?.query?.pageFlag == 'brand') {
    fnGetBrandObj();
  }
});
// 品牌分类
const brandTagList = ref([] as any);
const navBrandId = ref(null as any);
const fnGetBrandTagList = () => {
  if(!route?.query?.brandId) return;
  listbrandTag({ brandId: route?.query?.brandId }).then(res => {
    brandTagList.value = res?.data || [];
  })
}
fnGetBrandTagList();
const fnNavBrandClick = (item: any) => {
  navBrandId.value = item?.id;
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
    let res = await getSolutionDetail(routeQueryId.value) as any;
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
    id = routeQuerySearchVal.value ? "" : (routeQueryId.value || "");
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
onMounted(async () => {
  await fnGetSeoData();
});
onUnmounted(() => {
  seoAliveFlag = false;
  keywordsMeta?.remove();
  descriptionMeta?.remove();
  schemaScript?.remove();
  keywordsMeta = null;
  descriptionMeta = null;
  schemaScript = null;
});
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
.product-view {
  background-color: #F4F8FB;
  overflow: hidden;
}
.product-top {
  background-color: #fff;
  box-sizing: border-box;
  padding: 0.14rem;
  width: 100%;
  height: auto;
  // overflow-y: hidden;
  // overflow-x: auto;
  overflow: visible;
  text-align: left;
  .product-top-cont {
    // display: flex;
    width: auto;
  }
}
.product-top-item {
  display: inline-block;
  width: 1.6rem;
  height: auto;
  border-radius: 5px;
  margin-right: 0.1rem;
  box-sizing: border-box;
  padding: 0.2rem 0 0.1rem;
  &.active {
    box-shadow: 0 0 0.15rem 0 rgba(0, 0, 0, 0.1);
  }
  .img {
    margin: 0 auto;
    width: 1.2rem;
    height: 1.2rem;
    background: rgba(217, 217, 217, 0.5);
    border-radius: 50%;
    margin-bottom: 0.14rem;
    overflow: hidden;
    img {
      height: 100%;
    }
  }
  .text-box {
    height: 0.54rem;
    font-size: 0.24rem;
    color: #000000;
    line-height: 0.27rem;
    text-align: center;
  }
}
.product-list {
  padding: 0.35rem 0.14rem 0.1rem;
  .product-list-title {
    box-sizing: border-box;
    padding-left: 0.21rem;
    font-weight: bold;
    font-size: 0.32rem;
    line-height: 1.36;
    color: #000000;
  }
}
.sort-box {
  padding-left: 0.21rem;
  margin-bottom: 0.15rem;
}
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
:deep.com-left-nav {
  width: 100%;
  // height: 41px;
  overflow-x: auto;
  background: #F6F6F6;
  box-sizing: border-box;
  padding: 0;
  border-radius: 8px;
  .left-nav-item {
    vertical-align: top;
    cursor: pointer;
    padding: 8px 16px;
    font-weight: 500;
    font-size: 14px;
    color: #666666;
    line-height: 24px;
    text-align: left;
    flex-shrink: 0;
    display: inline-flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #ebebeb;
    &:last-child {
      border: 0;
    }
    .el-icon {
      font-size: 14px;
      color: #666666;
    }
    &:hover {
      // font-size: 16px;
      background-color: #fff;
      color: var(--theme-green);
      box-shadow: 0 0 5px rgba(0, 0, 0, .06);
      .el-icon {
        color: var(--theme-green);
      }
    }
    &.active {
      font-weight: bold;
      background-color: #fff;
      color: var(--theme-green);
      .el-icon {
        color: var(--theme-green);
      }
    }
  }
}
.scrollbar-flex-content {
  display: flex;
  width: fit-content;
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
