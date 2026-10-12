<template>
  <!-- solution - pc -->
  <div class="solutionPc">
    <el-row :gutter="20">
      <template v-for="(item, index) in bannerList" :key="item?.solutionId">
        <el-col :span="6" v-show="parseFloat(index + '') < 8" style="margin-bottom: 20px;">
          <div
            class="solution-item"
            @click="$router.push({ path: '/product', query: { id: item?.solutionId, titleName: item?.solutionName, solutionFlag: 1, crumbsTit: 'solution' } })"
          >
            <div class="img-box">
              <div class="transition-3 img-box-bg">
                <imageCom :src="item?.imgUrl" :resizeFlag="[ 350 ]" :srcList="[]" fit="cover" :lazy="true" />
              </div>
              <div class="img-box-text">
                <h3 class="text-uniline-two">{{ item?.solutionName }}</h3>
                <p class="text-uniline" v-show="indexTwo < 3" v-for="(itemTwo, indexTwo) in item?.categoryVoList || []" :key="itemTwo?.categoryId">
                  {{ itemTwo?.categoryName }}
                </p>
              </div>
            </div>
            <div class="bot-box">
              <div class="bot-item" v-show="indexTwo < 3" v-for="(itemTwo, indexTwo) in item?.productVoList || []" :key="itemTwo?.id">
                <div class="bot-img">
                  <imageCom :src="itemTwo?.mainImgUrl" :resizeFlag="[ 80 ]" :srcList="[]" fit="cover" :lazy="true" />
                </div>
                <div class="text-uniline-two bot-text">{{ itemTwo?.productName }}</div>
              </div>
            </div>
          </div>
          <!-- <div
            class="solution-item"
            @click="$router.push({ path: '/product', query: { id: item?.solutionId, titleName: item?.solutionTheme, solutionFlag: 1, crumbsTit: 'solution' } })"
          >
            <div class="img-box">
              <div class="transition-3 img-box-bg">
                <imageCom :src="item?.bgImgUrl" :resizeFlag="[ 350 ]" :srcList="[]" fit="cover" :lazy="true" />
              </div>
              <div class="img-box-text">
                <h3 class="text-uniline-two">{{ item?.solutionTheme }}</h3>
                <p class="text-uniline" v-show="indexTwo < 3" v-for="(itemTwo, indexTwo) in item?.productTypeVoList || []" :key="itemTwo?.typeId">
                  {{ itemTwo?.typeName }}
                </p>
              </div>
            </div>
            <div class="bot-box">
              <div class="bot-item" v-show="indexTwo < 3" v-for="(itemTwo, indexTwo) in item?.productVoList || []" :key="itemTwo?.id">
                <div class="bot-img">
                  <imageCom :src="itemTwo?.mainImgUrl" :resizeFlag="[ 80 ]" :srcList="[]" fit="cover" :lazy="true" />
                </div>
                <div class="text-uniline-two bot-text">{{ itemTwo?.productName }}</div>
              </div>
            </div>
          </div> -->
        </el-col>
      </template>
    </el-row>
  </div>
</template>

<script>
import { Lazy, Navigation, Pagination, Scrollbar, A11y, Grid } from 'swiper';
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
  props: {
    bannerList: {
      type: Object,
      default: () => []
    }
  },
  data() {
    return {
      // bannerList: [],
      solutionPcKey: 0,
    };
  },
  setup() {
    return {
      solutionPcKeyModules: [Lazy, Navigation, Pagination, Scrollbar, A11y, Grid],
    };
  },
  watch: {
    bannerList: {
      handler(val) {
        this.solutionPcKey++
      },
      deep: true
    }
  },
};
</script>

<style scoped lang="scss">
:deep.swiper-box {
  position: relative;
  overflow: visible;
  .swiper-btn {
    position: absolute;
    z-index: 3;
    top: 50%;
    margin-top: -24px;
    left: -17px;
    width: 48px;
    height: 48px;
    background: rgba(0,0,0,0.32);
    display: flex;
    justify-content: center;
    align-items: center;
    &.next {
      left: auto;
      right: -17px;
    }
    i {
      font-size: 25px;
      color: #fff;
    }
    &.swiper-button-disabled {
      cursor: no-drop;
      opacity: 0.3;
    }
    &.swiper-button-lock {
      opacity: 0;
      display: none;
    }
  }
}
//
:deep.solutionPc {
  width: calc(100% + 16px);
  margin-left: -8px;
  .swiper-slide {
    box-sizing: border-box;
    padding: 10px 8px;
  }
  .solution-item {
    cursor: pointer;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    border-radius: 4px;
    overflow: hidden;
    .img-box {
      height: 200px;
      overflow: hidden;
      background-color: #ccc;
      position: relative;
      .img-box-bg {
        position: absolute;
        z-index: 1;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        background-image: url('@/assets/images/productImg.jpg');
        background-position: center;
        background-repeat: no-repeat;
        background-size: cover;
        &::after {
          content: "";
          display: block;
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient( 270deg, rgba(0,128,22,0.03) 0%, rgba(0,128,22,0.77) 100%);
        }
      }
      .img-box-text {
        position: relative;
        z-index: 3;
        box-sizing: border-box;
        padding: 35px 28px 0;
        font-weight: 500;
        font-size: 12px;
        color: #FFFFFF;
        line-height: 1.7;
        text-align: left;
        h3 {
          font-weight: bold;
          font-size: 20px;
          color: #FFFFFF;
          line-height: 1.1;
          text-align: left;
          margin-bottom: 20px;
        }
      }
    }
    .bot-box {
      height: 152px;
      background: #fff;
      box-sizing: border-box;
      padding: 18px 0 0;
      text-align: center;
      font-size: 0;
      .bot-item {
        display: inline-block;
        vertical-align: top;
        width: 100px;
        max-width: calc((100% - 12px) / 3);
        margin: 0 2px;
        .bot-img {
          position: relative;
          width: 72px;
          margin: 0 auto;
          height: 72px;
          background: #fff;
          border-radius: 50%;
          overflow: hidden;
          box-sizing: border-box;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-bottom: 12px;
          border: 1px solid #ccc;
          img {
            width: 100%;
            height: 100%;
          }
        }
        .bot-text {
          font-size: 12px;
          color: #008016;
          line-height: 14px;
          text-align: center;
          word-break: break-word;
        }
      }
    }
    &:hover {
      .img-box .img-box-bg {
        img {
          transform: scale(1.1);
          -webkit-transform: scale(1.1);
          -moz-transform: scale(1.1);
          -ms-transform: scale(1.1);
          -o-transform: scale(1.1);
        }
      }
    }
  }
}
@media (max-width: $winWS) {
  :deep.solutionPc {
    .swiper-slide {
      width: 2.75rem;
      height: auto;
    }
  }
}
@media (max-width: 1200px) {
  :deep.solutionPc {
    .solution-item {
      .bot-box {
        .bot-item {
          max-width: calc((100% - 8px) / 2);
          &:nth-child(3) {
            display: none;
          }
        }
      }
    }
  }
}
</style>
