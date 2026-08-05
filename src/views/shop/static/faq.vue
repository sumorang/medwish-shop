<template>
  <!-- 常见问题 -->
  <div class="faq-content">
    <!-- accordion -->
    <el-collapse :model-value="[ '-1', ...allOpenNames || []]">
      <el-collapse-item title="Do you have catalog?" name="-1">
        <div>
          You can click this
          <template v-if="samplebookHref">
            <el-link
              :href="samplebookHref"
              target="_blank"
              type="primary"
              :underline="false"
              style="margin-left: 5px;margin-top: -2px;color: var(--theme-green);"
            >
              catalog
            </el-link>
          </template>
          <template v-else>catalog</template>
        </div>
      </el-collapse-item>
      <el-collapse-item :title="item?.name || ''" :name="index" v-for="(item, index) in faqList" :key="index">
        <div>{{ item?.text || '' }}</div>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script lang="ts" setup>
import { useMeta } from 'vue-meta';
const route = useRoute();
const router = useRouter();
//
const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
const { cmef_sample_book } = toRefs<any>(proxy?.useDict("cmef_sample_book"));
//
const allOpenNames = computed(() => (faqList.value || [])?.map((item: any, index: any) => index));
const samplebookHref = computed(() => {
  if(cmef_sample_book.value && cmef_sample_book.value?.length > 0 && cmef_sample_book.value[0]?.label) {
    return cmef_sample_book.value[0]?.label || '';
  }
  return '';
});
// FAQ
const faqList = ref([
  // {
  //   "name": "Do you have certificate?",
  //   "text": "Operation feedback: enable the users to clearly perceive their operations by style updates and interactive effects;",
  // },
  {
    "name": "What international quality certifications do the medical devices on this platform hold?",
    "text": "The medical equipment we provide meets international medical standards, including CE and ISO certifications. Depending on the specific product, FDA clearance, Mexico's COFEPRIS, and Colombia's INVIMA certifications are also available. Please refer to the 'Specifications' tab to view the exact certification details for this specific model."
  },
  {
    "name": "What is the warranty period and after-sales support policy for this equipment?",
    "text": "Yes, we provide a standard 12-18 month warranty for all main medical devices starting from the date of delivery. During this period, we offer free replacement parts for non-human damage. Lifetime online technical support and video troubleshooting guides are also provided."
  },
  {
    "name": "Do you offer global shipping and assist with customs clearance for medical equipment?",
    "text": "We support global shipping via sea freight, air freight, and international express (e.g., DHL, FedEx). Delivery times typically range from 7 to 30 days depending on the destination and shipping method. We provide all necessary commercial invoices, packing lists, and origin certificates to assist your local customs clearance process."
  },
  {
    "name": "Is there a discount for bulk hospital procurement or B2B wholesale orders?",
    "text": "Yes, we offer tiered pricing discounts for bulk hospital procurement and long-term distributor partnerships. For orders exceeding our standard MOQ (Minimum Order Quantity), please contact our sales team directly for a customized quotation and project support."
  },
  {
    "name": "How do you handle the installation, training, and after-sales service for your medical equipment?",
    "text": "For standard equipment, we provide detailed English user manuals and step-by-step installation videos. For complex systems (e.g., imaging or surgical equipment), we offer free live remote training sessions hosted by our technical engineers. If needed, you can schedule paid on-site services with our local engineers, as we have contracted after-sales professionals in over 150 countries. For specific large-scale hospital and smart operating room projects, we can also arrange for our Chinese engineers to provide on-site installation and training."
  }
] as any);
// seo
const { meta } = useMeta({
  title: 'FAQ | Medwish.com',
  meta: [
    { name: 'keywords', content: '' },
    { name: 'description', content: '' }
  ],
});
const seoObj = ref({} as any);
let schemaScript: HTMLScriptElement | null = null;
const fnGetSeoData = async () => {
  seoObj.value = {
    pageTittle: '',
    metaName: 'FAQ',
    metaDescription: 'FAQ',
    keyWords: 'FAQ',
  };
  //
  if(seoObj.value?.pageTittle) meta.title = seoObj.value?.pageTittle + ' | Medwish.com';
  meta.meta = [
    { name: 'keywords', content: seoObj.value?.keyWords },
    { name: 'description', content: seoObj.value?.metaDescription }
  ];
  // Schema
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
  const dynamicSchema: Record<string, any> = {
    "@context": "https://schema.org",
    "@graph": [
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
:deep.faq-content {
  border-radius: 8px;
  overflow: hidden;
  background-color: #fff;
  box-sizing: border-box;
  padding: 0 20px;
  .el-collapse {
    border: 0;
  }
  .el-collapse-item__header {
    font-size: 15px !important;
    font-weight: 600 !important;
    line-height: 1.3 !important;
    height:  auto !important;
    padding-top: 15px !important;
    padding-bottom: 15px !important;
  }
}
</style>
