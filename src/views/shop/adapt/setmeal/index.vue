<template>
  <!-- 套餐 -->
  <div class="setmeal-page">
    <div class="bar-box">
      <img style="width: 100%;" src="@/assets/huodong/bar.jpg" />
      <div class="text-box">© MedWish.com reserves the right to final interpretation of this event.</div>
    </div>
    <div class="bg-box">
      <div class="setmeal-content">
        <div class="setmeal-title">Super Value Bundle | Flash Sale Now</div>
        <div class="setmeal-box" style="cursor: pointer;" v-for="(item, index) in setmealList" :key="index" @click="fnProductDetailClick(item)">
          <div class="img-box">
            <img v-if="index === 0" src="@/assets/huodong/1.png" />
            <img v-else-if="index === 1" src="@/assets/huodong/2.png" />
            <img v-else-if="index === 2" src="@/assets/huodong/3.png" />
            <img v-else-if="index === 3" src="@/assets/huodong/4.png" />
            <img v-else-if="index === 4" src="@/assets/huodong/5.png" />
          </div>
          <div class="text-box">
            <h3 class="text-uniline">{{ item?.titleStr || '' }}</h3>
            <h5 class="text-uniline">{{ item?.subTitleStr || '' }}</h5>
            <div class="price-box">
              <img src="@/assets/huodong/xian.png" />
              <div class="price-one">
                <h6>Sale Price</h6>
                <p class="notranslate">
                  <!-- <span>$</span> -->
                  {{ proxy?.fnComCurrency(item?.detailObj?.productPrice || 0).divide(100).format() }}
                </p>
              </div>
              <div class="price-two">
                <h6>Package Price</h6>
                <p class="notranslate">{{ item?.discountNum || 0 }}%<span>off</span></p>
              </div>
              <div class="price-three">
                <h6>Daily Price</h6>
                <p class="notranslate">
                  <!-- <span>$</span> -->
                  {{ proxy?.fnComCurrency(((parseFloat(item?.detailObj?.activityPrice) || 0) * 100 / (100 - item?.discountNum)).toFixed()).divide(100).format() }}
                </p>
              </div>
            </div>
            <div class="price-bot-box notranslate" @click.stop="fnShopping(item)">
              <!-- <span>$</span> -->
              {{ proxy?.fnComCurrency(item?.detailObj?.activityPrice || 0).divide(100).format() }}
            </div>
          </div>
        </div>
      </div>
      <div class="setmeal-sp-content">
        <div class="setmeal-title">Super Value Items Zone</div>
        <div class="product-cont">
          <ProductListPcView v-if="appStore.winW > proxy?.$winW" :token="userStore.token" :setmealFlag="true"></ProductListPcView>
          <ProductListView v-else :token="userStore.token" :setmealFlag="true"></ProductListView>
          <!-- <SetmealPc v-if="appStore.winW > proxy?.$winW"></SetmealPc>
          <SetmealWrap v-else></SetmealWrap> -->
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast } from "vant";
import { useI18n } from 'vue-i18n';
const { t } = useI18n();
import ProductListView from "@/views/index/list.vue";
import ProductListPcView from "@/views/index/listPc.vue";
import { getProductDetail, changeShoppingCart } from '@/api/shop/common';
import { trackCartAddClick } from '@/utils/track';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
import useUserStore from '@/store/modules/user';
const userStore = useUserStore();
import { useProductDetailClick } from '@/composables/useProductDetailPageturns';
const { fnProductDetailClick } = useProductDetailClick();
const route = useRoute();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

// 套餐数据
const setmealList = ref([
  {
    titleStr: 'Operating Room Package',
    subTitleStr: 'Professional & Comprehensive Supplies',
    discountNum: 21,
    id: '1988525896662614017',
    detailObj: {}
  },
  {
    titleStr: 'Emergency Room Package',
    subTitleStr: 'Peace of Mind, Less Cost',
    discountNum: 21,
    id: '1988525104618635266',
    detailObj: {}
  },
  {
    titleStr: 'Emergency Room Package',
    subTitleStr: 'Peace of Mind, Less Cost',
    discountNum: 24,
    id: '1988522417248370690',
    detailObj: {}
  },
  {
    titleStr: 'Ward Nursing Package',
    subTitleStr: 'Care More, Pay Less',
    discountNum: 20,
    id: '1988518786830794753',
    detailObj: {}
  },
  {
    titleStr: 'Obstetrics Package',
    subTitleStr: 'Professional & Comprehensive Supplies',
    discountNum: 22,
    id: '1988520748355780609',
    detailObj: {}
  },
] as any);
const fnGetSetmealListDetail = () => {
  setmealList.value?.forEach(async (item: any) => {
    if(item?.id) {
      await getProductDetail(item?.id).then(res => {
        item.detailObj = res?.data || {};
      });
    }
  });
}
fnGetSetmealListDetail();
// 加入购物车
const fnShopping = (item: any) => {
  if (!item?.id) return;
  trackCartAddClick(item?.id, '1', item?.leastNum || 1); // 埋点 - 加入购物车
  Toast.loading({
    className: 'hierarchy',
    duration: 0,
    forbidClick: true,
    // message: "loading...",
  });
  changeShoppingCart({
    productId: item?.id,
    count: item?.leastNum || 1,
    flag: '1'
  }).then(() => {
    Toast.clear();
    Toast({
      className: 'hierarchy',
      type: 'success',
      message: proxy?.$commonTitObj?.common?.successOperationText || ''
    });
    userStore.fnCartCount(); // 记录购物车数量
  }).catch(() => {
    Toast.clear();
  })
}
</script>

<style scoped lang="scss">
.bar-box {
  position: relative;
  .text-box {
    position: absolute;
    left: 50%;
    margin-left: -148px;
    bottom: 3%;
    font-size: 10px;
    color: #000;
  }
}
:deep.setmeal-page {
  background-color: #3B3A3A;
  .bg-box {
    background: url(@/assets/huodong/bg.jpg) top center repeat;
    background-size: 100% auto;
    padding-bottom: 65px;
  }
  .setmeal-content {
    width: 1200px;
    margin: 0 auto;
    height: auto;
    text-align: center;
    padding-top: 121px;
    .setmeal-box {
      margin-top: 45px;
      width: 100%;
      box-sizing: border-box;
      padding: 20px;
      border: 6px solid #D1AB86;
      border-radius: 20px;
      background: #FFFFFF;
      display: flex;
      justify-content: space-between;
      .img-box {
        width: 52%;
        height: auto;
      }
      .text-box {
        width: calc(48% - 38px);
        padding-top: 28px;
        h3 {
          font-weight: 600;
          font-size: 32px;
          line-height: 1.1;
          color: #3E3A39;
          text-align: left;
        }
        h5 {
          margin-top: 6px;
          font-size: 18px;
          line-height: 1.1;
          color: #3E3A39;
          text-align: left;
        }
      }
      .price-box {
        box-sizing: border-box;
        padding: 20px 0;
        position: relative;
        &>img {
          width: 83%;
          margin: 0 auto;
        }
        .price-one {
          position: absolute;
          top: 43%;
          left: 0;
          h6 {
            font-size: 19px;
            color: #3E3A39;
            line-height: 1.1;
            text-align: center;
          }
          p {
            margin-top: 3px;
            font-size: 14px;
            color: #3E3A39;
            line-height: 1.1;
            text-align: center;
            span {
              font-size: 12px;
            }
          }
        }
        .price-two {
          position: absolute;
          top: 30%;
          left: calc(50% - 68px);
          h6 {
            font-weight: bold;
            font-size: 24px;
            color: #3E3A39;
            line-height: 1.1;
            text-align: center;
          }
          p {
            margin-top: 3px;
            font-weight: 800;
            font-size: 48px;
            color: #FF9600;
            line-height: 1.1;
            text-align: center;
            span {
              font-size: 16px;
            }
          }
        }
        .price-three {
          position: absolute;
          top: 20%;
          right: 0;
          h6 {
            font-size: 19px;
            color: #3E3A39;
            line-height: 1.1;
            text-align: center;
          }
          p {
            margin-top: 3px;
            font-size: 14px;
            color: #3E3A39;
            line-height: 1.1;
            text-align: center;
            span {
              font-size: 12px;
            }
          }
        }
      }
      .price-bot-box {
        margin-top: 3px;
        height: 83px;
        background: url(@/assets/huodong/add.png) left center no-repeat;
        background-size: auto 100%;
        box-sizing: border-box;
        padding-left: 33px;
        font-size: 33px;
        color: #FFFFFF;
        line-height: 83px;
        text-align: left;
        span {
          font-size: 20px;
        }
      }
    }
  }
  .setmeal-sp-content {
    text-align: center;
    padding-top: 116px;
  }
  .setmeal-title {
    background: url(@/assets/huodong/titleBg.png) center no-repeat;
    background-size: 100% 300%;
    display: inline-block;
    box-sizing: border-box;
    padding: 13px 50px;
    font-weight: 600;
    font-size: 36px;
    color: #3E3A39;
    line-height: 68px;
    text-align: center;
  }
  .product-cont {
    width: 1370px;
    margin: 0 auto;
    box-sizing: border-box;
    padding-top: 40px;
    padding-left: 7px;
  }
}
@media (max-width: $winWS) {
  :deep.setmeal-page {
    .setmeal-content {
      width: 87%;
      .setmeal-box {
        .text-box {
          padding-top: 0.39rem;
          h3 {
            font-size: 0.48rem;
          }
          h5 {
            font-size: 0.27rem;
          }
        }
        .price-box {
          padding: 0.3rem 0;
          .price-one {
            h6 {
              font-size: 0.28rem;
            }
            p {
              font-size: 0.21rem;
              span {
                font-size: 0.18rem;
              }
            }
          }
          .price-two {
            left: calc(50% - 1.02rem);
            h6 {
              font-size: 0.36rem;
            }
            p {
              font-size: 0.72rem;
              span {
                font-size: 0.24rem;
              }
            }
          }
          .price-three {
            h6 {
              font-size: 0.28rem;
            }
            p {
              font-size: 0.21rem;
              span {
                font-size: 0.21rem;
              }
            }
          }
        }
        .price-bot-box {
          height: 1.25rem;
          padding-left: 0.5rem;
          font-size: 0.5rem;
          line-height: 1.25rem;
          span {
            font-size: 0.3rem;
          }
        }
      }
    }
    .setmeal-title {
      font-size: 30px;
      line-height: 2;
    }
    .product-cont {
      width: 87%;
      padding-left: 0.1rem;
    }
  }
}
@media (max-width: $winW) {
  .bar-box {
    .text-box {
      left: 0;
      right: 0;
      width: 100vw;
      text-align: center;
      margin: 0;
      bottom: 3px;
      font-size: 8px;
    }
  }
  :deep.setmeal-page {
    .bg-box {
      padding-bottom: 0.36rem;
    }
    .setmeal-content {
      width: 93%;
      padding-top: 0.68rem;
      .setmeal-box {
        margin-top: 0.45rem;
        padding: 0.2rem;
        display: block;
        .img-box {
          width: 100%;
          img {
            width: 100%;
          }
        }
        .text-box {
          width: 100%;
          padding-top: 0.22rem;
          h3 {
            font-size: 0.36rem;
          }
          h5 {
            margin-top: 0.06rem;
            font-size: 0.26rem;
          }
        }
        .price-box {
          width: 76%;
          margin: 0 auto;
          padding: 0.02rem 0;
          .price-one {
            left: -8%;
            h6 {
              font-size: 0.24rem;
            }
            p {
              margin-top: 0.03rem;
              font-size: 0.28rem;
              span {
                font-size: 0.2rem;
              }
            }
          }
          .price-two {
            top: 34%;
            left: calc(50% - 0.78rem);
            h6 {
              font-size: 0.26rem;
            }
            p {
              margin-top: 0.03rem;
              font-size: 0.36rem;
              span {
                font-size: 0.2rem;
              }
            }
          }
          .price-three {
            right: -8%;
            h6 {
              font-size: 0.24rem;
            }
            p {
              margin-top: 0.03rem;
              font-size: 0.28rem;
              span {
                font-size: 0.2rem;
              }
            }
          }
        }
        .price-bot-box {
          margin-top: 0.1rem;
          width: 100%;
          height: 0.8rem;
          background-size: 100% 100%;
          padding-left: 0.6rem;
          font-size: 0.43rem;
          line-height: 0.8rem;
          span {
            font-size: 0.28rem;
            margin-right: 5px;
          }
        }
      }
    }
    .setmeal-sp-content {
      padding-top: 0.68rem;
      .setmeal-title {
        width: 93%;
        margin: 0 auto;
        background-size: 100% auto;
      }
    }
    .setmeal-title {
      width: 100%;
      padding: 0.2rem 0.05rem;
      font-size: 0.32rem;
      line-height: 1.8;
    }
    .product-cont {
      width: 100%;
      padding: 0.5rem 0.2rem;
      padding-bottom: 0.3rem;
    }
  }
}
</style>
