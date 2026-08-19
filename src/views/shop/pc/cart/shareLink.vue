<template>
  <div v-loading="loading" class="sharelink-box">
    <div v-if="errMsg" style="font-size: 18px;line-height: 1.6;text-align: center;">{{ errMsg }}</div>
    <div class="shopping" v-if="cartAllList && cartAllList.length > 0">
      <van-checkbox-group v-model="checkboxList" ref="checkboxGroup">
        <div v-for="itemTwo in cartAllList" :key="itemTwo.id">
          <div class="clearfix shopping-item">
            <van-checkbox :name="itemTwo.id" />
            <!-- @click="router.push({ path: '/product-detail', query: { id: itemTwo.productId, titleStr: itemTwo.productName } })" -->
            <div class="clearfix shopping-li">
              <div class="img">
                <imageCom :src="itemTwo?.productMainImgUrl" :resizeFlag="[ 120 ]" :srcList="[]" fit="contain" :lazy="true" :watermarkFlag="true" />
              </div>
              <div class="info">
                <div class="text-uniline-two main-title">{{ itemTwo.productName }}</div>
                <div class="text-uniline sub-title">{{ itemTwo.productModel }}</div>
                <!-- 选配 -->
                <div
                  class="space-between-two-box space-between-box"
                  v-if="itemTwo?.productSelectionKeyVOList && itemTwo?.productSelectionKeyVOList.length > 0"
                >
                  <div class="space-between-two-item" v-for="(itemThree, indexThree) in itemTwo?.productSelectionKeyVOList || []" :key="indexThree">
                    <span class="item-lable">{{ itemThree?.selectionKey }}</span>
                    <el-select
                      v-model="itemThree.selectionValue"
                      :empty-values="undefined"
                      :value-on-clear="undefined"
                      value-key="id"
                      :placeholder="itemThree?.selectionKey"
                      :clearable="false"
                      style="width: 100%"
                      disabled
                    >
                      <el-option label="Without" :value="undefined as any">Without</el-option>
                      <el-option
                        v-for="itemFour in itemThree?.productSelectionVoList || []"
                        :key="itemFour.id"
                        :label="itemFour.selectionValue"
                        :value="itemFour"
                      >
                        {{ itemFour?.selectionValue}}
                        {{ (userStore?.token && itemFour?.selectionPrice) ? `(${ proxy?.fnComCurrency(itemFour?.selectionPrice).divide(100).format() })` : '' }}
                      </el-option>
                    </el-select>
                  </div>
                </div>
                <!--  -->
              </div>
            </div>
            <div class="shopping-money-box">
              <div class="shopping-box">
                <van-stepper v-model="itemTwo.count" integer :min="itemTwo?.leastNum || 1" :max="countMax" />
              </div>
            </div>
          </div>
        </div>
      </van-checkbox-group>
      <div class="clearfix footer">
        <div class="footer-left">
          <van-checkbox v-model="checkedAll" @click="checkedFlag = false">{{ $t('cart.allFooterStr') }}</van-checkbox>
        </div>
        <div class="footer-right" style="text-align: right;">
          <van-button class="com-van-btn round-four" type="primary" @click="fnShareLink">Add To Cart</van-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Toast, Dialog } from "vant";
import { useI18n } from 'vue-i18n';
import { getCurrentInstance } from 'vue';
import { getShoppingCartShareLinkDetail, getShoppingCartShareLinkAdd } from '@/api/shop/common';
import { trackCartAddClick } from '@/utils/track';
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
// 所有购物车list信息
const loading = ref(false);
const countMax = ref(9999999);
const cartAllList = ref([] as any);
const cartAllIdList = ref([]);
const errMsg = ref("" as any);
const fnGetShoppingCartList = () => {
  if(!route?.query?.id) {
    return;
  }
  // loading局部
  loading.value = true;
  errMsg.value = '';
  getShoppingCartShareLinkDetail({ uuid: route?.query?.id }).then(res => {
    loading.value = false;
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
            itemThree.selectionValue = selectionValue || undefined;
            itemThree.selectionValueStr = (selectionValue?.selectionValue || '') + '' + (selectionValue?.selectionPrice ? `(${ instance?.appContext.config.globalProperties.fnComCurrency(selectionValue?.selectionPrice).divide(100).format() })` : '');
          });
        }
      });
    }
    cartAllList.value = cartAllArr || [];
    cartAllIdList.value = cartAllList.value?.map(item => item?.id || '');
  }).catch((err: any) => {
    loading.value = false;
    errMsg.value = err?.message;
    if(err?.message?.indexOf('The shared product link has expired.') !== -1) {
      setTimeout(() => {
        router.push('/index');
      }, 6000);
    }
  })
}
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
//
onMounted(() => {
  fnGetShoppingCartList();
});
</script>

<style lang="scss" scoped>
.sharelink-box {
  width: 800px;
  max-width: 96%;
  margin: 0 auto;
  padding: 30px 0 50px;
}
.cart-pc {
  .cart-cont {
    width: 1200px;
    max-width: 96%;
    margin: 0 auto;
    margin-bottom: 20px;
    padding-top: 20px;
    padding-bottom: 50px;
    min-height: 500px;
    .title-box {
      font-weight: bold;
      font-size: 24px;
      color: #000000;
      line-height: 32px;
      text-align: left;
    }
    .shopping-box {
      float: left;
      width: 65.5%;
    }
  }
}
:deep.shopping-item {
  cursor: pointer;
  border-bottom: 1px solid #DDDDDD;
  margin-top: 12px;
  box-sizing: border-box;
  // padding: 12px 57px 12px 40px;
  padding: 12px 12px 12px 40px;
  overflow: hidden;
  position: relative;
  .van-checkbox {
    position: absolute;
    top: calc(50% - 10px);
    left: 12px;
  }
  .shopping-li {
    float: left;
    width: calc(100% - 160px);
    .img {
      float: left;
      width: 112px;
      margin-right: 12px;
      min-height: 112px;
      background-color: #FFFFFF;
      img {
        width: 100%;
      }
    }
    .info {
      box-sizing: border-box;
      padding-left: 124px;
      padding-top: 12px;
      font-size: 16px;
      color: #999999;
      line-height: 19px;
      text-align: left;
      .main-title {
        font-size: 20px;
        color: #666666;
        line-height: 23px;
        margin-bottom: 21px;
      }
    }
  }
  .shopping-money-box {
    float: right;
    width: 131px;
    padding-top: 12px;
    &>div {
      width: 100%;
    }
    .shopping-box {
      width: 100%;
      margin-bottom: 20px;
      text-align: center;
    }
    .price {
      font-weight: bold;
      font-size: 20px;
      color: #F86339;
      line-height: 23px;
      text-align: center;
      margin-bottom: 6px;
    }
    .save {
      font-size: 12px;
      color: #F86339;
      line-height: 14px;
      text-align: center;
    }
  }
  .delete-box {
    position: absolute;
    top: calc(50% - 12px);
    right: 17px;
    i {
      cursor: pointer;
      font-size: 24px;
      color: #999999;
    }
  }
}
:deep.footer {
  box-sizing: border-box;
  padding: 20px 20px 20px 12px;
  .footer-left {
    float: left;
    padding-top: 10px;
    font-size: 16px;
    color: #000000;
    line-height: 20px;
    text-align: left;
  }
  .footer-right {
    float: right;
    width: calc(100% - 60px);
    .price-box {
      font-size: 12px;
      color: #0B1527;
      line-height: 23px;
      text-align: right;
      .price {
        font-size: 20px;
        color: #F86339;
        line-height: 23px;
        margin-left: 5px;
      }
      .save {
        font-size: 12px;
        color: #F86339;
        line-height: 14px;
      }
    }
  }
}
.back-btn-box {
  margin-top: 28px;
  text-align: center;
  font-size: 0;
  .back-btn-item {
    cursor: pointer;
    display: inline-block;
    vertical-align: top;
    padding: 0 74px;
    border: 1px solid #008016;
    height: 56px;
    line-height: 54px;
    font-weight: 500;
    font-size: 16px;
    color: #008016;
    text-align: center;
  }
}
.shopping-no-box {
  width: 100%;
  padding-top: 50px;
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
</style>
<style lang="scss" scoped>
:deep.cart-pop-cont {
  height: 100%;
  .shopping-box {
    .shopping-item {
      margin-top: 0;
      margin-bottom: 12px;
      background: #F4F8FB;
      border-radius: 10px;
      overflow: hidden;
      border: 0;
      position: relative;
      .shopping-li {
        float: none;
        width: 100%;
        .img {
          width: 88px;
          min-height: 88px;
          border-radius: 8px;
          overflow: hidden;
          margin-right: 11px;
        }
        .info {
          padding-left: 99px;
          padding-top: 0;
          text-align: left;
          .main-title {
            font-weight: bold;
            font-size: 12px;
            color: #0B1527;
            line-height: 14px;
            margin-bottom: 4px;
          }
          .sub-title {
            font-size: 12px;
            color: #999999;
            line-height: 16px;
            margin-bottom: 11px;
          }
          .price {
            width: calc(100% - 100px);
            font-weight: bold;
            font-size: 20px;
            color: #F86339;
            line-height: 23px;
          }
          .save {
            width: calc(100% - 100px);
            font-size: 12px;
            color: #F86339;
            line-height: 14px;
          }
        }
      }
      .shopping-money-box {
        position: absolute;
        right: 12px;
        bottom: 12px;
        width: auto;
        .shopping-box {
          margin-bottom: 0;
        }
      }
    }
    .shopping-item-box {
      margin-bottom: 12px;
      background: #F4F8FB;
      border-radius: 10px;
      .shopping-item {
        margin-bottom: 0;
      }
    }
    .space-between-two-box.space-between-box {
      // padding-bottom: 10px;
      margin-top: -10px;
      .space-between-two-item {
        width: 100%;
        margin: 0 auto;
        padding: 0;
      }
      .van-cell {
        background-color: transparent !important;
      }
    }
  }
  .cart-content-box {
    height: calc(100% - 117px);
    overflow: hidden;
  }
  .cart-btn-box {
    .price-all-item-all {
      border-top: 1px solid #DDDDDD;
      padding: 20px 0;
      font-weight: 600;
      font-size: 16px;
      color: #000000;
      line-height: 19px;
      display: flex;
      justify-content: space-between;
      span.money {
        width: calc(100% - 100px);
        white-space: normal;
        text-align: right;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
    }
    .btn-box {
      display: flex;
      justify-content: space-between;
      .com-btn-item {
        width: calc(50% - 8px);
        margin-right: 16px;
        text-transform: capitalize;
        &:nth-child(2n) {
          margin-right: 0;
        }
      }
    }
  }
}
:deep.cart-float-cont {
  position: relative;
  overflow: visible;
  .cart-del-btn {
    cursor: pointer;
    position: absolute;
    top: -20px;
    right: 0;
    font-size: 12px;
    line-height: 20px;
    color: var(--theme-green);
  }
}
:deep.cart-rel-cont {
  position: relative;
  overflow: visible;
  .cart-del-btn {
    cursor: pointer;
    position: absolute;
    top: -20px;
    right: 0;
    font-size: 14px;
    line-height: 20px;
    color: var(--theme-green);
  }
}
</style>
