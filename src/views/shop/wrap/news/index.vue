<template>
  <div class="news-h5">
    <div class="com-van-dropdown">
      <van-dropdown-menu active-color="#008016">
        <van-dropdown-item ref="classificationRef" :title="newsTit || 'classification'">
          <template v-for="item in categorynewsList" :key="item?.id">
            <template v-if="item?.children && item?.children?.length > 0">
              <van-cell :title="item.label" :title-class="{ 'theme-color': routeQueryId == item?.id, 'two-box': item?.parentId != 0 }">
                <template #right-icon>
                  <van-icon v-show="routeQueryId == item?.id" class="theme-color" name="success" />
                </template>
              </van-cell>
              <template v-for="itemTwo in item?.children" :key="itemTwo?.id">
                <van-cell
                  :title="itemTwo.label"
                  :title-class="{ 'theme-color': routeQueryId == itemTwo?.id, 'two-box': itemTwo?.parentId != 0 }"
                  @click="fnNewsListClick(itemTwo); classificationRef?.toggle();"
                >
                  <template #right-icon>
                    <van-icon v-show="routeQueryId == itemTwo?.id" class="theme-color" name="success" />
                  </template>
                </van-cell>
              </template>
            </template>
            <template v-else>
              <van-cell
                :title="item.label"
                :title-class="{ 'theme-color': routeQueryId == item?.id, 'two-box': item?.parentId != 0 }"
                @click="fnNewsListClick(item); classificationRef?.toggle();"
              >
                <template #right-icon>
                  <van-icon v-show="routeQueryId == item?.id" class="theme-color" name="success" />
                </template>
              </van-cell>
            </template>
          </template>
        </van-dropdown-item>
      </van-dropdown-menu>
    </div>
    <div class="news-list-cont">
      <NewsList :articleType="routeQueryId"></NewsList>
    </div>
  </div>
</template>

<script setup lang="ts">
import { removeEmptyValues } from '@/utils/index';
import { getCategorynewsList } from '@/api/shop/common';
import { useMeta } from 'vue-meta';
import NewsList from './list.vue';
import useUserStore from '@/store/modules/user';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
const userStore = useUserStore();
import { useNewsListClick } from "@/composables/useNewPageturns";
const { fnNewsListClick } = useNewsListClick();
const route = useRoute();
const router = useRouter();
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
const navLeftObj = ref({
  'buying-guide': 1,
  'hospital-projects': 2,
  'blog-news': 4,
  'blog-news-article': 41,
  'blog-news-video': 42,
  'medwish-curated-selection': 5
} as any);
const routeQueryId = computed(() => {
  let routeStrArr = route?.path?.split('/') as any;
  routeStrArr = removeEmptyValues(routeStrArr);
  let routeStr = routeStrArr.pop();
  if(routeStr && routeStr.indexOf('page') !== -1) {
    routeStr = routeStrArr.pop();
  }
  let id = navLeftObj.value[routeStr] || '';
  id = route?.query?.id || id + '' || '';
  //
  let navItemObj = categorynewsList.value?.find(item => item?.id == id) || {};
  let imgSrc = route?.query?.imgSrc || navItemObj?.remark || '';
  appStore.changeNavImgObj({
    imgSrc: imgSrc
  });
  return id;
});
// 跳转
const fnGoUrl = (url) => {
  if (url) window.open(url, '_blank')
}
//
// 小导航 - 分类
const classificationRef = ref(null as any);
const newsTit = computed(() => {
  const id = routeQueryId.value;
  for (const item of categorynewsList.value || []) {
    if (item?.id == id) return item?.label || '';
    const child = item?.children?.find(child => child?.id == id);
    if (child) return child?.label || '';
  }
  return '';
});
// FAQ
const faqList = ref([] as any);
// seo
const { meta } = useMeta({
  title: 'Full Categories Of Hospital Solution | Medwish.com',
  meta: [
    { name: 'keywords', content: '' },
    { name: 'description', content: '' }
  ],
});
const seoObj = ref({} as any);
let schemaScript: HTMLScriptElement | null = null;
const fnGetSeoData = async () => {
  await getCategorynewsList().then(res => {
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
    if(seoObj.value?.pageTittle) meta.title = seoObj.value?.pageTittle;
    meta.meta = [
      { name: 'keywords', content: seoObj.value?.keyWords },
      { name: 'description', content: seoObj.value?.metaDescription }
    ];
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

    // 手动触发插入Schema
    schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.textContent = JSON.stringify(dynamicSchema);
    document.head.appendChild(schemaScript);
  })
}
//
onMounted(async () => {
  await fnGetSeoData();
});
onUnmounted(() => {
  if (schemaScript) schemaScript.remove();
});
</script>

<style lang="scss" scoped>
:deep.com-van-dropdown {
  .van-dropdown-menu__bar {
    box-sizing: border-box;
    padding: 0 15px;
  }
  .van-dropdown-menu__item {
    justify-content: flex-end;
  }
  .van-dropdown-menu__title {
    padding: 0 20px;
    &:after {
      right: 6px;
    }
  }
  .theme-color {
    color: var(--theme-green) !important;
  }
  .two-box {
    box-sizing: border-box;
    padding-left: 15px;
  }
}
.news-list-cont {
  padding-top: 21px;
}
</style>
