<template>
  <div class="news-pc">
    <div class="clearfix com-leftnav-cont">
      <div class="leftnav-box" style="position: relative;">
        <!-- left -->
        <el-affix target=".content-box" :offset="appStore?.winW > 1000 ? 130 : 165" class="com-left-affix">
          <div class="com-left-nav">
            <template v-for="item in categorynewsList" :key="item?.id">
              <template v-if="item?.children && item?.children?.length > 0">
                <div class="transition-3 left-nav-item" :class="{ 'active': item?.id == routeQueryId, 'two-box': item?.parentId != 0 }">
                  {{ item?.label }}<el-icon><ArrowRight /></el-icon>
                </div>
                <template v-for="itemTwo in item?.children" :key="itemTwo?.id">
                  <div
                    class="transition-3 left-nav-item"
                    :class="{ 'active': itemTwo?.id == routeQueryId, 'two-box': itemTwo?.parentId != 0 }"
                    @click="fnNewsListClick(itemTwo)"
                  >
                    {{ itemTwo?.label }}<el-icon><ArrowRight /></el-icon>
                  </div>
                </template>
              </template>
              <template v-else>
                <div
                  class="transition-3 left-nav-item"
                  :class="{ 'active': item?.id == routeQueryId, 'two-box': item?.parentId != 0 }"
                  @click="fnNewsListClick(item)"
                >
                  {{ item?.label }}<el-icon><ArrowRight /></el-icon>
                </div>
              </template>
            </template>
          </div>
        </el-affix>
      </div>
      <div class="clearfix right-content">
        <!-- title -->
        <div class="search-order-box" style="margin-bottom: 18px;">
          <el-input
            v-model="searchVal"
            type="text"
            ref="searchValRef"
            size="large"
            auto-complete="off"
            placeholder="Please enter title"
            @keyup.enter="onSearch"
          >
            <template #suffix>
              <el-icon @click="onSearch" size="18" color="#666666">
                <Search />
              </el-icon>
            </template>
          </el-input>
        </div>
        <!-- right -->
        <div class="clearfix" v-if="listArr && listArr.length > 0">
          <div class="news-list-item" v-for="item in listArr" :key="item?.articleId" @click="fnNewsDetailClick(item)">
            <div class="flex-center img">
              <imageCom :src="item?.mainImgUrl" :resizeFlag="[ 450 ]" :srcList="[]" fit="cover" :lazy="true" />
            </div>
            <div class="clearfix text-box">
              <div class="flex-center time-box" v-if="item?.publicationTime">
                <div class="text-uniline year-text">{{ moment(item?.publicationTime).format("YYYY") }}</div>
                <div class="text-uniline date-text">{{ moment(item?.publicationTime).format("MM-DD") }}</div>
              </div>
              <div class="text-uniline-two tit-text">{{ item?.title || '' }}</div>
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
      <div class="right-content" v-if="!(listArr && listArr.length > 0)">
        <div class="com-list-no">
          <div class="img">
            <img src="@/assets/images/orderImg.png" alt="" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import moment from "moment";
import { getNewsList, getCategorynewsList } from '@/api/shop/common';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
import { useNewsListClick } from "@/composables/useNewPageturns";
const { fnNewsListClick } = useNewsListClick();
import { useNewsDetailClick } from '@/composables/useNewDetailPageturns';
const { fnNewsDetailClick } = useNewsDetailClick();
const route = useRoute();
const router = useRouter();
const props = defineProps({
  listObj: {
    type: Object,
    default: () => {}
  },
})
//
const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

// 获取文章分类
const categorynewsList = ref([] as any);
const fnGetCategorynewsList = () => {
  getCategorynewsList().then(res => {
    categorynewsList.value = res?.data || []
  })
}
// fnGetCategorynewsList();
// 备用路由
const routeQueryId = computed(() => {
  let id = route?.query?.id || props?.listObj?.id || '';
  // 导航图更新
  let navItemObj = categorynewsList.value?.find(item => item?.id == id) || {};
  let imgSrc = route?.query?.imgSrc || navItemObj?.remark || '';
  appStore.changeNavImgObj({
    imgSrc: imgSrc
  });
  //
  return id;
});
// 跳转
const fnGoUrl = (url) => {
  if (url) window.open(url, '_blank')
}
// 搜索
const searchVal = ref('');
const onSearch = () => {
  fnRefresh();
}
//
watch(route, (val: any) => {
  if(val?.name?.split('-')[0] == 'news') {
    fnRefresh();
  }
}, { deep: true })
// list
const listArr = ref([] as any);
const total = ref(0);
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
});
const getList = async () => {
  // Toast.loading({
  //   className: 'hierarchy',
  //   duration: 0,
  //   forbidClick: true,
  //   message: "loading...",
  // });
  //
  await getNewsList({
    ...queryParams.value,
    articleType: routeQueryId.value || '',
    title: searchVal.value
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
};
getList();
const fnRefresh = () => {
  total.value = 0;
  queryParams.value.pageNum = 1;
  queryParams.value.pageSize = 8;
  getList();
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
  await getCategorynewsList().then(res => {
    // 接口返回前组件可能已卸载，卸载后不再操作 head，避免标签泄漏到其他页面
    if(!seoAliveFlag) return;
    categorynewsList.value = res?.data || [];
    //
    let navItemObj = categorynewsList.value?.find((item: any) => route?.path?.indexOf(item?.langCode));
    seoObj.value = {
      pageTittle: navItemObj?.pageTitle || 'news | Medwish.com',
      metaName: navItemObj?.metaName || 'news | Medwish.com',
      metaDescription: navItemObj?.metaDescription || 'news | Medwish.com',
      keyWords: navItemObj?.metaKeywords || 'news | Medwish.com',
      faq: navItemObj?.faq || ''
    };
    //
    if(seoObj.value?.pageTittle) document.title = seoObj.value?.pageTittle;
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
  })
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
.com-left-affix {
  width: 100% !important;
}
:deep.com-left-nav {
  width: 100%;
  box-sizing: border-box;
  background: #F6F6F6;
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
    &.two-box {
      box-sizing: border-box;
      padding-left: 15px;
    }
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
//
.news-list-item {
  cursor: pointer;
  float: left;
  width: calc(50% - 10px);
  padding-bottom: 15px;
  margin-right: 20px;
  &:nth-child(2n) {
    margin-right: 0;
  }
  .img {
    height: 170px;
    overflow: hidden;
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
  .text-box {
    height: 65px;
    box-sizing: border-box;
    padding: 10px 0;
    .time-box {
      float: left;
      margin-right: 12px;
      flex-direction: column;
      width: 73px;
      height: 100%;
      box-sizing: border-box;
      border: 1px solid #B2B2B2;
      text-align: center;
      .year-text {
        font-weight: 600;
        font-size: 16px;
        color: #666666;
        line-height: 1.2;
      }
      .date-text {
        font-size: 14px;
        color: #666666;
        line-height: 1.2;
      }
    }
    .tit-text {
      padding-top: 5px;
      font-size: 14px;
      color: #666666;
      line-height: 1.2;
      text-align: left;
      word-break: break-word;
    }
  }
}
</style>
