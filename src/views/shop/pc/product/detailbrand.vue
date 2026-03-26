<template>
  <div class="crumbs-cont">
    <!-- 面包屑 -->
    <div class="crumbs-box">
      <el-breadcrumb separator="/">
        <el-breadcrumb-item>
          <div class="link-box" @click="router.push('/index')">Home</div>
        </el-breadcrumb-item>
        <!-- 换成分类 -->
        <el-breadcrumb-item>
          <div class="link-box">{{ productDetailObj?.productModel || productDetailObj?.productName || route?.query?.titleStr }}</div>
        </el-breadcrumb-item>
        <el-breadcrumb-item>
          <div class="link-box link-look">{{ productDetailObj?.productModel || productDetailObj?.productName || route?.query?.titleStr }}</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </div>
  </div>
  <!-- 产品详情 -->
  <div class="article product-detail">
    <template v-if="productShowFlag == 'true'">
      <div class="detail-item-box detail-img-box">
        <div class="img-cont" style="text-align: center;">
          <!-- (Number(appStore.winW) * 0.96 - 136) -->
          <SwiperDetail
            :swiperWidth="appStore.winW > 1100 ? 520 : 520"
            :outZoomer="appStore.winW > 1100"
            :bannerList="productDetailObj?.productMediumInfoList"
          ></SwiperDetail>
          <div class="collect-info-box" style="margin-top: 26px;">
            <div
              class="cursor share-info-item"
              :class="{ 'active' : collectFlag }"
              v-if="userStore?.token"
              @click="fnCollectFlagChange(routeQueryId)"
            >
              <van-icon :name="collectFlag ? 'like' : 'like-o'" />
              <sapn>Favorites</sapn>
            </div>
            <div class="share-info-item">
              <el-icon><Share /></el-icon>
              <span>Share to</span>
              <div class="clearfix social-box">
                <div class="social-btn" @click="fnGoUrl(proxy?.comLinkOutObj[2]?.dictValue)">
                  <i class="icon-shop icon-shop-bot-f"></i>
                </div>
                <div class="social-btn" @click="fnGoUrl(proxy?.comLinkOutObj[4]?.dictValue)">
                  <i class="icon-shop icon-shop-bot-x"></i>
                </div>
                <div class="social-btn" @click="fnGoUrl(proxy?.comLinkOutObj[5]?.dictValue)">
                  <i class="icon-shop icon-shop-bot-in"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="info-cont">
          <div style="font-size: 16px; color: #4CAF50; margin-bottom: 10px;">QUANTENG</div>
          <div class="title-box" style="padding: 0;">{{ productDetailObj?.productName }}</div>
          <div class="article-tip">
            <div class="tip-li">
              <img src="@/assets/images/wrap/img/icon_tip1.png" alt="" />
              <span>High-resolution imaging technology for precise diagnosis.</span>
            </div>
            <div class="tip-li">
              <img src="@/assets/images/wrap/img/icon_tip1.png" alt="" />
              <span>Optimized workflow efficiency for high-volume clinics.</span>
            </div>
            <div class="tip-li">
              <img src="@/assets/images/wrap/img/icon_tip1.png" alt="" />
              <span>Comprehensive warranty and service support included.</span>
            </div>
          </div>
          <div class="consult-box">
            <div class="tit-text">Designated Assistance & Procurement</div>
            <div class="info-text">Need help purchasing this specific model? Our team provides dedicated assistance for verified procurement.</div>
            <button class="consult-btn-el">
              <span style="font-size: 28px;">
                <van-icon name="phone-o" />
              </span>
              Consult Immediately
            </button>
          </div>
        </div>
      </div>
      <div class="detail-item-box detail-info-box">
        <div class="tab-box">
          <div class="tab-item" :class="{ 'active': scoreActive == 0 }" @click="scoreActive = 0">Description</div>
          <div class="tab-item" :class="{ 'active': scoreActive == 1 }" @click="scoreActive = 1">Reviews</div>
        </div>
        <div class="tab-content" v-show="scoreActive == 0">
          <!-- 描述 -->
          <div class="article-info">
            <!-- <div class="main-title">{{ $t('product.detailTitleStr') }}</div> -->
            <div class="com-editor-detail">
              <div class="ql-container ql-snow com-detail-box">
                <div class="ql-editor">
                  <div v-html="productDetailObj?.productDescribe"></div>
                </div>
              </div>
            </div>
          </div>
          <!-- 免责说明 -->
          <div class="liability-exemption-box">
            <p style="margin-bottom: 10px;">[Disclaimer]</p>
            <p>
              Disclaimer: All Product-Related Data In This Section Is Sourced From Publicly Available Information From The Brand Or Other Legally
              Disclosed Third-Party Information Channels. This Information Is For Reference Only. The brands and logos listed in this section belong
              to their respective owners and are for industry information reference only.
            </p>
          </div>
        </div>
        <div class="clearfix tab-content score-cont-box" v-show="scoreActive == 1">
          <div class="title-box" style="text-transform: capitalize;">customer review</div>
          <div class="score-left-box">
            <div class="rate-box">
              <span>5.0</span>
              <el-rate v-model="rateAll" disabled />
            </div>
            <div class="clearfix rate-item-box active">
              <div class="rate-item-left">5 Star</div>
              <div class="rate-item-center"><div class="center-box"></div></div>
              <!-- <div class="rate-item-right">999</div> -->
            </div>
            <div class="clearfix rate-item-box">
              <div class="rate-item-left">4 Star</div>
              <div class="rate-item-center"><div class="center-box"></div></div>
              <!-- <div class="rate-item-right">0</div> -->
            </div>
            <div class="clearfix rate-item-box">
              <div class="rate-item-left">3 Star</div>
              <div class="rate-item-center"><div class="center-box"></div></div>
              <!-- <div class="rate-item-right">0</div> -->
            </div>
            <div class="clearfix rate-item-box">
              <div class="rate-item-left">2 Star</div>
              <div class="rate-item-center"><div class="center-box"></div></div>
              <!-- <div class="rate-item-right">0</div> -->
            </div>
            <div class="clearfix rate-item-box">
              <div class="rate-item-left">1 Star</div>
              <div class="rate-item-center"><div class="center-box"></div></div>
              <!-- <div class="rate-item-right">0</div> -->
            </div>
          </div>
          <div class="score-right-box">
            <div class="score-right-item" v-for="(item, index) in scoreArr" :key="index">
              <div class="right-item-title">
                {{ item?.name || '' }}<span style="font-size: 14px;margin-left: 16px;">{{ item?.text || '' }}</span>
              </div>
              <div class="right-item-info">
                <el-rate v-model="rateAll" disabled />
                <span>{{ item?.time || '' }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
    <template v-else-if="productShowFlag == 'outage'">
      <div>
        <el-empty description="This product has been taken off the shelves" />
      </div>
    </template>
    <!-- 推荐产品 -->
    <div class="detail-item-box detail-info-box">
      <div class="tab-box" style="border: 0;">
        <div class="tab-item active">{{ $t('product.recommendText') }}</div>
        <!-- <div class="tab-item">Review</div> -->
      </div>
      <div class="clearfix product-cont">
        <ProductListView :token="userStore.token || ''" :productDetail="true" :productDetailId="routeQueryId"></ProductListView>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import moment from "moment";
import { Toast } from "vant";
import { useI18n } from 'vue-i18n';
import { useMeta } from 'vue-meta';
import { fnGetEvaluateList } from '@/api/dict';
import { removeEmptyValues } from '@/utils/index';
import productObj from "@/api/product.json";
import { scoreTypeObj } from '@/api/types';
import { getSeoProduct, getProductDetail, getCollectProductInfo, changeCollectProduct, changeShoppingCart, getProductPrice, getNavParentId } from '@/api/shop/common';
import crumbsView from "@/views/common/crumbs.vue";
import SwiperDetail from "./swiperDetail.vue";
import ProductListView from "../../../index/listPc.vue";
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
import useDialogStore from '@/store/modules/dialog';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const dialogStore = useDialogStore();
const route = useRoute();
const router = useRouter();
const productData = JSON.parse(JSON.stringify(productObj));
const evaluateList = ref(fnGetEvaluateList() as any);

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
// 备用路由
const routeQueryId = computed(() => {
  let routeStr = route?.path?.split('/') as any;
  routeStr = removeEmptyValues(routeStr);
  routeStr = routeStr.pop();
  let id = productData[routeStr] || '';
  return route?.query?.id || id + '' || '';
})
// 详情
const batchPriceShow = ref(true);
const productDetailObj = ref({} as any);
const productShowFlag = ref('' as any); // 商品显示标识 err-错误 outage-下架 true-正确
const fnGetProductDetail = async (id) => {
  if (!id) return;
  // Toast.loading({
  //   duration: 0,
  //   forbidClick: true,
  // });
  await getProductDetail(id).then(res => {
    if(res?.data) {
      productShowFlag.value = 'true';
      fnGetNavParentId(res?.data?.productTypes);
      // Toast.clear();
      productDetailObj.value = {
        ...res.data,
        certificate: res?.data?.certificate ? JSON.parse(res?.data?.certificate): [],
        colorPages: res?.data?.colorPages ? JSON.parse(res?.data?.colorPages): [],
        brochure: res?.data?.brochure ? JSON.parse(res?.data?.brochure): [],
      };
      // 评分信息-假数据
      scoreArr.value = [];
      let scoreArrStart = [] as any;
      scoreArrStart.push({
        name: getCharacter('upper') + getCharacter('lower') + '***' + getCharacter('lower'),
        text: evaluateList.value[getRandomNumber(evaluateList.value.length - 1) || 0],
        time: moment(getRandomTime()).format("YYYY-MM-DD HH:mm:ss")
      });
      scoreArrStart.push({
        name: getCharacter('upper') + getCharacter('lower') + '***' + getCharacter('lower'),
        text: evaluateList.value[getRandomNumber(evaluateList.value.length - 1) || 0],
        time: moment(getRandomTime()).format("YYYY-MM-DD HH:mm:ss")
      });
      scoreArrStart.push({
        name: getCharacter('upper') + getCharacter('lower') + '***' + getCharacter('lower'),
        text: evaluateList.value[getRandomNumber(evaluateList.value.length - 1) || 0],
        time: moment(getRandomTime()).format("YYYY-MM-DD HH:mm:ss")
      });
      scoreArr.value = scoreArrStart.sort(dateData('time', false));
      //
    } else {
      productShowFlag.value = 'outage';
    }
  }).catch(() => {
    productShowFlag.value = 'err';
    // Toast.clear();
  })
}
const crumbsAncestors = ref('' as string);
const fnGetNavParentId = async (id) => {
  if (!id) return;
  getNavParentId(id).then(res => {
    let ancestorsArr = (res?.data?.ancestors || '').split(",");
    ancestorsArr = ancestorsArr.filter(item => item != '0');
    // 数据顺序调整
    if(ancestorsArr && ancestorsArr.length > 0 && ancestorsArr[0] == res?.data?.parentId) {
      ancestorsArr.reverse();
    }
    ancestorsArr.push(id);
    crumbsAncestors.value = ancestorsArr.join(',');
  })
}
//property是你需要排序传入的key,bol为true时是升序，false为降序
function dateData(property, bol) {
  return function(a, b) {
    var value1 = a[property];
    var value2 = b[property];
    if (bol) {
      // 升序
      return Date.parse(value1) - Date.parse(value2);
    } else {
      // 降序
      return Date.parse(value2) - Date.parse(value1)
    }
  }
}
// 收藏
const collectFlag = ref(false)
const fnGetCollectProductInfo = async (id) => {
  if (!id) return
  await getCollectProductInfo({ productId: id }).then(res => {
    if (res && res.data) {
      collectFlag.value = true;
    } else {
      collectFlag.value = false;
    }
  })
}
const fnCollectFlagChange = async (id) => {
  if (!id) return
  Toast.loading({
    duration: 0,
    forbidClick: true,
    // message: "loading...",
  });
  await changeCollectProduct({ productId: id }).then(res => {
    Toast.clear();
    if (res && res.data) {
      collectFlag.value = res.data;
    } else {
      fnGetCollectProductInfo(routeQueryId.value);
    }
    userStore.fnCollectCount(); // 记录收藏数量
  }).catch(() => {
    Toast.clear();
  })
}
// 选配
const selectionArr = ref<Array<any>>([]);
const moneyAll = ref(0 as any);
watch(selectionArr, (val) => {
  if(userStore?.token) {
    // 获取单价随选配价格变化
    let priceAll = 0;
    val?.forEach((item) => {
      priceAll += Number(item?.selectionPrice || 0)
    });
    moneyAll.value = priceAll;
    fnGetProductPrice(stepNum.value);
  }
}, { deep: true })
watch(() => userStore.token, (val) => {
  selectionArr.value = [];
}, { deep: true })
// 步进器
const stepNum = ref(1);
const countMax = ref(9999999);
const activityPriceTotal = ref(0);
const savePriceTotal = ref(0);
const fnGetProductPrice = (count: number) => {
  if (!routeQueryId.value) return;
  if (count > countMax.value) return;
  let productSelectionIdsArr = [] as any;
  selectionArr.value?.forEach((item: any) => {
    if(item && item?.id) {
      productSelectionIdsArr.push(item?.id)
    }
  });
  getProductPrice({
    productId: routeQueryId.value,
    count: count || 1,
    productSelectionIds: productSelectionIdsArr.join(',')
  }).then(res => {
    let data = res.data || {};
    activityPriceTotal.value = data?.activityPriceTotal || data?.productPriceTotal;
    savePriceTotal.value = data?.savePriceTotal;
  })
}
watch(stepNum, (val) => {
  fnGetProductPrice(val);
})
// 购物车
const fnAddShopCart = () => {
  if (!routeQueryId.value) return;
  Toast.loading({
    duration: 0,
    forbidClick: true,
    // message: "loading...",
  });
  let productSelectionIdsArr = [] as any;
  selectionArr.value?.forEach((item: any) => {
    if(item && item?.id) {
      productSelectionIdsArr.push(item?.id)
    }
  });
  changeShoppingCart({
    productId: routeQueryId.value,
    count: stepNum.value,
    flag: '1',
    productSelectionIds: productSelectionIdsArr.join(',')
  }).then(() => {
    Toast.clear();
    Toast.success(t('common.successOperation'));
    userStore.fnCartCount(); // 记录购物车数量
  }).catch(() => {
    Toast.clear();
  })
}
// 结算
const fnSettlement = (flag?: any) => {
  if(flag == 'pointexchangeFlag') {
    // 判断积分可有
    let pointCount = (parseFloat(productDetailObj.value?.productPrice) / 5 * (stepNum.value || 1)).toFixed(0) as any;
    if(!(userStore?.pointsCount >= pointCount)) {
      Toast('Insufficient points!');
      return;
    }
  }
  if (!routeQueryId.value) return;
  let productSelectionIdsArr = [] as any;
  selectionArr.value?.forEach((item: any) => {
    if(item && item?.id) {
      productSelectionIdsArr.push(item?.id)
    }
  });
  router.push({
    path: '/settlement',
    query: {
      id: routeQueryId.value,
      count: stepNum.value,
      productSelectionIds: productSelectionIdsArr.join(','),
      pointexchangeFlag: flag == 'pointexchangeFlag' ? '1' : ''
    }
  })
}
//
watch(route, async (val: any) => {
  if(val?.name?.split('-')[0] == 'productDetail') {
    scoreActive.value = 0;
    await fnGetSeoData(routeQueryId.value);
    fnGetProductDetail(routeQueryId.value);
    if(userStore?.token) {
      fnGetCollectProductInfo(routeQueryId.value);
      fnGetProductPrice(stepNum.value);
    }
  }
}, { deep: true })
//quotation
const fnQuotation = (item: any) => {
  dialogStore.openDialog({
    title: t("quotation.titleStr"),
    class: "com-dialog-box com-dialog-title com-dialog-pull",
    router: "quotationView",
    width: "500px",
    pares: item || {}
  });
};
// 评分
const scoreActive = ref(0);
const rateAll = ref(5);
const scoreArr = ref<scoreTypeObj[]>([]);
const getCharacter = (flag) => { //返回一个大写或者小写字母的方法
  var character = "";
  if(flag === "lower"){
      character = String.fromCharCode(Math.floor( Math.random() * 26) + "a".charCodeAt(0));
  }
  if(flag === "upper"){
      character = String.fromCharCode(Math.floor( Math.random() * 26) + "A".charCodeAt(0));
  }
  return character;
}

const getRandomTime = () => {
  // '2025-09-01T00:00:00'
  var start = new Date(moment().subtract(30, 'days').format('YYYY-MM-DD HH:mm:ss')).getTime(); // 任意的开始日期
  var end = new Date().getTime(); // 当前的日期和时间
  var range = end - start; // 开始日期和当前日期的时间差
  var rand = start + Math.random() * range; // 在这个范围内生成一个随机数
  return new Date(rand); // 把随机数转换成日期格式
}

function getRandomNumber(num: any) {
  if(num) {
    return Math.floor(Math.random() * num); // 生成一个0到num之间的随机整数
  } else {
    return 0;
  }
}
// 跳转
const fnGoUrl = (url) => {
  if (url) window.open(url, '_blank')
}
//
// seo
const { meta } = useMeta({
  title: route?.query?.titleStr ? route?.query?.titleStr + ' | Medwish.com' : 'Medwish.com',
  meta: [
    { name: 'keywords', content: '' },
    { name: 'description', content: '' }
  ],
});
const seoObj = ref({} as any);
let schemaScript: HTMLScriptElement | null = null;
const fnGetSeoData = async (id) => {
  if(!id) return;
  await getSeoProduct(id).then(res => {
    seoObj.value = {
      ...res?.data,
      pageTittle: res?.data?.pageTittle || '',
      metaName: res?.data?.metaName || '',
      metaDescription: res?.data?.metaDescription || '',
      keyWords: res?.data?.keyWords || '',
    };
    //
    if(seoObj.value?.pageTittle) meta.title = seoObj.value?.pageTittle;
    meta.meta = [
      { name: 'keywords', content: seoObj.value?.keyWords },
      { name: 'description', content: seoObj.value?.metaDescription }
    ];
    // Schema
    const dynamicSchema: Record<string, any> = {
      "@context": "https://schema.org",
      "@graph": [
        // 医疗设备
        {
          "@type": "MedicalDevice",
          "name": seoObj.value?.productName || '',
          "url": window.location.href,
          "image":seoObj.value?.mainImgUrl ? [ seoObj.value.mainImgUrl ] : [],
          "manufacturer": {
            "@type": "Organization",
            "name": "MedWish"
          },
          "model": seoObj.value?.productModel || '',
          "identifier": seoObj.value?.productModel || '',
          "description": seoObj.value?.metaDescription || '',
        },
        // 产品
        {
          "@type": "Product",
          "name": seoObj.value?.productName || '',
          "url": window.location.href,
          "image":seoObj.value?.mainImgUrl ? [ seoObj.value.mainImgUrl ] : [],
          "sku": seoObj.value?.productModel || '',
          "brand": {
            "@type": "Brand",
            "name": "MedWish"
          },
          "description": seoObj.value?.metaDescription || '',
          "keywords": (seoObj.value?.keyWords || '')?.split(',')?.map(item => item.trim()).filter(item => item) || [],
        },
        // 企业组织
        {
          "@type": "Organization",
          "name": "MedWish",
          "url": "https://www.medwish.com",
          "logo": "https://www.medwish.com/favicon.ico",
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+86-13073336659",
            "email": "info@medwish.com",
            "availableLanguage": ["English", "Chinese", "Spanish"],
            "contactType": "customer service"
          },
          "certification": ["CE","ISO 13485","FDA"],
          "description": 'MedWish is a leading global B2B supplier of medical devices, providing hospitals worldwide with one-stop solutions that include hospital furniture and medical equipment supply, logistics, payment, financing, hospital construction, and after-sales services. The company holds CE, ISO, and FDA certifications.',
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Aoyang International Building",
            "addressLocality": "Zhangjiagang",
            "addressRegion": "Jiangsu",
            "postalCode": "215600",
            "addressCountry": "CN"
          },
          "sameAs": [
            "https://www.facebook.com/medicalequipmentmarketplace",
            "https://www.youtube.com/@medwishchina"
          ],
          "industry": "Medical Device Supply",
          "foundingLocation": "Suzhou, China"
        }
      ],
    };

    // 手动触发插入Schema
    schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.textContent = JSON.stringify(dynamicSchema);
    document.head.appendChild(schemaScript);
  })
}
onMounted(async () => {
  await fnGetSeoData(routeQueryId.value);
  //
  if(route?.query?.pointexchangeFlag) userStore?.fnPointsCount();
  //
  fnGetProductDetail(routeQueryId.value);
  if(userStore?.token) {
    fnGetCollectProductInfo(routeQueryId.value);
    fnGetProductPrice(stepNum.value);
  }
});
onUnmounted(() => {
  if (schemaScript) schemaScript.remove();
});
// token - 刷新
watch(() => userStore.token, (val) => {
  if(val) {
    fnGetProductDetail(routeQueryId.value);
    fnGetCollectProductInfo(routeQueryId.value);
    fnGetProductPrice(stepNum.value);
  }
}, { deep: true });
</script>

<style lang="scss" scoped>
.product-detail {
  padding-top: 10px;
  padding-bottom: 32px;
}
.detail-item-box {
  width: 1200px;
  max-width: 96%;
  margin: 0 auto;
  background: #FFFFFF;
  box-shadow: 0px 0px 14px -4px #C8D4E4;
  border-radius: 8px;
  overflow: hidden;
  text-align: left;
  box-sizing: border-box;
  margin-bottom: 30px;
  &:last-child {
    margin-bottom: 0;
  }
}
.detail-img-box {
  padding: 24px 0;
  .title-box {
    box-sizing: border-box;
    padding: 0 19px 30px;
    font-size: 28px;
    color: #333333;
    line-height: 40px;
  }
  .img-cont {
    float: left;
    width: 538px;
    position: relative;
  }
  .info-cont {
    float: right;
    margin-right: 28px;
    width: calc(100% - 594px);
    text-align: left;
    .info-top {
      font-size: 16px;
      color: #999999;
      line-height: 22px;
      text-align: left;
      border-bottom: 1px solid #DDDDDD;
      padding-bottom: 7px;
      margin-bottom: 8px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .orign-price {
      font-weight: 500;
      font-size: 14px;
      color: #FF2D04;
      line-height: 20px;
      text-decoration-line: line-through;
      text-transform: none;
    }
    .article-price {
      font-weight: 500;
      font-size: 28px;
      color: #000000;
      line-height: 40px;
    }
    .article-save {
      display: inline-block;
      vertical-align: top;
      position: relative;
      background: #FF2D04;
      padding: 5px 16px 6px 9px;
      font-size: 16px;
      color: #ffffff;
      line-height: 22px;
      &::before {
        content: "";
        position: absolute;
        left: 10px;
        top: -4px;
        width: 0;
        height: 0;
        border-width: 12px;
        /* 设置边长 */
        border-style: solid;
        border-color: transparent transparent #FF2D04 transparent;
        transform: rotate(145deg);
      }
    }
    .quotation-text {
      margin-top: 13px;
      display: inline-block;
      vertical-align: top;
      background: #008016;
      border-radius: 8px;
      overflow: hidden;
      box-sizing: border-box;
      padding: 6px 13px;
      font-size: 16px;
      color: #FFFFFF;
      line-height: 22px;
      text-align: left;
      box-shadow: 0px 6px 24px -8px #008016;
      span {
        font-weight: bold;
        color: #FFDD49;
      }
    }
    .article-tip {
      margin-top: 30px;
      margin-bottom: 30px;
      .tip-li {
        font-size: 14px;
        color: #333333;
        line-height: 26px;
        display: flex;
        align-items: center;
        img {
          width: auto;
          height: 26px;
          margin-right: 5px;
        }
      }
    }
    .count-box {
      font-weight: 500;
      font-size: 16px;
      color: #333333;
      line-height: 22px;
      text-align: left;
      margin-top: 8px;
      margin-bottom: 23px;
      .van-stepper {
        margin-left: 13px;
      }
    }
    .btn-box {
      width: calc(100% + 20px);
      margin-left: -10px;
      display: flex;
      justify-content: space-between;
      .btn-item {
        border-radius: 8px;
        text-transform: capitalize;
        width: calc(50% - 20px);
        margin: 0 10px;
      }
    }
    .pay-type-box {
      display: inline-block;
      vertical-align: top;
      font-weight: 500;
      font-size: 16px;
      color: #333333;
      line-height: 28px;
      text-align: left;
      position: relative;
      display: flex;
      justify-content: flex-start;
      align-items: center;
      padding: 20px 0;
      img {
        height: 28px;
        margin-left: 8px;
      }
    }
  }
}
.btn-item {
  cursor: pointer;
  margin-right: 30px;
  height: 60px;
  padding: 0 5px;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #ffffff;
  border-radius: 4px;
  overflow: hidden;
  font-weight: 500;
  font-size: 20px;
  line-height: 28px;
  text-align: center;
  &.plain {
    border: 1px solid #1890FF;
    color: #1890FF;
  }
  &.red {
    background: #F1542B;
    color: #ffffff;
  }
  .van-icon {
    margin-right: 5px;
    font-size: 22px;
  }
  &.round {
    margin-right: 0;
    padding: 0;
    width: 60px;
    border-radius: 50%;
    border: 1px solid #F1542B;;
    color: #F1542B;;
    .van-icon {
      margin-right: 0;
      font-size: 32px;
    }
  }
}
@media (max-width: 1030px) {
  .detail-img-box .img-cont {
    width: calc(100% - 20px);
  }
  .detail-img-box .info-cont {
    margin-top: 20px;
    width: calc(100% - 56px);
  }
}
.detail-info-box {
  padding: 0 24px 30px;
  .tab-box {
    padding: 13px 0 18px 0;
    border-bottom: 1px solid #DDDDDD;
    font-size: 0;
  }
  .article-info {
    padding-top: 20px;
    font-size: 24px;
    color: #161616;
    line-height: 1.6;
    margin-bottom: 3px;
    font-weight: bold;
    .main-title {
      font-size: 20px;
      color: #161616;
      line-height: 1.6;
      font-weight: bold;
      text-transform: uppercase;
    }
  }
}
.tab-item {
  cursor: pointer;
  display: inline-block;
  vertical-align: top;
  padding: 0 15px;
  margin-right: 10px;
  font-weight: 500;
  font-size: 16px;
  color: #666666;
  line-height: 42px;
  text-align: center;
  border-radius: 8px;
  overflow: hidden;
  &.active {
    background: #008016;
    box-shadow: 0px 6px 24px -8px #008016;
    color: #ffffff;
  }
}
</style>
<style lang="scss" scoped>
:deep.score-cont-box {
  padding-top: 20px;
  .title-box {
    font-weight: 500;
    font-size: 32px;
    color: #000000;
    line-height: 38px;
    text-align: left;
  }
  .score-left-box {
    float: left;
    width: 35.6%;
    height: auto;
    .rate-box {
      padding: 24px 0;
      &>span {
        vertical-align: top;
        font-weight: 600;
        font-size: 42px;
        color: #000000;
        line-height: 45px;
        text-align: left;
        margin-right: 15px;
      }
      .el-rate {
        height: 45px;
      }
      .el-rate__item {
        i {
          font-size: 45px;
        }
      }
    }
    .rate-item-box {
      padding-bottom: 13px;
      .rate-item-left {
        float: left;
        font-size: 16px;
        color: #999999;
        line-height: 20px;
        text-align: left;
        width: 53px;
        box-sizing: border-box;
        padding-right: 5px;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      .rate-item-right {
        float: right;
        font-size: 16px;
        color: #999999;
        line-height: 20px;
        text-align: right;
        width: 45px;
        box-sizing: border-box;
        padding-left: 5px;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      .rate-item-center {
        float: left;
        // width: calc(100% - 100px);
        width: calc(100% - 55px);
        height: 20px;
        background: #F6F6F6;
        border-radius: 8px;
        overflow: hidden;
        position: relative;
        .center-box {
          display: block;
          position: absolute;
          top: 0;
          left: 0;
          width: 0;
          height: 100%;
          background: #FFC531;
          border-radius: 8px;
          overflow: hidden;
        }
      }
      &.active {
        .rate-item-center {
          box-shadow: 0px 0 10px 0px rgba(0,0,0,0.15);
          .center-box {
            width: 100%;
          }
        }
      }
    }
  }
  .score-right-box {
    float: right;
    width: 58%;
    height: auto;
    .score-right-item {
      border-bottom: 1px solid #DDDDDD;
      box-sizing: border-box;
      padding: 15px 0 10px;
      .right-item-title {
        font-size: 18px;
        color: #000000;
        line-height: 1.2;
        text-align: left;
      }
      .right-item-info {
        &>span {
          margin-left: 5px;
          vertical-align: top;
          font-size: 14px;
          color: #999999;
          line-height: 32px;
          text-align: left;
        }

      }
    }
  }
}
.social-box {
  padding-bottom: 20px;
  .social-btn {
    cursor: pointer;
    float: left;
    width: 24px;
    height: 24px;
    background: #1890FF;
    overflow: hidden;
    margin-right: 10px;
    margin-bottom: 10px;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    i {
      font-size: 18px;
      color: #fff;
    }
    &:last-child {
      margin-right: 0;
    }
  }
}
.wholesale-box {
  padding-top: 10px;
  overflow: visible;
  position: relative;
  text-align: right;
  .price-btn {
    cursor: pointer;
    position: absolute;
    top: -24px;
    right: 0;
    font-size: 12px;
    line-height: 1.8;
    color: var(--theme-green);
    text-align: left;
    display: flex;
    align-items: center;
    border: 1px solid var(--theme-green);
    border-radius: 20px;
    padding: 0 10px;
    i {
      font-size: 12px;
      margin-left: 3px;
    }
    &.price-btn-placeholder {
      position: relative;
      top: 0;
      display: inline-flex;
      margin-bottom: 8px;
    }
  }
  .batch-price-box {
    border-radius: 8px;
    border: 1px solid var(--theme-green);
    box-sizing: border-box;
    padding: 15px 20px 5px;
    font-size: 16px;
    line-height: 1.2;
    color: #000;
    text-align: left;
    .batch-price-title {
      margin-left: -8px;
      font-weight: bold;
      font-size: 18px;
      color: #008016;
      line-height: 1.2;
      text-align: left;
    }
    .batch-price-item {
      border-top: 1px solid #DDDDDD;
      padding: 10px 0;
      display: flex;
      &.title-box {
        border-top: 0;
        padding: 5px 0;
        font-size:12px;
        line-height: 1.2;
        color: #666666;
        .right-text {
          color: #666666;
        }
      }
      .left-text,
      .right-text {
        width: 50%;
        box-sizing: border-box;
        padding-right: 5px;
      }
      .right-text {
        color: #F86339;
      }
    }
  }
}
.stats-item {
  font-size: 16px;
  color: #000;
  line-height: 1.5;
  font-weight: 500;
  text-align: left;
  & > span {
    float: left;
    min-width: 36%;
    box-sizing: border-box;
    padding-right: 5px;
    text-transform: capitalize;
  }
}
.consult-box {
  background-color: #f0f9f0;
  border: 1px solid #81c784;
  border-radius: 12px;
  padding: 32px;
  max-width: 100%;
  position: relative;
  overflow: hidden;
  &::before {
    content: "";
    position: absolute;
    right: 18px;
    top: 26px;
    opacity: 0.1;
    width: 80px;
    height: 80px;
    background: url(@/assets/icons/png/customer-service-line.png) center no-repeat;
    background-size: contain;
  }
  .tit-text {
    font-size: 22px;
    color: #2e7d32;
    font-weight: 700;
    margin: 0 0 16px 0;
    line-height: 1.3;
  }
  .info-text {
    font-size: 16px;
    color: #558b58;
    margin: 0 0 24px 0;
    line-height: 1.5;
    max-width: 80%;
  }
  .consult-btn-el {
    background-color: #4caf50;
    color: white;
    border: none;
    border-radius: 10px;
    padding: 16px 48px;
    font-size: 22px;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 12px;
    box-shadow: 0 4px 8px rgba(76, 175, 80, 0.2);
    transition: background-color 0.2s ease;
    &:hover {
      background-color: #388e3c;
    }
  }
}
.liability-exemption-box {
  box-sizing: border-box;
  padding: 50px 0 0;
  color: #666;
  font-size: 12px;
  line-height: 1.4;
}
</style>
<style lang="scss" scoped>
.crumbs-box {
  width: 1200px;
  margin: 0 auto;
  max-width: 96%;
  padding-top: 23px;
}
.link-box {
  cursor: pointer;
  text-transform: capitalize;
  &:hover {
    color: var(--theme-green);
  }
  &.link-look {
    color: var(--theme-green);
  }
}
.el-breadcrumb__item {
  margin-bottom: 3px;
}
@media (max-width: $winW) {
  .crumbs-box {
    padding-bottom: 17px;
    padding-top: 0;
    width: 100%;
    max-width: 100%;
  }
  .el-breadcrumb {
    font-size: 12px;
  }
}
</style>
