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
const router = useRouter();
</script>
