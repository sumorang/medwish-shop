<template>
  <div class="com-static-box">
    <NavBarView :title="$t('static.shippingPolicyStr')"></NavBarView>
    <div class="com-pages-about">
      <div>
        <p>
          1. Processing TimeProcessing time is to carry out QC inspection, packing, printing, labelling and so on after receiving your orders. The
          average processing time is within 3 days depending on the inventory.
        </p>
        <p>2. Shipment<br />We cooperates with major international shipping companies such as US Post, epacket, aess and EMS, etc.</p>
        <p>3. Shipment Cost<br />Orders over $50 will be delivered free of charge;<br />Otherwise,&nbsp; $5 will be charged for shipment cost.</p>
        <p>
          4. Order Tracking<br />Our system will send you an email with details of the order once you place. There will be a tracking link/number for
          your order.
        </p>
        <p>
          5. Lead Time<br />The international shipment will take 10-15 days. The lead time from placing an order will be 2-3 weeks, except holidays.
        </p>
        <p></p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import NavBarView from "@/views/common/wrap/navBar.vue";
import { useMeta } from 'vue-meta';
const route = useRoute();
const router = useRouter();
// seo
const { meta } = useMeta({
  title: 'Shipping Policy | Medwish.com',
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
    metaName: 'Shipping Policy',
    metaDescription: 'Read the official shipping policy of Medwish.com. Learn about our B2B medical equipment global logistics, shipping methods (sea, air, express), delivery times, and customized freight solutions.',
    keyWords: 'Shipping Policy',
  };
  //
  if(seoObj.value?.pageTittle) meta.title = seoObj.value?.pageTittle + ' | Medwish.com';
  meta.meta = [
    { name: 'keywords', content: seoObj.value?.keyWords },
    { name: 'description', content: seoObj.value?.metaDescription }
  ];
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
