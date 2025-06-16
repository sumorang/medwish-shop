<template>
  <div class="page">
    <!-- :navigation="{ nextEl: '.bus-next',prevEl: '.bus-prev' }" -->
      <swiper
          :modules="modules"
          :slides-per-view="1"
          :space-between="0"
          :loop="true"
          :autoplay="{ delay: 3000, disableOnInteraction: false }"
          navigation
          :pagination="{ clickable: true }"
          :scrollbar="{ draggable: true }"
          :direction="vertical"
          @swiper="onSwiper"
          @slideChange="onSlideChange"
      >
          <swiper-slide>Slide 1</swiper-slide>
          <swiper-slide>Slide 2</swiper-slide>
          <swiper-slide>Slide 3</swiper-slide>
      </swiper>
      <div class="swiper-btn">
           <div class="btn btn-prev bus-prev"></div>
           <div class="btn btn-next bus-next"></div>
      </div>
  </div>
</template>
<script>
  import { Navigation, Pagination, Scrollbar, A11y } from 'swiper';
  import { Swiper, SwiperSlide } from 'swiper/vue';
  import 'swiper/css';
  import 'swiper/css/navigation';
  import 'swiper/css/pagination';
  import 'swiper/css/scrollbar'; 
  // import 'swiper/css/Direction'; 

  export default {
      components: {
      Swiper,
      SwiperSlide,
      },
      setup() {
          const onSwiper = (swiper) => {
              console.log(swiper);
          };
          const onSlideChange = () => {
              console.log('slide change');
          };
          return {
              onSwiper,
              onSlideChange,
              modules: [Navigation, Pagination, Scrollbar, A11y],
          };
      },
  };
</script>
<style scoped>
.swiper-slide {
height: 300px;
line-height: 300px;
font-size: 30px;
text-align: center;
background-color: pink;
}
.swiper-btn {
  height: 40px;
  .btn {
    width: 100px;
    height: 100%;
    background-color: red;
  }
}
</style>