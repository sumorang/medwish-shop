<template>
  <div class="com-news-detail">
    <h1 class="news-title">{{ newsDetail?.title || '' }}</h1>
    <div class="news-info" v-if="newsDetail?.publicationTime">{{ moment(newsDetail?.publicationTime).format("YYYY-MM-DD HH:mm:ss") }}</div>
    <div class="news-img" v-if="newsDetail?.mainImgUrl">
      <imageCom :src="newsDetail?.mainImgUrl" :resizeFlag="[]" :srcList="[]" fit="cover" :lazy="true" />
    </div>
    <template v-if="newsDetail?.content">
      <div v-if="newsDetail?.aiBody == '1'" v-html="newsDetail.content"></div>
      <div v-else class="com-editor-detail news-html-detail">
        <div class="ql-container ql-snow com-detail-box">
          <div class="ql-editor">
            <div v-html="newsDetail?.content"></div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import moment from "moment";
import { useMeta } from 'vue-meta';
import { removeEmptyValues } from '@/utils/index';
import blogObj from "@/api/blog.json";
import { getNewsDetail } from '@/api/shop/common';
const route = useRoute();
const blogData = JSON.parse(JSON.stringify(blogObj));
// 备用路由
const routeQueryId = computed(() => {
  let routeStr = route?.path?.split('/') as any;
  routeStr = removeEmptyValues(routeStr);
  routeStr = routeStr.pop();
  let id = blogData[routeStr] || '';
  return route?.query?.id || id + '' || '';
})
//
const newsDetail = ref({} as any);
// 获取详情信息
const fnGetNewsDetail = (id) => {
  if(!id) return;
  getNewsDetail(id).then(res => {
    newsDetail.value = res?.data || {};
  })
}
// fnGetNewsDetail(routeQueryId.value);
// FAQ
const faqList = ref([] as any);
// seo
const { meta } = useMeta({
  title: 'Medwish.com',
  meta: [
    { name: 'keywords', content: '' },
    { name: 'description', content: '' }
  ],
});
const seoObj = ref({} as any);
let schemaScript: HTMLScriptElement | null = null;
const fnGetSeoData = async (id) => {
  if(!id) return;
  await getNewsDetail(id).then(res => {
    newsDetail.value = res?.data || {};
    //
    seoObj.value = {
      ...res?.data,
      pageTittle: res?.data?.pageTitle || res?.data?.title || '',
      metaName: res?.data?.seoName || '',
      metaDescription: res?.data?.metaDescription || '',
      keyWords: res?.data?.metaKeywords || '',
      articleBody: res?.data?.articleBody || '',
      faq: res?.data?.faq || ''
    };
    //
    if(seoObj.value?.pageTittle) meta.title = seoObj.value?.pageTittle + ' | Medwish.com';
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
          "@type": "BlogPosting",
          "headline": seoObj.value?.pageTittle || '',
          "title": seoObj.value?.pageTittle || '',
          "description": seoObj.value?.metaDescription || '',
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": window.location.href,
          },
          "url": window.location.href,
          "author": {
            "@type": "Organization",
            "name": "Medwish"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Medwish",
          },
          "thumbnailUrl": seoObj.value?.mainImgUrl || '',
          "image": seoObj.value?.mainImgUrl || '',
          "datePublished": seoObj.value?.publicationTime ? (moment.utc(seoObj.value?.publicationTime)) : '',
          "keywords": seoObj.value?.keyWords || '',
          "articleBody": seoObj.value?.articleBody || '',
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
  await fnGetSeoData(routeQueryId.value);
});
onUnmounted(() => {
  if (schemaScript) schemaScript.remove();
});
</script>

<style lang="scss" scoped>
.com-news-detail {
  box-sizing: border-box;
  padding: 35px 0 50px 0;
}
// 公共
.com-news-detail {
  width: 1200px;
  max-width: 96%;
  margin: 0 auto;
  font-size: 16px;
  line-height: 1.5;
  color: #333;
  text-align: left;
  .news-title {
    font-weight: bold;
    font-size: 24px;
    line-height: 1.8;
    color: #333;
    text-align: left;
  }
  .news-info {
    font-size: 12px;
    line-height: 1.5;
    color: #a6a6a6;
    margin-top: 10px;
  }
  .news-img {
    width: 60%;
    margin: 0 auto;
    padding-top: 10px;
    img {
      max-width: 100%;
    }
  }
}
.news-html-detail {
  padding-top: 15px;
}
</style>
