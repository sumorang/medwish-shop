<template>
  <div class="faq-pc">
    <div class="clearfix com-leftnav-cont">
      <div class="leftnav-box">
        <LeftNavView :navActive="8"></LeftNavView>
      </div>
      <div class="right-content faq-content">
        <!-- 内容 -->
        <FaqView></FaqView>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import LeftNavView from "@/views/common/pc/leftNav.vue";
import FaqView from '@/views/shop/static/faq.vue';
</script>
