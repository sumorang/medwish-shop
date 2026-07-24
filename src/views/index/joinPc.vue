<template>
  <div class="join-page">
    <el-row :gutter="20">
      <el-col :span="6">
        <div class="join-el-box">
          <div class="join-tit-box">
            <h3 class="text-uniline">WE SUPPORT</h3>
            <p class="text-uniline-two">Advancing The UN Global Compact Principles Since2026: Committed To A Sustainable And Responsible Future</p>
          </div>
          <div class="join-img-cont">
            <div class="join-img-box" v-for="dict in index_join_sp" :key="dict.value" @click="fnGoUrl(dict?.remark)">
              <imageCom :src="dict.label" :resizeFlag="[ 330 ]" :srcList="[]" fit="contain" :lazy="true" />
            </div>
          </div>
        </div>
      </el-col>
      <el-col :span="18">
        <div class="join-el-box">
          <div class="join-tit-box">
            <h3 class="text-uniline">GLOBALLY RECOGNIZED CERTIFICATIONS</h3>
            <p class="text-uniline" style="font-size: 14px;line-height: 24px;">Our Commitment</p>
          </div>
          <!-- 滑动 -->
          <div class="join-img-cont">
            <CarouselJoin :numVal="3" :bannerList="index_join"></CarouselJoin>
          </div>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import CarouselJoin from "./carouselJoin.vue";

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
const { index_join_sp } = toRefs<any>(proxy?.useDict("index_join_sp"));
const { index_join } = toRefs<any>(proxy?.useDict("index_join"));

// 跳转
const fnGoUrl = (url) => {
  if (url) window.open(url, '_blank')
}
</script>

<style scoped lang="scss">
.join-page {
  padding-bottom: 50px;
  .join-el-box {
    box-sizing: border-box;
    padding: 20px 24px;
    background-color: #F2F8F3;
    border-radius: 4px;
    overflow: hidden;
  }
  .join-tit-box {
    position: relative;
    box-sizing: border-box;
    padding: 6px 0 6px 20px;
    margin-bottom: 10px;
    &::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      width: 4px;
      height: 100%;
      background: #008016;
    }
    h3 {
      font-weight: bold;
      font-size: 20px;
      color: #000000;
      line-height: 1.1;
      text-align: left;
      margin-bottom: 5px;
    }
    p {
      font-size: 10px;
      color: #008016;
      line-height: 12px;
      text-align: left;
    }
  }
  .join-img-cont {
    height: 1.66rem;
  }
  .join-img-box {
    height: 100%;
    background-color: #fff;
  }
}
</style>
