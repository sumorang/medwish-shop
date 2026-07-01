<template>
  <div class="com-static-box">
    <NavBarView :title="$t('static.returnAndRefundPolicyStr')"></NavBarView>
    <div class="com-pages-about" style="text-align: left;">
      <div>
        <p class="text-center">By placing an order, You confirm that You have read, understood and accepted these following policy.</p>
        <h5 class="text-center">30-Day Exchange &amp; Return &amp; Refund Policy</h5>
        <p class="text-center">
          If there’s something wrong with your order (defective product, incorrect order, damaged order,or not in love etc.), please<br />contact us
          within 30 days from receiving your order and we’ll be happy to assist you reviewing the case and if it is approved<br />then you can return
          the producte to us with the order number on the packaging(The order number is very&nbsp;important on<br />the packaging,because we need to
          return your money accroding the correct order number).Of course we will be sending<br />a replacement if you accept this way(&nbsp;just
          please tell us what new models you need). Please do not return anything before we<br />review the case,our customer service team will review
          the request and will send further instructions.<br />Once our unified refund is processed, it will be returned to your account in the same
          way within 5 working days.<br />Medwish.com reserves the right to refuse any return request, if the return is caused by malicious
          competitive business practices.<br />Disclaimer:You will be responsible for paying for your own shipping costs for returning your
          item(Unless the eyewear quality has problems).
        </p>
        <p></p>
        <h5 class="text-center">Return&amp;Exchange Service Procedure:</h5>
        <p class="text-center">
          1.Please login to your Medwish.com account and locate the order you are not satisfied with.<br />2.Please contact Medwish.com support.Please
          select the service type, either an Exchange or Refund. Choose the specific frame and describe the<br />issues that have caused the need for
          a refund/exchange. Please upload your original prescription if you have a prescription issue.For<br />damaged/defective products, pictures
          are also necessary.<br />3.Once we received your request, your exclusive Customer Service representative will email you back to rectify the
          issue with 24 hours<br />(48 hours on weekends). Please check your spam folder if you don't hear back from us prior to chasing us up as it
          might have gone into this<br />folder. Please follow the instructions that are provided by our customer service representative.<br />&nbsp;<br />
        </p>
        <h5 class="text-center">Return&nbsp;Office Address</h5>
        <p class="text-center">SHARLOMAY&nbsp;LTD Agion&nbsp;Theodoron&nbsp;6&nbsp;Agios&nbsp;Athanasios,&nbsp;4102,&nbsp;Limassol,&nbsp;Cyprus</p>
        <p><br /></p>
        <h3 class="text-center">Medwish.com'S LIABILITY</h3>
        <h5 class="text-center">My products were damaged on arrival. What can I do?</h5>
        <p class="text-center">
          We will take full responsibility for Damaged goods problems and we can remake totally free or offer a full refund.<br />Please contact us
          immediately, and provide us with your order number, frame number, along with pictures of the damaged item.<br />&nbsp;<br /><strong
            >The products received are not what I ordered!</strong
          ><br />We will take full responsibility if we have not fulfilled your order according to your order details: prescription, frame (color, and
          style), and lens type<br />(thickness, color,&nbsp;and coatings).&nbsp;If the prescription is incorrect, please send us a photo of your
          original prescription, along with the order number,<br />and frame number. If you received the wrong frame, please send us a photo of it,
          along with your order number and frame number.<br />&nbsp;<br /><strong>I received products with missing parts or defects.</strong><br />If
          you received products with missing parts, please send us a photo, along with your order number and frame number.<br />If your products have
          defects, please send us photos of defects, along with your order number, and frame number.<br />If you are missing parts or the products
          have little defects that will not affect normal wear, and you'd like to accept<br />the products,we can send you a voucher or partial-refund
          as compensation.<br />&nbsp;<br /><strong>The products are broken after wearing less than 30 days.</strong><br />If your products are
          subsequently faulty due to the workmanship/quality of the materials within&nbsp;30 days of receiving them,<br />a new pair will be remade
          and resent to you at no additional cost to you. Or alternatively we can send you a discount code to<br />put towards the purchase of new
          products and include free shipping with Medwish.com.<br />&nbsp;
        </p>
        <h3 class="text-center">YOUR LIABILITY</h3>
        <p></p>
        <h5 class="text-center">The frame size is too big for me,&nbsp; so I can not see out of them.</h5>
        <p class="text-center">
          Working out the right frame size is a common issue when purchasing products online. Measure your products to confirm the frame size,<br />and
          contact us within 30 days of receiving these original products. Please just send them back to us or exchange new item for you.<br />Just
          please note that you will be responsible for paying for your own shipping costs for returning your item.<br />&nbsp;<br />&nbsp;<br />
        </p>
        <h5 class="text-center">The products are good, but I do not think they look good on me.</h5>
        <p class="text-center">
          If you do not like the style, the color, or the coatings, please contact us within 30 days of receiving the products. Please just&nbsp;send
          them<br />back to us or exchange new item for you.Just please note that you will be responsible for paying for your own shipping costs<br />for
          returning your item.<br />&nbsp;<br />
        </p>
        <h5 class="text-center">Oh, no! I entered the wrong prescription./I entered an expired prescription.</h5>
        <p class="text-center">
          You&nbsp;only need&nbsp;to order a new lenses&nbsp;single with the corrcet prescription from Medwish.com,then we will send the corrcet
          lenses to you.<br />You can exchange the lenses by your locat optics engineer.<br />&nbsp;<br />
        </p>
        <h5 class="text-center">Important&nbsp;Disclaimer:</h5>
        <p class="text-center">
          1. Please contact our Customer Support Team to ask for before returning.<br />2. The complete original packaging box is required when
          returning the goods so as not to affect our secondary sales.<br />3. Frame color in reality may differ from what you see on the website, due
          to light, varying screen resolutions, and photo backgrounds.<br />4. Please note the frame size is manual measurement may have an error
          within 1-3mm.<br />5. We do not provide a replacement service for Non-Medwish.com purchased products.<br />
        </p>
        <p></p>
        <p class="text-center">
          These&nbsp;Terms&nbsp;of&nbsp;Service&nbsp;and&nbsp;any&nbsp;separate&nbsp;agreements&nbsp;whereby&nbsp;we&nbsp;provide&nbsp;you&nbsp;Services&nbsp;shall&nbsp;be&nbsp;governed&nbsp;by&nbsp;and&nbsp;construed&nbsp;in&nbsp;accordance&nbsp;with&nbsp;the&nbsp;laws&nbsp;of&nbsp;Cyprus.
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
  title: 'Return And Refund Policy | Medwish.com',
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
    metaName: 'Return And Refund Policy',
    metaDescription: 'Read the return and refund policy of Medwish.com. Learn about B2B medical equipment return eligibility, refund processes, return windows, and terms.',
    keyWords: 'Return And Refund Policy',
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

<style scoped lang="scss">
.text-center {
  text-align: left;
}
</style>
