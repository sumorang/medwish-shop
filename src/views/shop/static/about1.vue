<template>
  <div class="com-static-box">
    <NavBarView :title="$t('static.aboutMedWishStr')"></NavBarView>
    <div class="com-pages-about">
      <p><img src="@/assets/images/static/about.jpg" alt="medical equipment supplier" title="medical equipment supplier" /><br /></p>
      <p>
        The "MEDWISH.COM" (www.medwish.com) platform is a global B2B marketplace focused on the supply and procurement of medical equipment and
        devices. Our MEDWISH.COM team cooperates with global leading service providers in fields including logistics, insurance, financing, customs
        clearance, international payment, etc. The marketplace clears out global buyers' one-stop shopping difficulties by integrating global
        high-quality supply chain channels and our buyers come from mainly private hospitals and overseas agents.
      </p>
      <p>
        <!-- 外链 -->
        <a class="com-pages-link" @click="router.push('/contact-us')">Contact Medwish.com</a>
        For More Medical Products Catalog and
        <!-- 外链 -->
        <span>Project For Hospital</span>
        <!-- <a class="com-pages-link">Project For Hospital</a>. -->
      </p>
      <div class="video-container"><br /></div>
      <p>
        The marketplace was wholly developed by the&nbsp;<b>Jiangsu Medwish.com Network Technology Co., Ltd.</b>&nbsp;Through substantial previous
        international B2B e-commerce field experience, Jiangsu Medwish.com is dedicated to establishing a globally recognized framework and promoting
        the sustainable development of the medical industry through the MEDWISH.COM platform.
      </p>
      <h2>Our&nbsp;Vision</h2>
      <p>
        The MEDWISH.COM platform is dedicated to becoming the world's largest e-commerce platform and comprehensive service provider for hospitals
        worldwide. It greatly strengthens the ties between suppliers and buyers and brings extraordinary services to both sides. Later MEDWISH.COM
        versions will contain more functionalities including financing, technical, artificial intelligence, business operating, cultural and
        talent-recruiting services to our users. The powerful global medical network of MEDWISH.COM will make it not only a marketplace with strong
        sales capacity for medical equipment procurement and supply but a big data integrating cloud-based platform and eventually an ecological
        system where any issue in the medical industry could be solved by certain service providers.&nbsp;
      </p>
      <h2>Our&nbsp;Advantages</h2>
      <p>The main advantages of the MEDWISH.COM platform include:</p>
      <p>1) Complete online shopping process, including sourcing, ordering, paying, shipping, receiving,confirming, EVERYTHING ONLINE;</p>
      <p>2) FREE global logistic insurance services to all the buyers fed by MEDWISH.COM;</p>
      <p>3) PROFESSIONAL product inspection services from our globally recognized strategic partners, BV and SGS;</p>
      <p>
        4) Available payment options including global credit cards (VISA/MasterCard) and traditional T/T, L/C, Money Gram, West Union, Union Pay,
        etc.;
      </p>
      <p>5) Complete medical equipment categories include&nbsp;</p>
      <p>a) electronic and ultrasonic instruments, X-ray equipment, clinical laboratory analysis instruments, hemodialysis equipment;&nbsp;</p>
      <p>b) general ward, operating room, emergency room, gynecology room equipment;&nbsp;</p>
      <p>c) health care equipment.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import NavBarView from "@/views/common/wrap/navBar.vue";
const router = useRouter();
</script>
