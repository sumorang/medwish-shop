<template>
  <div class="cart">
    <NavBarView title="Shopping Cart Share"></NavBarView>
    <div v-if="errMsg" style="font-size: 18px;line-height: 1.6;text-align: center;padding: 20px 0;">{{ errMsg }}</div>
    <div v-else>
      <div class="article">
        <div class="common-title">
          {{ $t('cart.titeleStr') }}
        </div>
        <div class="shopping" v-if="cartAllList && cartAllList.length > 0">
          <van-checkbox-group v-model="checkboxList" ref="checkboxGroup">
            <div v-for="itemTwo in cartAllList" :key="itemTwo.id">
              <van-swipe-cell class="cart-contain-del-box">
                <div class="shopping-item-box">
                  <div class="shopping-item">
                    <van-checkbox :name="itemTwo.id" />
                    <!-- @click="router.push({ path: '/product-detail', query: { id: itemTwo.productId, titleStr: itemTwo.productName } })" -->
                    <div class="shopping-li">
                      <div class="img">
                        <imageCom
                          :src="itemTwo?.productMainImgUrl"
                          :resizeFlag="[ 160 ]"
                          :srcList="[]"
                          fit="contain"
                          :lazy="true"
                          :watermarkFlag="true"
                        />
                      </div>
                      <div class="info">
                        <div class="main-title">{{ itemTwo.productName }}</div>
                        <div class="text-uniline sub-title">{{ itemTwo.productModel }}</div>
                      </div>
                    </div>
                    <div class="shopping-box">
                      <van-stepper v-model="itemTwo.count" integer :min="itemTwo?.leastNum || 1" :max="countMax" />
                    </div>
                  </div>
                  <!-- 选配 -->
                  <div
                    class="space-between-two-box space-between-box"
                    v-if="itemTwo?.productSelectionKeyVOList && itemTwo?.productSelectionKeyVOList.length > 0"
                  >
                    <div class="space-between-two-item" v-for="(itemThree, indexThree) in itemTwo?.productSelectionKeyVOList || []" :key="indexThree">
                      <van-field
                        v-model="itemThree.selectionValueStr"
                        :formatter="(val) => val || 'Without'"
                        right-icon="arrow"
                        readonly
                        name="id"
                        :label="itemThree?.selectionKey"
                        placeholder=" "
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </van-swipe-cell>
            </div>
          </van-checkbox-group>
        </div>
        <div class="shopping-no-box" v-else>
          <img src="@/assets/images/cart_icon_empty@2x.png" />
          <p>{{ $t('common.nolistText') }}</p>
        </div>
      </div>
      <div class="footer">
        <div class="footer-left">
          <van-checkbox v-model="checkedAll" @click="checkedFlag = false">{{ $t('cart.allFooterStr') }}</van-checkbox>
        </div>
        <div class="footer-right" style="width: auto;">
          <div class="pay-btn" style="width: auto;padding-left: 0.3rem;padding-right: 0.3rem;" @click="fnShareLink">Add To Cart</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast, Dialog } from "vant";
import { useI18n } from 'vue-i18n';
import { getCurrentInstance } from 'vue';
import { copyText } from "@/utils/index";
import { trackCartAddClick } from '@/utils/track';
import { getShoppingCartShareLinkDetail, getShoppingCartShareLinkAdd } from '@/api/shop/common';
import NavBarView from "@/views/common/wrap/navBar.vue";
import useUserStore from '@/store/modules/user';
import useAppStore from '@/store/modules/app';
const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const route = useRoute();
const router = useRouter();
// 所有购物车list信息
const countMax = ref(9999999);
const cartAllList = ref([] as any);
const cartAllIdList = ref([]);
const errMsg = ref("" as any);
const fnGetShoppingCartList = () => {
  if(!route?.query?.id) {
    return;
  }
  errMsg.value = '';
  getShoppingCartShareLinkDetail({ uuid: route?.query?.id }).then(res => {
    let cartAllArr = [ ...res?.data || [] ];
    if(cartAllArr && Array.isArray(cartAllArr)) {
      cartAllArr?.forEach(itemTwo => {
        itemTwo.count = itemTwo?.leastNum || 1;
        if(itemTwo?.productSelectionIds && itemTwo?.productSelectionKeyVOList && Array.isArray(itemTwo?.productSelectionKeyVOList)) {
          itemTwo?.productSelectionKeyVOList.forEach(itemThree => {
            let selectionValue = '' as any;
            if(itemThree?.productSelectionVoList && Array.isArray(itemThree?.productSelectionVoList)) {
              itemThree?.productSelectionVoList.forEach(itemFour => {
                if(itemFour?.id && itemTwo?.productSelectionIds.indexOf(itemFour?.id) !== -1) {
                  selectionValue = { ...itemFour };
                }
              })
            }
            itemThree.selectionValue = selectionValue;
            itemThree.selectionValueStr = (selectionValue?.selectionValue || '') + '' + (selectionValue?.selectionPrice ? `(${ instance?.appContext.config.globalProperties.fnComCurrency(selectionValue?.selectionPrice).divide(100).format() })` : '');
          });
        }
      });
    }
    cartAllList.value = cartAllArr || [];
    cartAllIdList.value = cartAllList.value?.map(item => item?.id || '');
  }).catch((err: any) => {
    errMsg.value = err?.message;
    if(err?.message?.indexOf('The shared product link has expired.') !== -1) {
      setTimeout(() => {
        router.push('/index');
      }, 6000);
    }
  })
}
fnGetShoppingCartList();
// 选择
const checkboxGroup = ref(null as any);
const checkboxList = ref([] as any);
const checkedAll = ref(false); // 全选
const checkedFlag = ref(false); // 用于全不选bug
watch(checkedAll, (val) => {
  if(val) {
    nextTick(() => {
      checkboxGroup.value.toggleAll(true);
    })
  } else {
    if(!checkedFlag.value) {
      checkedFlag.value = false;
      nextTick(() => {
        checkboxGroup.value.toggleAll(false);
      })
    }

  }
})
watch(checkboxList, (val: any, oldval: any) => {
  // 推断全选
  if(val.length === cartAllIdList.value.length) {
    checkedAll.value = true;
  } else if(val.length === 0) {
    checkedFlag.value = false;
    checkedAll.value = false;
  } else {
    checkedFlag.value = true;
    checkedAll.value = false;
  }
})
// 分享链接加入购物车
const shareLink = ref('' as any);
const fnShareLink = () => {
  if(checkboxList.value && checkboxList.value.length > 0) {
    // 处理数据
    let subArr = [] as any;
    if(cartAllList.value && Array.isArray(cartAllList.value)) {
      cartAllList.value?.forEach(itemTwo => {
        if(itemTwo?.productId && itemTwo?.id && checkboxList.value?.indexOf(itemTwo?.id) !== -1) {
          subArr.push({
            productId: itemTwo?.productId,
            count: itemTwo?.count || 1,
            flag: '1',
            productSelectionIds: itemTwo?.productSelectionIds || '',
            exNation: '0' // city主站
          });
        }
      });
    }
    trackCartAddClick('', '', 0, '', '', {
      params: subArr,
      uuid: route?.query?.id || ''
    }); // 埋点 - 加入购物车
    //
    Toast.loading({
      className: 'hierarchy',
      duration: 0,
      forbidClick: true,
    });
    getShoppingCartShareLinkAdd({ params: subArr, uuid: route?.query?.id || '' }).then(res => {
      Toast.clear();
      Toast({
        className: 'hierarchy',
        type: 'success',
        message: t('common.successOperation'),
        onClose: () => {
          router.push({ path: '/cart' });
        }
      });
    }).catch(() => {
      Toast.clear();
    });
  } else {
    Toast({
      className: 'hierarchy',
      message: 'Please select the items that you would like to add to the shopping cart.',
    });
  }
}
</script>

<style lang="scss" scoped>
.footer {
  position: fixed !important;
  bottom: calc(env(safe-area-inset-bottom) + 50px) !important;
  left: 0 !important;
  width: 100% !important;
  z-index: 9 !important;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.1) !important;
  .footer-right {
    width: calc(100% - 0.9rem);
    .price-box {
      width: calc(100% - 1.9rem);
      text-align: right;
    }
  }
}
.cart {
  padding-bottom: 1.3rem;
  .shopping-no-box {
    width: 100%;
    // height: calc(100vh - 2.4rem - 110px) !important;
    padding-top: 2.6rem;
    padding-bottom: 20px;
    font-size: 21px;
    line-height: 1.5;
    color: #666666;
    text-align: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    img {
      width: 64.4%;
      height: auto;
      margin-bottom: 16px;
    }
  }
}
:deep.shopping {
  .shopping-item {
    display: flex;
    background: #f4f8fb;
    border-radius: 0.17rem;
    box-sizing: border-box;
    padding-left: 7px;
    margin-bottom: 0.21rem;
    position: relative;
    .shopping-li {
      padding-left: 0;
      margin-bottom: 0;
      width: calc(100% - 30px);
    }
    .shopping-box {
      position: absolute;
      z-index: 1;
      bottom: 0.21rem;
      right: 0.21rem;
    }
  }
  .shopping-item-box {
    border-radius: 0.17rem;
    box-sizing: border-box;
    background: #f4f8fb;
    margin-bottom: 0.21rem;
    .shopping-item {
      margin-bottom: 0;
    }
    .van-cell {
      background-color: transparent !important;
    }
  }
  .van-checkbox__label {
    margin: 0;
  }
}
//
.article {
  position: relative;
  background: #ffffff;
  border-radius: 0.49rem 0.49rem 0px 0px;
  z-index: 1;
  padding: 0.4rem 0.42rem 0;
}
.article .common-title {
  font-family: DM Sans, DM Sans;
  font-weight: bold;
  font-size: 0.37rem;
  color: #000000;
  line-height: 0.43rem;
  padding-bottom: 0.21rem;
}
.article .shopping {
  height: auto;
  // height: calc(100vh - 4.6rem);
  // overflow-y: auto;
}
.article .shopping-li {
  position: relative;
  margin-bottom: 0.21rem;
  padding: 0.2rem;
  padding-right: 0.05rem;
  display: flex;
  background: #f4f8fb;
  border-radius: 0.17rem;
  border: 2px solid #f4f8fb;
}
.select-radio {
  margin-top: 0.6rem;
  flex-shrink: 0;
  width: 0.35rem;
  height: 0.35rem;
  background: #ffffff;
  border-radius: 50%;
  border: 0.02rem solid #dddddd;
}
.select-radio.active {
  background: #06c06f;
  border: 2px solid #dddddd;
}
.article .shopping-li .img {
  width: 1.53rem;
  min-height: 1.53rem;
  margin-left: 0.14rem;
  margin-right: 0.19rem;
}
.article .shopping-li .info {
  font-size: 0.21rem;
  width: calc(100% - 1.86rem)
}
.article .shopping-li .main-title {
  font-weight: bold;
  font-family: Inter-Bold;
  color: #0b1527;
  line-height: 0.24rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 0.07rem;
}
.article .shopping-li .sub-title {
  font-weight: middle;
  color: #999999;
  line-height: 0.28rem;
  margin-bottom: 0.19rem;
}
.article .shopping-li .price {
  font-weight: bold;
  font-size: 0.35rem;
  color: #f86339;
  line-height: 0.41rem;
  margin-bottom: 0.03rem;
  box-sizing: border-box;
  padding-right: 98px;
}
.article .shopping-li .save {
  font-weight: bold;
  font-size: 0.21rem;
  color: #f86339;
  line-height: 0.25rem;
  box-sizing: border-box;
  padding-right: 98px;
}
.article .shopping-li .num {
  position: absolute;
  right: 0.26rem;
  bottom: 0.26rem;
  font-weight: bold;
  font-size: 0.24rem;
  color: #0b1527;
}
.article .shopping-li .num .delete,
.article .shopping-li .num .add {
  display: inline-block;
  color: #fff;
  width: 0.35rem;
  height: 0.35rem;
  background: #dddddd;
  text-align: center;
  line-height: 0.35rem;
  border-radius: 0.09rem;
  border: 2px solid #999999;
}
.article .shopping-li .num .delete {
  margin-right: 0.1rem;
}
.article .shopping-li .num .add {
  margin-left: 0.1rem;
}
.footer {
  background: #ffffff;
  padding: 0.21rem 0.35rem;
  display: flex;
  justify-content: space-between;
  box-shadow: 0px -12 0.17rem 0px #f4f8fb;
}
.footer .select-radio {
  margin-top: 0;
  margin-right: 0.14rem;
}
.footer .footer-left {
  display: flex;
  align-items: center;
  font-size: 0.28rem;
  color: #000000;
  line-height: 0.35rem;
}
.footer .footer-right {
  display: flex;
  font-size: 0.21rem;
  color: #0b1527;
  line-height: 0.31rem;
}
.footer .footer-right .price {
  font-weight: bold;
  font-size: 0.35rem;
  color: #f86339;
  line-height: 0.41rem;
  text-align: left;
  margin-left: 0.07rem;
}
.footer .footer-right .save {
  margin-top: 0.03rem;
  text-align: right;
  font-size: 0.21rem;
  color: #f86339;
  line-height: 0.25rem;
  font-weight: bold;
}
.footer .footer-right .pay-btn {
  width: 1.6rem;
  padding: 0.23rem 0;
  background: #008016;
  border-radius: 0.09rem;
  font-weight: bold;
  font-size: 0.21rem;
  color: #ffffff;
  text-align: center;
  line-height: 0.38rem;
  margin-left: 0.23rem;
}
::-webkit-scrollbar {
  display: none;
}
:deep.cart-contain-del-box {
  .van-swipe-cell__right {
    box-sizing: border-box;
    padding-left: 3px;
  }
}
</style>
