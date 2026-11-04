<template>
  <div class="solution-pc">
    <div class="solution-cont">
      <div class="solution-box" v-for="item in solutionList" :key="item?.solutionId">
        <div
          class="solution-item"
          @click="router.push({ path: '/product', query: { id: item?.solutionId, titleName: item?.solutionName, solutionFlag: 1, crumbsTit: 'solution' } })"
        >
          <div class="img-box">
            <div class="transition-3 img-box-bg">
              <imageCom :src="item?.imgUrl" :resizeFlag="[ 300 ]" :srcList="[]" fit="cover" :lazy="true" />
            </div>
            <div class="img-box-text">
              <h3 class="text-uniline-two">{{ item?.solutionName }}</h3>
              <p
                class="text-uniline"
                v-show="parseFloat(indexTwo + '') < 3"
                v-for="(itemTwo, indexTwo) in item?.categoryVoList || []"
                :key="itemTwo?.categoryId"
              >
                {{ itemTwo?.categoryName }}
              </p>
            </div>
          </div>
          <div class="bot-box">
            <div class="bot-item" v-show="parseFloat(indexTwo + '') < 3" v-for="(itemTwo, indexTwo) in item?.productVoList || []" :key="itemTwo?.id">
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
              <imageCom :src="item?.bgImgUrl" :resizeFlag="[ 300 ]" :srcList="[]" fit="cover" :lazy="true" />
            </div>
            <div class="img-box-text">
              <h3 class="text-uniline-two">{{ item?.solutionTheme }}</h3>
              <p
                class="text-uniline"
                v-show="parseFloat(indexTwo + '') < 3"
                v-for="(itemTwo, indexTwo) in item?.productTypeVoList || []"
                :key="itemTwo?.typeId"
              >
                {{ itemTwo?.typeName }}
              </p>
            </div>
          </div>
          <div class="bot-box">
            <div class="bot-item" v-show="parseFloat(indexTwo + '') < 3" v-for="(itemTwo, indexTwo) in item?.productVoList || []" :key="itemTwo?.id">
              <div class="bot-img">
                <imageCom :src="itemTwo?.mainImgUrl" :resizeFlag="[ 80 ]" :srcList="[]" fit="cover" :lazy="true" />
              </div>
              <div class="text-uniline-two bot-text">{{ itemTwo?.productName }}</div>
            </div>
          </div>
        </div> -->
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast } from "vant";
import { getSolutionListIndex } from '@/api/shop/common';
const router = useRouter();
// solution
const solutionList = ref([] as any);
const fnGetSolutionList = () => {
  // Toast.loading({
  //   className: 'hierarchy',
  //   duration: 0,
  //   forbidClick: true,
  //   message: "loading...",
  // });
  getSolutionListIndex({}).then(res => {
    // Toast.clear();
    solutionList.value = res?.data || [];
  }).catch(() => {
    // Toast.clear();
  });
}
//
onMounted(() => {
  fnGetSolutionList();
});
</script>

<style lang="scss" scoped>
.solution-pc {
  padding: 30px 0 50px;
  .solution-cont {
    width: 1200px;
    max-width: 96%;
    margin: 0 auto;
    box-sizing: border-box;
    padding: 20px 0 30px 0;
    overflow: hidden;
  }
}
.solution-box {
  float: left;
  width: 25%;
  padding: 0 8px 30px;
}
//
:deep.solution-item {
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
@media (max-width: 1200px) {
  :deep.solution-item {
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
</style>
