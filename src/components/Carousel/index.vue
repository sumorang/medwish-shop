<template>
  <div class="carousel-box">
    <el-carousel
      height="auto"
      :loop="false"
      :autoplay="false"
    >
      <el-carousel-item v-for="item in 4" :key="item">
        <h3 text="2xl" justify="center">{{ item }}11111</h3>
      </el-carousel-item>
    </el-carousel>
  </div>
</template>

<script setup lang="ts">

const props = defineProps({
  trigger: { // hover/click
    type: [String],
    default: 'hover'
  },
  loop: {
    type: [Boolean],
    default: false
  },
  autoplay: {
    type: [Boolean],
    default: false
  },
  direction: { // horizontal/vertical
    type: [Boolean],
    default: true
  },
  // 初始幻灯片索引
  initialIndex: {
    type: [Number],
    default: 0
  },
  // 指示器位置 - outside/none
  indicatorPosition: {
    type: [String],
    default: 'none'
  },
  // 轮播数据
  dataList: {
    type: [Object],
    default: []
  },

})
</script>

<style scoped lang="scss">
// .el-carousel__item h3 {
//   display: flex;
//   color: #475669;
//   opacity: 0.75;
//   line-height: 300px;
//   margin: 0;
// }

// .el-carousel__item:nth-child(2n) {
//   background-color: #99a9bf;
// }

// .el-carousel__item:nth-child(2n + 1) {
//   background-color: #d3dce6;
// }
</style>