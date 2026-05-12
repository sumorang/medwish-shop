<template>
  <!-- pc端和h5公用 -->
  <div class="swiper-box" v-if="bannerList && bannerList.length > 0">
    <swiper
      class="zanshi"
      ref="zanshi"
      :modules="zanshiModules"
      :slides-per-view="1"
      :space-between="3"
      :loop="true"
      :autoplay="{ delay: 3000, stopOnLastSlide: false, disableOnInteraction: false }"
      :key="zanshiKey"
    >
      <swiper-slide v-for="(item, index) in bannerList" :key="index">
        <div class="text">{{ item }}</div>
      </swiper-slide>
    </swiper>
  </div>
</template>

<script>
import { Lazy, Autoplay, Navigation, Pagination, Scrollbar, A11y } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/lazy';
// import 'swiper/css/Direction';

export default {
  components: {
    Swiper,
    SwiperSlide,
  },
  data() {
    return {
      bannerList: [
        // 'Thyroid center',
        // 'Mohammed Aldossary Hospital',
        // 'Clinique riviera',
        // 'Kluaynamthai hospitak',
        // 'Samrong General Hospital',
        // 'Skyline Hospital',
        // 'Shens Plastic Surgical centre',
        // 'Klinik Rosel Surgical and Medical Clinic',
        // 'Hong Ngoc Group',
        // 'Harare Central Hospital',
        // 'AL-ISLAM Specialist Hospital',
        // 'Irbid Islamic hospital',
        // 'Khema International Polyclinic',
        // 'Almana gen.Hospitals',
        // 'CMH Hospital',
        // 'Euromedical Family Clinic',
        // 'Belleview Hospital and Diagnostic Complex',
        // 'Rahath Anwer Hospital',
        // 'Luso Espanhola Clinic ',
        // 'Prospect Palms Maternity Clinic',
        // 'evangelsimos Hospital',
        // 'Benh Vien Phu San',
        'Kluaynamthai hospitak',
        'Samrong General Hospital',
        'Skyline Hospital',
        'Hong Ngoc Group',
        'Harare Central Hospital',
        'AL-ISLAM Specialist Hospital',
        'Irbid Islamic hospital',
        'Khema International Polyclinic',
        'Almana general Hospitals',
        'CMH Hospital',
        'Rahath Anwer Hospital',
        'evangelsimos Hospital',
        'Benh Vien Phu San',
        'Alexia hospital',
        'Cormed hospital',
        'MHS Massana Hospital',
        "ILOILO DOCTORS' HOSPITAL, INC",
        'Kairuki Hospital',
        'SKS Hospital India Private Limited',
        'Saint Yared General Hospital',
        'Omar Hospital',
        'Yeboah Hospital',
        'IUM university ',
      ],
    };
  },
  setup() {
    return {
      zanshiModules: [Lazy, Autoplay, Navigation, Pagination, Scrollbar, A11y],
    };
  },
  watch: {
    bannerList: {
      handler() {
        this.zanshiKey++
      },
      deep: true
    },
  },
  methods: {
  }
};
</script>

<style scoped lang="scss">
.text {
  width: 100%;
  font-size: 14px;
  line-height: 1.5;
  text-transform: capitalize;
}
.swiper-box {
  padding-bottom: 10px;
}
@media (max-width: $winW) {
  .swiper-box {
    padding-bottom: 0.1rem;
  }
}
</style>
