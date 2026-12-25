<template>
  <div class="solution-pc">
    <div class="solution-cont">
      <div class="solution-box" v-for="item in solutionList" :key="item?.solutionId">
        <div
          class="solution-item"
          @click="router.push({ path: '/product', query: { pageFlag: 'solution', id: item?.solutionId, titleName: item?.solutionName, solutionFlag: 1 } })"
        >
          <div class="img-box">
            <div class="transition-3 img-box-bg">
              <imageCom :src="item?.imgUrl" :resizeFlag="[ 300 ]" :srcList="[]" fit="cover" :lazy="true" />
            </div>
            <div class="img-box-text">
              <h3 class="text-uniline-two">{{ item?.solutionName }}</h3>
              <p
                class="text-uniline"
                v-show="parseFloat(indexTwo + '') < 3"
                v-for="(itemTwo, indexTwo) in item?.categoryVoList || []"
                :key="itemTwo?.categoryId"
              >
                {{ itemTwo?.categoryName }}
              </p>
            </div>
          </div>
          <div class="bot-box">
            <div class="bot-item" v-show="parseFloat(indexTwo + '') < 3" v-for="(itemTwo, indexTwo) in item?.productVoList || []" :key="itemTwo?.id">
              <div class="bot-img">
                <imageCom :src="itemTwo?.mainImgUrl" :resizeFlag="[ 80 ]" :srcList="[]" fit="cover" :lazy="true" />
              </div>
              <div class="text-uniline-two bot-text">{{ itemTwo?.productName }} {{ itemTwo?.productModel }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast } from "vant";
import { getSolutionListIndex } from '@/api/shop/common';
const router = useRouter();
// solution
const solutionList = ref([] as any);
const fnGetSolutionList = () => {
  // Toast.loading({
  //   className: 'hierarchy',
  //   duration: 0,
  //   forbidClick: true,
  //   message: "loading...",
  // });
  getSolutionListIndex({}).then(res => {
    // Toast.clear();
    solutionList.value = res?.data || [];
  }).catch(() => {
    // Toast.clear();
  });
}
// FAQ
const faqList = ref([
  {
    "name": "Can I source hospital furniture and medical equipment for an entire hospital project from one supplier?",
    "text": "Yes. Medwish supports coordinated procurement for hospital projects, covering multiple departments and medical equipment categories. Depending on your project scope, procurement may include hospital beds, bedside furniture, operating tables, surgical lights, patient monitors, emergency equipment, and diagnostic systems. Submit your hospital layout, equipment list, or department requirements to discuss a coordinated sourcing plan.",
  },
  {
    "name": "How can I find reliable medical equipment manufacturers in China for a hospital project?",
    "text": "When evaluating Chinese medical equipment manufacturers, consider product specifications, applicable certifications, manufacturing qualifications, export experience, warranty conditions, spare parts availability, and technical support. It is also important to assess whether the equipment meets the destination country's regulatory requirements. Medwish connects international buyers with selected Chinese medical equipment manufacturers and brands, helping coordinate product selection and procurement.",
  },
  {
    "name": "What is included in a turnkey hospital solution project?",
    "text": "A turnkey hospital solution project may include hospital equipment planning, product selection, furniture and medical equipment procurement, supplier coordination, international logistics, installation, commissioning, and technical support. The actual scope depends on the hospital's size, departments, construction status, and project budget. Medwish can help buyers coordinate equipment sourcing across different hospital departments and discuss the requirements of their projects.",
  },
  {
    "name": "How much does it cost to equip a new hospital?",
    "text": "The total cost depends on the number of beds, hospital departments, equipment specifications, automation level, brand selection, and installation requirements. A small general hospital and a multi-specialty hospital will have significantly different procurement budgets. To receive a project-specific quotation, provide the hospital's location, planned bed capacity, department list, and available equipment schedule.",
  },
  {
    "name": "Can Medwish provide hospital equipment procurement, shipping, installation, and after-sales support?",
    "text": "Medwish's hospital project services cover coordinated procurement, international logistics, installation, and after-sales support. The specific services available depend on the destination country, equipment category, and project requirements. Buyers should confirm the installation scope, technical responsibilities, warranty terms, and local service arrangements before placing an order. Contact Medwish to discuss your project delivery requirements.",
  },
  {
    "name": "Can I request a customized hospital equipment package based on my project budget?",
    "text": "Yes. A customized equipment package can be developed around the hospital's departments, planned capacity, clinical requirements, and budget. Buyers can provide a preliminary equipment list or project brief, allowing the team to discuss suitable product configurations and procurement priorities. Request a project consultation to explore a package that matches your hospital's operational needs.",
  },
] as any);
// seo
const seoObj = ref({} as any);
let schemaScript: HTMLScriptElement | null = null;
let keywordsMeta: HTMLMetaElement | null = null;
let descriptionMeta: HTMLMetaElement | null = null;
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
  seoObj.value = {
    pageTittle: 'Hospital Solution | Hospital Furniture Supplier | China Medical Equipment Manufacturers & Turnkey Hospital Projects',
    metaName: 'Solution | Medwish.com',
    metaDescription: 'Looking for a hospital furniture supplier and reliable medical equipment manufacturers in China? Medwish helps international hospitals, healthcare investors, and project contractors source hospital furniture and medical equipment through coordinated turnkey hospital solution projects. From equipment selection and procurement to logistics, installation, and after-sales support, discuss your hospital project requirements with our team.',
    keyWords: 'hospital furniture supplier, medical equipment manufacturers china, turnkey hospital solution project',
  };
  //
  if(seoObj.value?.pageTittle) document.title = seoObj.value?.pageTittle;
  // keywords/description 手动插入到 <title> 后面，保证在 head 中位置靠前
  keywordsMeta?.remove();
  descriptionMeta?.remove();
  descriptionMeta = fnUpsertMeta('description', seoObj.value?.metaDescription);
  keywordsMeta = fnUpsertMeta('keywords', seoObj.value?.keyWords);
  // FAQ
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
        "url": window.location.href,
        "name": seoObj.value?.metaName || '',
        "keywords": seoObj.value?.keyWords || '',
        "description": seoObj.value?.metaDescription || '',
        "isPartOf": {
          "@type": "WebSite",
          "name": "Medwish.com",
          "url": "https://www.medwish.com"
        },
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
  //
  fnGetSolutionList();
});
// 离开页面时移除手动插入的 seo 标签，避免残留到其他页面
onUnmounted(() => {
  keywordsMeta?.remove();
  descriptionMeta?.remove();
  schemaScript?.remove();
  keywordsMeta = null;
  descriptionMeta = null;
  schemaScript = null;
});
</script>

<style lang="scss" scoped>
.solution-pc {
  padding: 30px 0 50px;
  .solution-cont {
    width: 1200px;
    max-width: 96%;
    margin: 0 auto;
    box-sizing: border-box;
    padding: 20px 0 30px 0;
    overflow: hidden;
  }
}
.solution-box {
  float: left;
  width: 25%;
  padding: 0 8px 30px;
}
//
:deep.solution-item {
  cursor: pointer;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  overflow: hidden;
  .img-box {
    height: 200px;
    overflow: hidden;
    background-color: #ccc;
    position: relative;
    .img-box-bg {
      position: absolute;
      z-index: 1;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background-image: url('@/assets/images/productImg.jpg');
      background-position: center;
      background-repeat: no-repeat;
      background-size: cover;
      &::after {
        content: "";
        display: block;
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient( 270deg, rgba(0,128,22,0.03) 0%, rgba(0,128,22,0.77) 100%);
      }
    }
    .img-box-text {
      position: relative;
      z-index: 3;
      box-sizing: border-box;
      padding: 35px 28px 0;
      font-weight: 500;
      font-size: 12px;
      color: #FFFFFF;
      line-height: 1.7;
      text-align: left;
      h3 {
        font-weight: bold;
        font-size: 20px;
        color: #FFFFFF;
        line-height: 1.1;
        text-align: left;
        margin-bottom: 20px;
      }
    }
  }
  .bot-box {
    height: 152px;
    background: #fff;
    box-sizing: border-box;
    padding: 18px 0 0;
    text-align: center;
    font-size: 0;
    .bot-item {
      display: inline-block;
      vertical-align: top;
      width: 100px;
      max-width: calc((100% - 12px) / 3);
      margin: 0 2px;
      .bot-img {
        width: 72px;
        margin: 0 auto;
        height: 72px;
        background: #fff;
        border-radius: 50%;
        overflow: hidden;
        box-sizing: border-box;
        display: flex;
        justify-content: center;
        align-items: center;
        margin-bottom: 12px;
        border: 1px solid #ccc;
        img {
          width: 100%;
          height: 100%;
        }
      }
      .bot-text {
        font-size: 12px;
        color: #008016;
        line-height: 14px;
        text-align: center;
        word-break: break-word;
      }
    }
  }
  &:hover {
    .img-box .img-box-bg {
      img {
        transform: scale(1.1);
        -webkit-transform: scale(1.1);
        -moz-transform: scale(1.1);
        -ms-transform: scale(1.1);
        -o-transform: scale(1.1);
      }
    }
  }
}
@media (max-width: 1200px) {
  :deep.solution-item {
    .bot-box {
      .bot-item {
        max-width: calc((100% - 8px) / 2);
        &:nth-child(3) {
          display: none;
        }
      }
    }
  }
}
</style>
