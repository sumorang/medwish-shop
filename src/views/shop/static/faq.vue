<template>
  <!-- 常见问题 -->
  <div class="faq-content">
    <!-- accordion -->
    <el-collapse :model-value="[ '-1', ...allOpenNames || []]">
      <el-collapse-item title="Do you have catalog?" name="-1">
        <div>
          You can click this
          <el-link
            href="https://medwish.oss-us-west-1.aliyuncs.com/2026/06/03/ed2951de69f0431187093f76e8b7938d.pdf"
            target="_blank"
            type="primary"
            :underline="false"
            style="margin-left: 5px;margin-top: -2px;color: var(--theme-green);"
          >
            catalog
          </el-link>
        </div>
      </el-collapse-item>
      <el-collapse-item :title="item?.name || ''" :name="index" v-for="(item, index) in faqList" :key="index">
        <div>{{ item?.text || '' }}</div>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script lang="ts" setup>
const allOpenNames = computed(() => (faqList.value || [])?.map((item: any, index: any) => index));
// FAQ
const faqList = ref([
  {
    "name": "Do you have certificate?",
    "text": "Operation feedback: enable the users to clearly perceive their operations by style updates and interactive effects;",
  },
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
  }
}
</style>
