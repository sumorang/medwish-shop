<template>
  <!-- top - pc 开始 -->
  <div class="top-pc-box" v-if="appStore.winW > proxy?.$winW">
    <div class="clearfix index-box">
      <!-- nav -->
      <div class="nav-left-box">
        <div class="nav-title">Categories</div>
        <div class="nav-all-box-content">
          <div class="nav-all-box">
            <!-- 出滚动条 -->
            <el-scrollbar style="height: 100%" wrap-class="scrollbar-wrapper">
              <div class="scroll-box">
                <div
                  class="cursor text-uniline nav-all-li"
                  :class="{ 'active': navId == item.id }"
                  v-for="item in appStore.navTreeList"
                  :key="item.id"
                  @mouseover="fnNavIdChange(item)"
                  @click="fnCategoryClick(item)"
                >
                  {{ item.label || '' }}<el-icon class="icon-right"><ArrowRight /></el-icon>
                </div>
              </div>
            </el-scrollbar>
          </div>
          <div class="nav-all-two-box">
            <!-- 出滚动条 -->
            <el-scrollbar ref="navTwoScrollbar" style="height: 100%" wrap-class="scrollbar-wrapper">
              <div class="scroll-box" :key="navIdArrKey">
                <div class="nav-right-li" v-for="item in navIdArr" :key="item.id">
                  <div class="nav-right-li-title">{{ item.label || '' }}</div>
                  <div class="clearfix nav-right-li-box">
                    <div class="cursor nav-right-li-item" @click="fnCategoryClick(item)">
                      <div class="img">
                        <imageCom :src="item?.imgUrl" :resizeFlag="[ 100 ]" errorFlag="5" :srcList="[]" fit="cover" :lazy="true" />
                        <!-- <img style="object-fit: contain;" src="@/assets/images/navAll.webp" /> -->
                      </div>
                      <div class="text-uniline-two text-box">View all</div>
                    </div>
                    <div
                      class="cursor nav-right-li-item"
                      v-for="itemTwo in (item.children || [])"
                      :key="itemTwo.id"
                      @click="fnCategoryClick(itemTwo)"
                    >
                      <div class="img">
                        <imageCom :src="itemTwo?.imgUrl" :resizeFlag="[ 100 ]" :srcList="[]" fit="cover" :lazy="true" />
                      </div>
                      <div class="text-uniline-two text-box">{{ itemTwo.label || '' }}</div>
                    </div>
                  </div>
                </div>
              </div>
            </el-scrollbar>
          </div>
        </div>
      </div>
      <div class="clearfix top-content-box">
        <div class="bannar-top-box">
          <!-- 顶部导航 -->
          <div class="carousel-top">
            <SwiperTop></SwiperTop>
          </div>
          <!-- 三大方式 -->
          <div class="clearfix type-box">
            <div class="cursor flex-center type-item" @click="router.push('/financing-services')">
              <div class="img">
                <img src="@/assets/images/index/pc_icon_finacial.png" alt="Financial Service" />
              </div>
              <div class="text-uniline text">Financial Service</div>
            </div>
            <div class="cursor flex-center type-item" @click="router.push('/city-partner')">
              <div class="img">
                <img src="@/assets/images/index/pc_icon_city.png" alt="City Partner" />
              </div>
              <div class="text-uniline text">City Partner</div>
            </div>
            <div class="cursor flex-center type-item" @click="router.push('/ar')">
              <div class="img">
                <img src="@/assets/images/index/pc_icon_AR.png" alt="AR Showroom" />
              </div>
              <div class="text-uniline text">AR Showroom</div>
            </div>
            <div class="cursor flex-center type-item" @click="fnGoUrl(proxy?.comLinkOutObj[6]?.dictValue)">
              <div class="img">
                <img src="@/assets/images/index/pc_icon_live.png" alt="Live" />
              </div>
              <div class="text-uniline text">Live</div>
            </div>
          </div>
        </div>
        <div class="right-top-box">
          <!-- 广告位 -->
          <div class="advertising-box" :key="advertisementCount" v-if="advertisementObj?.imgUrl" @click="fnGoUrl(advertisementObj?.url)">
            <imageCom :src="advertisementObj?.imgUrl" :resizeFlag="[ 240 ]" errorFlag="3" :srcList="[]" fit="cover" :lazy="true" />
          </div>
          <!-- city国家站点 -->
          <template v-if="site.id == 1">
            <div class="clearfix join-box" @click="fnJumpCountry">
              <!-- icon-shop-diadema -->
              <i class="icon-shop icon-shop-earth icon-bg"></i>
              <div class="join-btn-box">
                Visit Now<el-icon><ArrowRight /></el-icon>
              </div>
              <div class="members-box">
                <div class="members-title">
                  <i class="icon-shop icon-shop-earth"></i>
                  <!-- members only -->
                  Main Site
                </div>
                <p style="margin-top: 16px;">Access All Products</p>
                <p>One-Stop Solution</p>
                <p>Local Technical Support</p>
                <!-- <p>Higher Discount</p>
                <p>Reward Points</p>
                <p>Exclusive Coupons</p>
                <p>Complete Catalog</p> -->
              </div>
            </div>
          </template>
          <template v-else>
            <div class="clearfix join-box" @click="fnJumpCountry" style="position: relative;">
              <!-- <i class="icon-shop icon-shop-diadema icon-bg"></i> -->
              <img style="position: absolute;bottom: 0px;right: 0px;width: 103px;height: auto;" src="@/assets/images/countryBg.png" />
              <div class="join-btn-box">
                Country Zone Visit Now<el-icon><ArrowRight /></el-icon>
              </div>
              <div class="members-box" style="padding-top: 22px;">
                <div class="members-title" style="font-size: 24px;line-height: 28px;font-weight: 600;margin-bottom: 8px;padding-left: 13px;">
                  <!-- <i class="icon-shop icon-shop-diadema"></i> -->
                  <img style="width: 40px;height: auto;margin-right: 10px;" src="@/assets/images/mxgIcon.png" />
                  Mexico
                </div>
                <p>Free Shipping</p>
                <p>Mexican Spot Inventory</p>
                <p>Payment In Local Currency</p>
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>
  </div>
  <!-- top - pc 结束 -->
  <div class="index-box">
    <!-- top - h5 开始 -->
    <!-- 顶部导航 - h5 -->
    <div class="carousel-top" v-if="appStore.winW <= proxy?.$winW">
      <SwiperTop></SwiperTop>
    </div>
    <!-- 三大方式 - h5 -->
    <div class="clearfix type-box" v-if="appStore.winW <= proxy?.$winW">
      <div class="cursor flex-center type-item" @click="router.push('/financing-services')">
        <div class="img">
          <img src="@/assets/images/index/pc_icon_finacial.png" alt="Financial Service" />
        </div>
        <div class="text-uniline text">Financial Service</div>
      </div>
      <div class="cursor flex-center type-item" @click="router.push('/city-partner')">
        <div class="img">
          <img src="@/assets/images/index/pc_icon_city.png" alt="City Partner" />
        </div>
        <div class="text-uniline text">City Partner</div>
      </div>
      <div class="cursor flex-center type-item" @click="router.push('/ar')">
        <div class="img">
          <img src="@/assets/images/index/pc_icon_AR.png" alt="AR Showroom" />
        </div>
        <div class="text-uniline text">AR Showroom</div>
      </div>
      <div class="cursor flex-center type-item" @click="fnGoUrl(proxy?.comLinkOutObj[6]?.dictValue)">
        <div class="img">
          <img src="@/assets/images/index/pc_icon_live.png" alt="Live" />
        </div>
        <div class="text-uniline text">Live</div>
      </div>
    </div>
    <!-- top - h5 结束 -->
    <!-- 站点切换 - pc、h5公用 -->
    <div style="width: 96%;margin: 0 auto 8px;" v-if="appStore.winW <= proxy?.$winW" @click="fnJumpCountry">
      <!-- city国家站点 -->
      <template v-if="site.id == 1">
        <img style="width: 100%;" src="@/assets/city/es/mxgW.png" />
      </template>
      <template v-else>
        <img style="width: 100%;" src="@/assets/city/en/mxgW.png" />
      </template>
    </div>
    <!-- 活动图片 - h5 -->
    <div
      class="advertising-box"
      :key="advertisementCount"
      v-if="appStore.winW <= proxy?.$winW && advertisementObj?.imgUrl"
      @click="fnGoUrl(advertisementObj?.url)"
    >
      <imageCom :src="advertisementObj?.imgUrl" :resizeFlag="[ 750 ]" errorFlag="3" :srcList="[]" fit="cover" :lazy="true" />
    </div>
    <div style="padding-top: 24px;" v-if="appStore.winW > proxy?.$winW"></div>
    <div style="padding-top: 0.21rem;" v-else></div>
    <!-- 库存 - pc、h5公用 -->
    <!-- city国家站点 -->
    <template v-if="site.id == 1">
      <div class="activity-top-box" :class="appStore.navAloneTwoList.length > 0 ? '' : 'margin-top'" v-show="productList && productList.length > 0">
        <div
          class="cursor index-title-box pc-identical"
          @click="router.push({ path: '/product', query: { pageFlag: 'index', flag: 'index', id: 1, titleName: productObj?.activityName, breadcrumbStr: productObj?.activityName } })"
        >
          <div class="icon-img">
            <img src="@/assets/images/icon/Frame-green.png" />
          </div>
          {{ productObj?.activityName }}
          <h6 class="text-uniline" v-if="productObj?.description">{{ productObj?.description }}</h6>
          <div class="flex-center transition-3 more-right-box">
            {{ proxy?.$commonTitObj?.indexMoreText }}
            <el-icon><ArrowRightBold /></el-icon>
          </div>
        </div>
        <div class="activity-cont">
          <SwiperActivityTop :winW="appStore.winW" :token="userStore.token" :bannerObj="productObj" :bannerList="productList"></SwiperActivityTop>
        </div>
      </div>
    </template>
    <!-- solution - pc、h5公用 -->
    <div class="solution-box" v-if="solutionList && solutionList.length > 0">
      <div class="cursor index-title-box wrap-no-more" @click.stop="router.push({ path: '/solution' })">
        hospital solution
        <h6 class="text-uniline" style="padding-left: 0;">Served global 4500+ hospitals and medical institutions</h6>
        <div class="flex-center transition-3 more-right-box">
          {{ proxy?.$commonTitObj?.indexMoreText }}
          <el-icon><ArrowRightBold /></el-icon>
        </div>
      </div>
      <div class="solution-content">
        <SolutionPc v-if="appStore.winW > proxy?.$winW" :bannerList="solutionList"></SolutionPc>
        <SolutionWrap v-else :bannerList="solutionList"></SolutionWrap>
      </div>
    </div>
    <div class="solution-box" style="padding-bottom: 0;margin-bottom: 0;background-color: #fff;">
      <ZanshiView></ZanshiView>
    </div>
    <!-- 品牌 - pc、h5公用 -->
    <div class="product-box brand-gou-box" v-if="brandList && brandList?.length > 0">
      <div class="cursor index-title-box pc-identical" style="color: #000;" @click.stop="router.push({ path: '/brand' })">
        Brand Zone
        <h6 class="text-uniline" style="padding-left: 0;color: #008016;">HIGH-QUALITY COOPERATION</h6>
        <div class="flex-center transition-3 more-right-box">
          {{ proxy?.$commonTitObj?.indexMoreText }}
          <el-icon><ArrowRightBold /></el-icon>
        </div>
      </div>
      <div class="brand-gou-cont">
        <el-row :gutter="10" v-if="appStore.winW > proxy?.$winW">
          <el-col
            :span="4"
            v-for="item in brandList?.slice(0, 12)"
            :key="item?.id"
            style="display: flex;justify-content: center;align-items: center;"
          >
            <div
              class="brand-img-box"
              style="cursor: pointer;"
              @click="router.push({ path: '/product', query: { pageFlag: 'brand', brandId: item?.id, brandname: item?.name } })"
            >
              <imageCom :src="item?.logoUrl" errorFlag="0" :srcList="[]" fit="contain" :lazy="true" />
            </div>
          </el-col>
        </el-row>
        <el-row :gutter="10" v-else>
          <el-col :span="8" v-for="item in brandList?.slice(0, 6)" :key="item?.id" style="display: flex;justify-content: center;align-items: center;">
            <div
              class="brand-img-box"
              style="cursor: pointer;"
              @click="router.push({ path: '/product', query: { pageFlag: 'brand', brandId: item?.id, brandname: item?.name } })"
            >
              <imageCom :src="item?.logoUrl" errorFlag="0" :srcList="[]" fit="contain" :lazy="true" />
            </div>
          </el-col>
        </el-row>
      </div>
    </div>
    <!-- 库存 - pc、h5公用 -->
    <!-- city国家站点 -->
    <template v-if="site.id == 0">
      <div class="activity-top-box" :class="appStore.navAloneTwoList.length > 0 ? '' : 'margin-top'" v-show="productList && productList.length > 0">
        <div
          class="cursor index-title-box pc-identical"
          @click="router.push({ path: '/product', query: { pageFlag: 'index', flag: 'index', id: 1, titleName: productObj?.activityName, breadcrumbStr: productObj?.activityName } })"
        >
          <div class="icon-img">
            <img src="@/assets/images/icon/Frame-green.png" />
          </div>
          {{ productObj?.activityName }}
          <h6 class="text-uniline" v-if="productObj?.description">{{ productObj?.description }}</h6>
          <div class="flex-center transition-3 more-right-box">
            {{ proxy?.$commonTitObj?.indexMoreText }}
            <el-icon><ArrowRightBold /></el-icon>
          </div>
        </div>
        <div class="activity-cont">
          <SwiperActivityTop :winW="appStore.winW" :token="userStore.token" :bannerObj="productObj" :bannerList="productList"></SwiperActivityTop>
        </div>
      </div>
    </template>
    <!-- CE/FDA - pc、h5公用 - 主站独有 -->
    <!-- city国家站点 -->
    <template v-if="site.id == 0">
      <div class="activity-bot-box activity-left-box" v-show="productLeftList && productLeftList.length > 0">
        <!-- @click="router.push({ path: '/product', query: { pageFlag: 'index', flag: 'index', id: 2, titleName: productLeftObj?.activityName, breadcrumbStr: productLeftObj?.activityName } })" -->
        <div class="cursor index-title-box pc-identical special" @click="router.push('/ce-product')">
          <h3 class="text-uniline">{{ productLeftObj?.activityName }}</h3>
          <h6 class="text-uniline">{{ productLeftObj?.description }}</h6>
          <div class="cursor flex-center transition-3 more-right-box">
            {{ appStore.winW > proxy?.$winW ? proxy?.$commonTitObj?.indexMoreText : '' }}
            <el-icon><ArrowRightBold /></el-icon>
          </div>
        </div>
        <div class="activity-cont">
          <div
            class="activity-item activity-two-item"
            v-show="parseFloat(index + '') < (appStore.winW > proxy?.$winW ? 3 : 2)"
            v-for="(item, index) in productLeftList"
            :key="item.id"
            @click="fnProductDetailClick(item)"
          >
            <div class="transition-3 img">
              <imageCom :src="item?.mainImgUrl" :resizeFlag="[ 230 ]" :srcList="[]" fit="contain" :lazy="true" :watermarkFlag="true" />
              <!-- 注意409价格 -->
              <div class="flex-center top-icon-box top-icon-two-box" v-if="productLeftObj?.discount">
                <div class="text">-{{ productLeftObj?.discount }}%</div>
              </div>
            </div>
            <!-- 注意409价格 -->
            <div class="text-uniline text-box notranslate" v-if="item?.activityPrice">
              {{ proxy?.fnComPrice(item?.activityPrice || 0) }}
            </div>
            <div class="btn-box quotation-btn-box" style="padding-top: 4px;padding-bottom: 0;" v-else>
              <van-button
                class="com-van-btn"
                round
                style="width: 100%;"
                type="primary"
                :size="appStore.winW > proxy?.$winW ? 'small' : 'mini'"
                @click.stop="fnQuotation(item)"
              >
                {{ proxy?.$commonTitObj?.quotationText }}
              </van-button>
            </div>
          </div>
        </div>
      </div>
      <div class="activity-bot-box activity-right-box" v-show="productRightList && productRightList.length > 0">
        <!-- @click="router.push({ path: '/product', query: { pageFlag: 'index', flag: 'index', id: 3, titleName: productRightObj?.activityName, breadcrumbStr: productRightObj?.activityName } })" -->
        <div class="cursor index-title-box pc-identical special" @click="router.push('/fda-product')">
          <h3 class="text-uniline">{{ productRightObj?.activityName }}</h3>
          <h6 class="text-uniline">{{ productRightObj?.description }}</h6>
          <div class="cursor flex-center transition-3 more-right-box">
            {{ appStore.winW > proxy?.$winW ? proxy?.$commonTitObj?.indexMoreText : '' }}
            <el-icon><ArrowRightBold /></el-icon>
          </div>
        </div>
        <div class="activity-cont">
          <div
            class="activity-item activity-two-item"
            v-show="parseFloat(index + '') < (appStore.winW > proxy?.$winW ? 3 : 2)"
            v-for="(item, index) in productRightList"
            :key="item.id"
            @click="fnProductDetailClick(item)"
          >
            <div class="transition-3 img">
              <imageCom :src="item?.mainImgUrl" :resizeFlag="[ 230 ]" :srcList="[]" fit="contain" :lazy="true" :watermarkFlag="true" />
              <!-- 注意409价格 -->
              <div class="flex-center top-icon-box top-icon-two-box" v-if="productRightObj?.discount">
                <div class="text">-{{ productRightObj?.discount }}%</div>
              </div>
            </div>
            <!-- 注意409价格 -->
            <div class="text-uniline text-box notranslate" v-if="item?.activityPrice">
              {{ proxy?.fnComPrice(item?.activityPrice || 0) }}
            </div>
            <div class="btn-box quotation-btn-box" style="padding-top: 4px;padding-bottom: 0;" v-else>
              <van-button
                class="com-van-btn"
                round
                style="width: 100%;"
                type="primary"
                :size="appStore.winW > proxy?.$winW ? 'small' : 'mini'"
                @click.stop="fnQuotation(item)"
              >
                {{ proxy?.$commonTitObj?.quotationText }}
              </van-button>
            </div>
          </div>
        </div>
      </div>
      <div style="clear: both;"></div>
    </template>
    <!-- 新品 - pc、h5公用 -->
    <div
      class="activity-top-box"
      :class="appStore.navAloneTwoList.length > 0 ? '' : 'margin-top'"
      v-show="productListNew && productListNew.length > 0"
    >
      <div
        class="cursor index-title-box pc-identical"
        @click="router.push({ path: '/product', query: { pageFlag: 'index', flag: 'index', id: 15, titleName: productObjNew?.activityName, breadcrumbStr: productObjNew?.activityName } })"
      >
        <div class="icon-img">
          <img src="@/assets/images/icon/Frame-green.png" />
        </div>
        {{ productObjNew?.activityName }}
        <h6 class="text-uniline" v-if="productObjNew?.description">{{ productObjNew?.description }}</h6>
        <div class="flex-center transition-3 more-right-box">
          {{ proxy?.$commonTitObj?.indexMoreText }}
          <el-icon><ArrowRightBold /></el-icon>
        </div>
      </div>
      <div class="activity-cont">
        <SwiperActivityTop :winW="appStore.winW" :token="userStore.token" :bannerObj="productObjNew" :bannerList="productListNew"></SwiperActivityTop>
      </div>
    </div>
    <!-- 文章 - h5 -->
    <template v-if="appStore.winW <= proxy?.$winW" v-for="item in [...categorynewsList].reverse()" :key="item?.id">
      <div class="news-box" v-if="item?.id == '2'">
        <div class="cursor index-title-box pc-identical" @click.stop="fnNewsListClick(item)">
          {{ item?.label }}
          <div class=" flex-center transition-3 more-right-box">
            {{ proxy?.$commonTitObj?.indexMoreText }}
            <el-icon><ArrowRightBold /></el-icon>
          </div>
        </div>
        <div class="clearfix news-cont">
          <NewsListWrap :articleType="item.id"></NewsListWrap>
        </div>
      </div>
    </template>
    <!-- 入驻 - h5 -->
    <template v-if="appStore.winW <= proxy?.$winW">
      <div class="news-box">
        <JoinWrap></JoinWrap>
      </div>
    </template>
    <!-- 跳转供应商 - h5 -->
    <template v-if="appStore.winW <= proxy?.$winW">
      <div class="wrap-gys-cont">
        <div class="gys-box">
          <!-- 左侧文本区域 -->
          <div style="color: #212121; line-height: 1.5;">
            <div style="font-size: 16px; font-weight: 600; margin-bottom: 4px;">SUPPLIER ONBOARDING</div>
            <div style="font-size: 14px; color: #424242;">
              Connect Directly With High-Intent Buyers, Access Exclusive Procurement Leads,
              <br />And Grow Your Sales Channels Through Our Trusted Network.
            </div>
          </div>

          <!-- 右侧 Apply Now 按钮 -->
          <button class="btn-gys" @click="fnGoUrl('https://www.medwish.com/gys/login')">
            Apply Now
            <el-icon style="font-size: 16px;"><ArrowRightBold /></el-icon>
          </button>
        </div>
      </div>
    </template>
    <!-- 产品 - pc、h5公用 -->
    <div class="product-box">
      <div class="cursor index-title-box wrap-no-more" @click="fnProductAllClick()">
        Products Recommendation
        <div class=" flex-center transition-3 more-right-box">
          {{ proxy?.$commonTitObj?.indexMoreText }}
          <el-icon><ArrowRightBold /></el-icon>
        </div>
      </div>
      <div class="clearfix product-cont">
        <ProductListPcView
          v-if="appStore.winW > proxy?.$winW"
          :token="userStore.token"
          :navActiveId="appStore.navAloneId"
          :navAloneTwoList="appStore.navAloneTwoList"
        ></ProductListPcView>
        <ProductListView
          v-else
          :token="userStore.token"
          :navActiveId="appStore.navAloneId"
          :navAloneTwoList="appStore.navAloneTwoList"
        ></ProductListView>
      </div>
    </div>
    <!-- 文章 -pc -->
    <template v-if="appStore.winW > proxy?.$winW" v-for="item in [...categorynewsList].reverse()" :key="item?.id">
      <div class="news-box" v-if="newsShowList.indexOf(`${item?.id}`) !== -1">
        <div class="cursor index-title-box wrap-no-more" @click.stop="fnNewsListClick(item)">
          {{ item?.label }}
          <div class="flex-center transition-3 more-right-box">
            {{ proxy?.$commonTitObj?.indexMoreText }}
            <el-icon><ArrowRightBold /></el-icon>
          </div>
        </div>
        <div class="clearfix news-cont">
          <NewsListPc :articleType="item?.id"></NewsListPc>
        </div>
      </div>
    </template>
    <!-- 入驻 - pc -->
    <template v-if="appStore.winW > proxy?.$winW">
      <JoinPc></JoinPc>
    </template>
    <!-- 跳转供应商 - pc -->
    <template v-if="appStore.winW > proxy?.$winW">
      <div class="pc-gys-cont">
        <div class="gys-box">
          <!-- 左侧文本区域 -->
          <div style="color: #212121; line-height: 1.5;">
            <div style="font-size: 16px; font-weight: 600; margin-bottom: 4px;">SUPPLIER ONBOARDING</div>
            <div style="font-size: 14px; color: #424242;">
              Connect Directly With High-Intent Buyers, Access Exclusive Procurement Leads,
              <br />And Grow Your Sales Channels Through Our Trusted Network.
            </div>
          </div>

          <!-- 右侧 Apply Now 按钮 -->
          <button class="btn-gys" @click="fnGoUrl('https://www.medwish.com/gys/login')">
            Apply Now
            <el-icon style="font-size: 16px;"><ArrowRightBold /></el-icon>
          </button>
        </div>
      </div>
    </template>
    <!-- 注册提醒 - h5独有 -->
    <div class="register-box" v-if="appStore.registerShow && !userStore.token && appStore.winW <= proxy?.$winW">
      <van-icon name="cross" @click="appStore.changeRegisterShow(false)" />REGISTER AND GET 5% OFF
      <div class="btn-item" @click="router.push('/profiles-add')">REGISTER</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Dialog } from "vant";
import { getBannerListIndex, getProductListIndex, getSolutionListIndex, listbrand, getCategorynewsList } from '@/api/shop/common';
import site from '@/config/site';
import ZanshiView from "./index/zanshi.vue";
import SwiperTop from "./index/carouselTop.vue";
import SwiperActivityTop from "./index/swiperActivityTop.vue";
import ProductListView from "./index/list.vue";
import ProductListPcView from "./index/listPc.vue";
import SolutionWrap from "./index/solution.vue";
import SolutionPc from "./index/solutionPc.vue";
import NewsListWrap from "./index/newsList.vue";
import NewsListPc from "./index/newsListPc.vue";
import JoinPc from "./index/joinPc.vue";
import JoinWrap from "./index/joinWrap.vue";
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();
import useUserStore from '@/store/modules/user';
const userStore = useUserStore();
import useDialogStore from '@/store/modules/dialog';
const dialogStore = useDialogStore();
import { useCategoryClick, useProductAllClick } from '@/composables/useProductPageturns';
const { fnCategoryClick } = useCategoryClick();
const { fnProductAllClick } = useProductAllClick();
import { useProductDetailClick } from '@/composables/useProductDetailPageturns';
const { fnProductDetailClick } = useProductDetailClick();
import { useNewsListClick } from "@/composables/useNewPageturns";
const { fnNewsListClick } = useNewsListClick();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
// 活动单图
const advertisementObj = ref({} as any);
const advertisementCount = ref(0 as number);
const fnGetAdvertisementObj = () => {
  getBannerListIndex({ type: 2, device: (appStore.winW > instance?.appContext.config.globalProperties.$winW ? 'pc' : 'mobile') }).then(res => {
    advertisementCount.value++;
    advertisementObj.value = (res?.data && res?.data.length > 0) ? (res.data[0] || {}) : {};
  })
}
watch(() => appStore.winW, (val, oldVal) => {
  let newPc = val > instance?.appContext.config.globalProperties.$winW;
  let oldPc = oldVal > instance?.appContext.config.globalProperties.$winW;
  if(newPc !== oldPc) {
    fnGetAdvertisementObj();
  }
});
// 活动商品
const productObj = ref({} as any);
const productList = ref([] as any);
const productLeftObj = ref({} as any);
const productLeftList = ref([] as any);
const productRightObj = ref({} as any);
const productRightList = ref([] as any);
const productObjNew = ref({} as any);
const productListNew = ref([] as any);
const fnGetProductList = (id) => {
  if (!id) return;
  getProductListIndex({ id: id }).then(res => {
    if (id === 2) {
      productLeftObj.value = res?.data || {}
      productLeftList.value = res?.data?.productVoList || [];
    } else if (id === 3) {
      productRightObj.value = res?.data || {}
      productRightList.value = res?.data?.productVoList || [];
    } else if (id === 15) {
      productObjNew.value = res?.data || {}
      productListNew.value = res?.data?.productVoList || [];
    } else {
      productObj.value = res?.data || {}
      productList.value = res?.data?.productVoList || [];
    }
  })
}
// 文章
const categorynewsList = ref([] as any);
const fnGetCategorynewsList = () => {
  getCategorynewsList().then(res => {
    categorynewsList.value = res?.data || []
  })
}
fnGetCategorynewsList();
const newsShowList = ['1', '2'];
// 跳转
const fnGoUrl = (url) => {
  if (url) window.open(url, '_blank')
}
// 导航nav
const navTwoScrollbar = ref(null as any);
const navId = ref(null as any);
const navIdArr = ref([] as any);
const navIdArrKey = ref(0 as any);
const navIdObj = computed(() => (appStore.navTreeList || []).find((item: any) => item?.id == navId.value) || {});
const fnNavIdChange = (item: any) => {
  if(item && item.id) {
    if (navTwoScrollbar.value && navTwoScrollbar.value?.scrollTo) navTwoScrollbar.value.scrollTo(0, 0); // 滚动到顶部
    navIdArrKey.value++;
    navId.value = item.id;
    navIdArr.value = item.children || [];
  }
}
// solution
const solutionList = ref([] as any);
const fnGetSolutionList = () => {
  getSolutionListIndex({}).then(res => {
    solutionList.value = res?.data || [];
  })
}
// join
const fnJoinIn = () => {
  if(userStore?.token) {
    Dialog.confirm({
      className: 'com-logout-dialog',
      title: 'register',
      message: 'You are already a member, you can register again.',
      confirmButtonText: 'Create an account',
      cancelButtonText: 'cancel',
    }).then(() => {
      dialogStore.fnDialogRegister();
    }).catch(() => {
    });
  }else {
    dialogStore.fnDialogRegister();
  }
}
// quotation
const fnQuotation = (item: any) => {
  dialogStore.openDialog({
    title: proxy?.$commonTitObj?.quotationText,
    class: "com-dialog-box com-dialog-title com-dialog-pull",
    router: "quotationView",
    width: "500px",
    pares: item || {}
  });
}
const fnJumpCountry = () => {
  if(site.id == 1) {
    window.location.href = 'https://www.medwish.com/index?cityflag=main';
  } else {
    window.location.href = 'https://www.medwish.com/mx/index';
  }
}
// 品牌
const brandList = ref([] as any);
const fnGetBrandList = () => {
  listbrand({ type: 1, pageNum: 1, pageSize: 10000, status: '1' }).then(res => {
    brandList.value = res?.rows || [];
  })
}
// FAQ
const faqList = ref([
  {
    "name": "What makes Medwish a one-stop hospital project solutions provider?",
    "text": "Medwish brings together medical equipment sourcing, hospital furniture procurement, supplier coordination, international logistics, installation, and after-sales support within one platform. Buyers can source products for different hospital departments, including general wards, operating rooms, emergency departments, diagnostic imaging, maternity units, and laboratories. Instead of coordinating every product category independently, project buyers can discuss their procurement requirements through one platform.",
  },
  {
    "name": "Can I buy medical equipment online through Medwish?",
    "text": "Yes. Medwish allows international buyers to explore medical equipment categories and individual product listings online. Buyers can review available product information, specifications, and displayed prices where provided, then place orders or submit quotation requests according to the purchasing process for each product. For large hospital projects, buyers can also submit a complete medical equipment list for coordinated procurement.",
  },
  {
    "name": "Can I upload my hospital equipment list and get a quotation from Medwish?",
    "text": "Yes. Buyers preparing hospital projects can submit a medical equipment list, bill of quantities (BOQ), or department-based procurement schedule. Including product specifications, quantities, destination country, and preferred delivery timeline helps the team assess your requirements. This is particularly useful when purchasing equipment for multiple departments or an entire hospital. Submit your list to discuss a project-specific quotation.",
  },
  {
    "name": "Is Medwish a hospital furniture platform or a medical equipment supplier?",
    "text": "Medwish is a cross-border medical equipment procurement and sales platform connecting international healthcare buyers with medical equipment manufacturers and brands. Its product coverage includes hospital furniture, medical devices, diagnostic imaging equipment, operating room equipment, emergency supplies, laboratory equipment, and other clinical products. It also supports broader hospital project procurement beyond individual product transactions.",
  },
  {
    "name": "Can I purchase hospital furniture and medical equipment together?",
    "text": "Yes. Buyers can coordinate hospital furniture and medical equipment procurement through Medwish. A project package may cover patient beds, bedside cabinets, overbed tables, operating tables, surgical lights, emergency equipment, patient monitors, and other department-specific products. The exact package depends on your hospital's clinical requirements, specifications, and budget. Contact Medwish with your procurement list to discuss a combined sourcing plan.",
  },
  {
    "name": "Does Medwish support international hospital projects outside China?",
    "text": "Yes. Medwish serves international healthcare buyers and supports overseas hospital construction and equipment procurement projects. Project services can include product selection, procurement coordination, international logistics, installation, and after-sales support, depending on the agreed project scope and destination. Buyers can provide their country, hospital type, bed capacity, and project schedule to discuss suitable arrangements.",
  },
  {
    "name": "Can Medwish help me find medical equipment manufacturers in China?",
    "text": "Yes. Medwish connects overseas buyers with Chinese medical equipment manufacturers and brands across multiple product categories. When evaluating products, buyers should review the manufacturer's qualifications, model-specific technical documentation, applicable certifications, warranty terms, and destination-market compliance. Submit your preferred equipment categories or product specifications to explore sourcing options.",
  },
  {
    "name": "How do I start a hospital project procurement inquiry with Medwish?",
    "text": "You can start by providing your project country, hospital type, planned bed capacity, department list, estimated budget, and procurement timeline. If available, upload your equipment BOQ, architectural drawings, or existing supplier quotations. The more detailed your project information, the easier it is to discuss relevant equipment categories, procurement priorities, and quotation requirements.",
  },
] as any);
// seo
const seoObj = ref({} as any);
let schemaScript: HTMLScriptElement | null = null;
let keywordsMeta: HTMLMetaElement | null = null;
let descriptionMeta: HTMLMetaElement | null = null;
// 手动在 <title> 后插入/更新 meta 标签（vue-meta 生成的标签只能追加到 head 末尾）
const fnUpsertMeta = (name: string, content: string) => {
  // 先清理 head 中已存在的同名 meta（含其他页面泄漏的），保证全局只有一份
  document.head.querySelectorAll(`meta[name="${name}"]`).forEach((item) => item.remove());
  const el = document.createElement('meta');
  el.name = name;
  el.setAttribute('data-seo-manual', '1');
  el.content = content || '';
  const titleEl = document.head.querySelector('title');
  document.head.insertBefore(el, titleEl ? titleEl.nextSibling : document.head.firstChild);
  return el;
};
const fnGetSeoData = async () => {
  seoObj.value = {
    pageTittle: 'One-Stop Hospital Project Solutions Provider | Buy Medical Equipment List Online & Buy Hospital Furniture Platform',
    metaName: '',
    metaDescription: 'Medwish is a one-stop hospital project solutions provider connecting international healthcare buyers with medical equipment manufacturers and suppliers in China. Explore medical equipment, buy hospital furniture online, and source complete department packages through one platform. From equipment selection and procurement to international logistics, installation and after-sales support, Medwish helps simplify hospital projects worldwide. Submit your equipment list and request a quotation.',
    keyWords: 'one-stop hospital project solutions provider, buy medical equipment list online, buy hospital furniture platform',
  };
  //
  if(seoObj.value?.pageTittle) document.title = seoObj.value?.pageTittle;
  // keywords/description 手动插入到 <title> 后面，保证在 head 中位置靠前
  keywordsMeta?.remove();
  descriptionMeta?.remove();
  descriptionMeta = fnUpsertMeta('description', seoObj.value?.metaDescription);
  keywordsMeta = fnUpsertMeta('keywords', seoObj.value?.keyWords);
  // FAQ
  let faqSchemaList = faqList.value?.map(item => {
    return {
      "@type": "Question",
      "name": item?.name || '',
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item?.text || ''
      }
    }
  });
  // Schema
  const dynamicSchema: Record<string, any> = {
    "@context": "https://schema.org",
    "@graph": [
      // FAQ
      {
        "@type": "FAQPage",
        "mainEntity": faqSchemaList || [],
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

  // 手动触发插入Schema，放在 description meta 后面
  schemaScript?.remove();
  document.head.querySelectorAll('script[type="application/ld+json"][data-seo-manual]').forEach((item) => item.remove());
  schemaScript = document.createElement('script');
  schemaScript.type = 'application/ld+json';
  schemaScript.setAttribute('data-seo-manual', '1');
  schemaScript.textContent = JSON.stringify(dynamicSchema);
  document.head.insertBefore(schemaScript, descriptionMeta ? descriptionMeta.nextSibling : null);
}

//
onMounted(async () => {
  await fnGetSeoData();
  //
  fnGetAdvertisementObj();
  fnGetProductList(site.id == 1 ? 19 : 1); // city国家站点
  fnGetProductList(2);
  fnGetProductList(3);
  fnGetProductList(15);
  fnGetSolutionList();
  fnGetBrandList();
});
onUnmounted(() => {
  keywordsMeta?.remove();
  descriptionMeta?.remove();
  schemaScript?.remove();
  keywordsMeta = null;
  descriptionMeta = null;
  schemaScript = null;
});
// token - 刷新
watch(() => userStore.token, (val) => {
  if(val) {
    fnGetAdvertisementObj();
    fnGetProductList(site.id == 1 ? 19 : 1); // city国家站点
    fnGetProductList(2);
    fnGetProductList(3);
    fnGetProductList(15);
    fnGetSolutionList();
    fnGetBrandList();
  }
}, { deep: true });
</script>

<style scoped lang="scss">
.news-box {
  background: rgba(0,128,22,0.03);
  border-radius: 4px;
  margin-bottom: 44px;
  width: 100%;
  overflow: hidden;
  .news-cont {
    width: calc(100% + 36px);
    margin-left: -18px;
    box-sizing: border-box;
    padding: 0 12px;
    max-height: 484px;
    overflow: hidden;
  }
}
@media (max-width: $winW) {
  .news-box {
    background-color: transparent;
    box-sizing: border-box;
    padding: 0 0.14rem;
    margin-bottom: 0.21rem;
    .news-cont {
      width: 100%;
      margin: 0;
      padding: 0;
      min-height: 0;
    }
  }
}
//
.top-pc-box {
  background-color: #F4F7FB;
  padding: 25px 0 18px;
  .index-box {
    padding: 18px 20px;
  }
  .nav-left-box {
    float: left;
    width: 238px;
    height: 508px;
    position: relative;
    z-index: 9;
    .nav-title {
      font-weight: bold;
      font-size: 16px;
      color: #000000;
      line-height: 16px;
      text-align: left;
      padding: 13px 0;
      margin-left: -8px;
    }
    .nav-all-box-content {
      height: calc(100% - 42px);
    }
    .nav-all-box {
      height: 100%;
    }
    .nav-all-two-box {
      position: absolute;
      z-index: 99;
      left: 100%;
      top: -18px;
      width: 860px;
      background-color: #fff;
      box-sizing: border-box;
      padding: 10px 30px;
      height: 544px;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    }
  }
  .top-content-box {
    float: right;
    width: calc(100% - 252px);
    // width: 1078px;
    .bannar-top-box {
      float: left;
      width: calc(100% - 254px);
      // width: 824px;
    }
    .right-top-box {
      display: block !important;
      float: right;
      width: 240px;
      height: auto;
    }
  }
  .carousel-top {
    padding: 0;
    margin-bottom: 10px;
  }
  .type-box {
    width: calc(100% + 12px);
    margin-left: -6px;
    margin-bottom: 0 !important;
    .type-item {
      height: 108px;
      width: calc(25% - 12px);
      margin: 0 6px;
    }
  }
  .advertising-box {
    height: 335px;
    overflow: hidden;
    border-radius: 8px;
    margin-bottom: 12px;
  }
  .join-box {
    cursor: pointer;
    margin-top: 12px;
    height: 161px;
    overflow: hidden;
    border-radius: 8px;
    background: linear-gradient(90deg, RGBA(231, 249, 232, 1) 0%, RGBA(163, 251, 236, 1) 100%);
    text-align: right;
    position: relative;
    i.icon-bg {
      position: absolute;
      display: inline-block;
      width: 30%;
      height: 50%;
      right: 0;
      bottom: 0;
      font-size: 100px;
      color: #ADF1DD;
    }
    .join-btn-box {
      display: inline-flex;
      align-items: center;
      height: 22px;
      background-color: #6EDEB0;
      font-weight: 500;
      font-size: 12px;
      color: #008016;
      line-height: 22px;
      text-align: left;
      padding: 0 18px;
      border-bottom-left-radius: 20px;
      i {
        margin-left: 3px;
        font-size: 12px;
      }
    }
  }
  .members-box {
    box-sizing: border-box;
    padding-left: 18px;
    padding-top: 12px;
    font-size: 12px;
    color: #00A55D;
    line-height: 1.5;
    text-align: left;
    .members-title {
      display: flex;
      align-items: center;
      font-size: 20px;
      color: #008016;
      line-height: 24px;
      text-align: left;
      text-transform: capitalize;
      margin-bottom: 5px;
      i {
        font-size: 22px;
        line-height: 1;
        margin-right: 5px;
      }
    }
    p {
      box-sizing: border-box;
      padding-left: 30px;
      position: relative;
      &::before {
        content: "";
        position: absolute;
        top: 4.5px;
        left: 16px;
        width: 7px;
        height: 7px;
        border-radius: 50%;
        border: 1px solid #00A55D;
      }
    }
  }
}
@media (max-width: 1290px) {
  .top-pc-box {
    .nav-left-box {
      display: none;
    }
    .top-content-box {
      width: 100%;
    }
  }
}
//
.register-box {
  position: fixed;
  z-index: 1998;
  background: #000;
  bottom: calc(env(safe-area-inset-bottom) + 50px);
  left: 0;
  width: 100%;
  box-sizing: border-box;
  padding: 10px;
  padding-right: 109px;
  font-size: 12px;
  line-height: 20px;
  color: #fff;
  font-weight: 500;

  .van-icon {
    font-size: 16px;
    margin-right: 5px;
    transform: translateY(2px);
  }

  .btn-item {
    position: absolute;
    right: 14px;
    top: 10px;
    width: 96px;
    height: 20px;
    line-height: 20px;
    background: #F86339;
    font-size: 10px;
    color: #fff;
    text-align: center;
  }
}
//
.index-box {
  width: 1370px;
  margin: 0 auto;
  background-color: #fff;
}
@media (max-width: $winWS) {
  .index-box {
    width: 87%;
  }
}
@media (max-width: $winW) {
  .index-box {
    width: 100%;
  }
}

// 顶部导航
.carousel-top {
  box-sizing: border-box;
  padding: 12px 0;
  overflow: hidden;
}

@media (max-width: $winW) {
  .carousel-top {
    padding: 0;
  }
}

// 三大方式 - pc已适配 - 手机端适配
.type-box {
  width: calc(100% - 4px);
  margin: 0 auto;
  text-align: center;

  .type-item {
    float: left;
    width: calc((100% / 4) - 20px);
    margin: 0 10px;
    height: 88px;
    box-sizing: border-box;
    background: rgba(120, 192, 113, 0.2);
    border-radius: 4px;
    border: 1px solid rgba(120, 192, 113, 0.4);
    flex-direction: column;

    .img {
      width: 48px;
      height: 48px;
      overflow: hidden;
      img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
    }

    .text {
      width: 100%;
      font-weight: 500;
      font-size: 12px;
      color: var(--theme-green);
      line-height: 1.5;
      text-align: center;
    }
  }
}

@media (max-width: $winW) {
  .type-box {
    width: 100%;
    box-sizing: border-box;
    border-radius: 8px;
    padding: 0.21rem 0.14rem;
    margin-bottom: 0 !important;

    .type-item {
      width: calc((100% / 4) - 0.1rem);
      margin: 0 0.05rem;
      height: 1.29rem;

      .img {
        width: auto;
        height: 0.84rem;

        img {
          height: 100%;
          object-fit: contain;
        }
      }

      .text {
        font-size: 0.21rem;
        line-height: 0.35rem;
      }
    }
  }
}

// 小轮播 - pc已适配 - 手机端适配
.type-bot-box {
  width: calc(100% - 24px);
  margin: 0 auto;
}

@media (max-width: $winW) {
  .type-bot-box {
    width: 100%;
    box-sizing: border-box;
    padding: 0 0.21rem 0.21rem;
    margin: 0 !important;
  }
}

// 广告位 - pc已适配 - 手机端适配
.advertising-box {
  font-size: 0;
  width: 100%;
  height: auto;
  overflow: hidden;
  background: #F1F3F4;
  // border-radius: 8px;
  border-radius: 30px;

  img {
    width: 100%;
  }
}

@media (max-width: $winW) {
  .advertising-box {
    border-radius: 8px;
  }
}

// 二级分类轮播 - pc已适配 - 手机端适配
.nav-two-box {
  padding-left: 13px;
  text-align: left
}

@media (max-width: $winW) {
  .nav-two-box {
    padding: 0;
    margin-bottom: 0 !important;
  }
}

// 活动区 - pc已适配 - 手机端适配
.top-icon-box {
  position: absolute;
  top: 0;
  left: 0;
  background: #F9CF18;
  width: auto;
  flex-direction: column;

  .icon-img {
    width: 36px;
    height: auto;

    img {
      display: block;
      width: 100%;
    }
  }

  .text {
    box-sizing: border-box;
    padding: 0 5px;
    font-size: 12px;
    color: #000000;
    line-height: 15px;
    text-align: center;
  }
}

.activity-top-box {
  background: rgba(0, 128, 22, 0.10);
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 24px;
  padding-bottom: 10px;


  .activity-cont {
    text-align: left;
    padding-left: 6px;
    padding-right: 6px;
  }
}

:deep.activity-item {
  cursor: pointer;
  display: inline-block;
  vertical-align: top;
  width: 214px;
  height: 340px;
  margin: 0 6px;

  .img {
    position: relative;
    height: 290px;
    background: #FFFFFF;
    overflow: hidden;
    // &::after {
    //   content: "";
    //   position: absolute;
    //   top: 0;
    //   left: 0;
    //   right: 0;
    //   bottom: 0;
    //   border: 1px solid var(--theme-green);
    //   animation: div5Ani 3s infinite -1.5s linear;
    // }
  }
  // &:hover {
  //   .img {
  //     &::before {
  //       content: "";
  //       position: absolute;
  //       z-index: 3;
  //       top: 0;
  //       left: 0;
  //       right: 0;
  //       bottom: 0;
  //       border: 2px solid var(--theme-green);
  //       animation: div5Ani 3s infinite linear;
  //     }
  //   }
  // }
  &:hover {
    .img {
      img {
        transform: scale(1.1);
        -webkit-transform: scale(1.1);
        -moz-transform: scale(1.1);
        -ms-transform: scale(1.1);
        -o-transform: scale(1.1);
      }
    }
  }

  .text-box {
    box-sizing: border-box;
    padding: 0 8px;
    font-weight: bold;
    font-size: 24px;
    color: #F86339;
    line-height: 40px;
    text-align: left;

    &>span {
      font-size: 16px;
    }
  }
}

@media (max-width: $winWS) {
  .activity-top-box {
    .activity-cont {
      padding-left: 0.1rem;
      padding-right: 0.1rem;
    }
  }

  .activity-item {
    width: 2.6rem;
    height: auto;
    padding-bottom: 0.01rem;
    margin: 0 0.075rem;

    .img {
      height: 3.52rem;
    }
  }
}

@media (max-width: $winW) {
  .top-icon-box {
    .icon-img {
      width: 0.42rem;
    }

    .text {
      padding: 0 0.03rem;
      font-size: 0.18rem;
      line-height: 1.6;
    }
  }

  .activity-top-box {
    width: 7.22rem;
    margin: 0 auto;
    overflow: hidden;
    margin-bottom: 0.21rem;
    padding-bottom: 0.18rem;

    .activity-cont {
      padding-left: 0.035rem;
      padding-right: 0;
    }
  }

  .activity-item {
    width: 1.6rem;
    height: auto;
    overflow: hidden;
    margin: 0 0.035rem;
    padding-bottom: 0.06rem;

    .img {
      height: 2.16rem;
    }

    .text-box {
      padding: 0;
      font-size: 0.3rem;
      line-height: 2;

      &>span {
        font-size: 0.22rem;
      }
    }
  }
}

// 活动区布局二 - pc已适配 - 手机端适配
.activity-bot-box {
  float: left;
  // background: linear-gradient(180deg, rgba(120, 192, 113, 0.3) 0%, rgba(120, 192, 113, 0.1) 100%);
  background: rgba(0, 128, 22, 0.10);
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 24px;
  padding-bottom: 12px;

  &.activity-right-box {
    float: right;
    // background: linear-gradient(180deg, rgba(24, 144, 255, 0.2) 0%, rgba(24, 144, 255, 0.1) 100%);
  }

  &.activity-left-box,
  &.activity-right-box {
    width: 678px;
  }

  .activity-cont {
    padding: 0 6px;
  }
}

.activity-item.activity-two-item {
  width: 210px;
  height: auto;
}

.top-icon-box.top-icon-two-box {
  width: 52px;
  height: 24px;
  background: var(--theme-green);

  .text {
    font-weight: 500;
    font-size: 12px;
    color: #FFFFFF;
    line-height: 24px;
    text-align: center;
  }
}

@media (max-width: $winWS) {
  .activity-bot-box {
    padding-bottom: 10px;
    .activity-cont {
      padding: 0 0.075rem;
    }
    &.activity-left-box,
    &.activity-right-box {
      width: 8.25rem;
    }
  }

  .activity-item.activity-two-item {
    width: 2.55rem;
    height: auto;
    padding-bottom: 0.01rem;
  }
}

@media (max-width: $winW) {
  .activity-bot-box {
    margin-left: 0.14rem;
    border-radius: 8px;
    margin-bottom: 0.21rem;
    padding-bottom: 0.07rem;
    &.activity-left-box,
    &.activity-right-box {
      width: calc(50% - 0.21rem) !important;
    }
    &.activity-right-box {
      margin-left: 0;
      margin-right: 0.14rem;
    }

    .activity-cont {
      width: 3.55rem;
      // height: 2.82rem;
      height: auto;
      overflow: hidden;
      padding: 0 0.025rem;
    }
  }

  .activity-item.activity-two-item {
    width: 1.67rem;
    height: auto;
    overflow: hidden;
    padding-bottom: 0.06rem;
  }

  .top-icon-box.top-icon-two-box {
    width: auto;
    height: auto;
    box-sizing: border-box;
    padding: 0 0.05rem;

    .text {
      font-size: 0.18rem;
      line-height: 1.6;
    }
  }
}

// 产品 - pc已适配 - 手机端适配
.product-box {
  box-sizing: border-box;
  padding: 15px 0 34px 0;
  position: relative;
  background: linear-gradient(180deg, rgba(120, 192, 113, 0.3) 0%, rgba(120, 192, 113, 0) 100%);
  &>div {
    position: relative;
    z-index: 9;
  }

  .product-cont {
    box-sizing: border-box;
    padding-top: 10px;
    padding-left: 7px;
  }
}

@media (max-width: $winWS) {
  .product-box {
    .product-cont {
      padding-left: 0.1rem;
    }
  }
}

@media (max-width: $winW) {
  .product-box {
    padding: 0 0.14rem;

    &::before {
      height: 200px;
    }

    .title {
      height: 1.4rem;
      color: #000;
      font-size: 0.38rem;
      line-height: 1.4rem;
      text-align: center;
      margin-bottom: 0;
      padding-left: 0;
    }

    .product-cont {
      padding: 0;
      padding-bottom: 0.3rem;
    }
  }
}

// solution
.solution-box {
  // padding-bottom: 24px;
  .solution-title {
    padding-top: 10px;
    font-weight: 500;
    font-size: 24px;
    color: #008016;
    line-height: 1.2;
    text-align: left;
    text-transform: capitalize;
    padding-left: 13px;
    margin-bottom: 10px;
    position: relative;
  }
}
@media (max-width: $winW) {
  .solution-box {
    background: rgba(0, 128, 22, 0.03);
    border-radius: 8px;
    width: calc(100% - 0.28rem);
    margin: 0 auto;
    padding-top: 0.1rem;
    padding-bottom: 0.21rem;
    // margin-bottom: 0.21rem;
    .solution-title {
      font-size: 0.32rem;
      line-height: 1.25;
      text-align: center;
      text-transform: uppercase;
      margin-bottom: 0.28rem;
    }
    .index-title-box {
      padding-top: 0;
      padding-bottom: 0;
    }
  }
}
</style>
<style scoped lang="scss">
.nav-all-li {
  position: relative;
  box-sizing: border-box;
  padding: 0 30px 0 10px;
  font-size: 14px;
  line-height: 38px;
  text-align: left;
  color: rgba(34, 34, 34, 1);
  .icon-right {
    position: absolute;
    top: 12px;
    right: 10px;
    font-size: 14px;
  }
  // &.active {
  //   background-color: var(--theme-green);
  //   color: #fff;
  //   box-shadow: 0px 4 4px 0px rgba(200,212,228,0.8);
  //   border-radius: 4px 0px 0px 4px;
  // }
  // &:hover {
  //   background-color: rgba(229, 229, 229, 1);
  // }
}
.nav-right-li {
  width: 100%;
  padding-bottom: 10px;
  text-align: center;
  .nav-right-li-title {
    font-size: 16px;
    line-height: 1.6;
    font-weight: bold;
    color: var(--theme-green);
    margin-bottom: 20px;
    text-align: left;
  }
  .nav-right-li-item {
    float: left;
    width: 132px;
    height: auto;
    .img {
      margin: 0 auto;
      width: 82px;
      height: 82px;
      border-radius: 50%;
      overflow: hidden;
      img {
        display: block;
        width: 100%;
      }
    }
    .text-box {
      height: 44px;
      font-size: 14px;
      line-height: 22px;
      overflow: hidden;
      box-sizing: border-box;
      padding: 0 5px;
      word-break: break-word;
    }
    &:hover {
      .img {
        transform: scale(1.1);
        box-shadow: 0 0 5px rgba(0, 0, 0, 0.3);
      }
    }
  }
}
//
.nav-all-two-box {
  display: none;
}
.nav-all-box-content:hover {
  .nav-all-two-box {
    display: block;
  }
  .nav-all-li.active {
    background-color: var(--theme-green);
    color: #fff;
    box-shadow: 0px 4px 4px 0px rgba(200,212,228,0.8);
    border-radius: 4px 0px 0px 4px;
  }
}
.margin-bot {
  margin-bottom: 12px !important;
}
.margin-top {
  margin-top: 0.21rem !important;
}
</style>
<style scoped lang="scss">
// 跳转供应商
.pc-gys-cont {
  .gys-box {
    margin-bottom: 50px;
    background-color: #e8f5e9;
    padding: 30px 30px 30px 50px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-radius: 4px;
    width: 100%;
    box-sizing: border-box;
    .btn-gys {
      background-color: #2e7d32; /* 深绿色按钮背景 */
      color: white;
      border: none;
      border-radius: 20px;
      padding: 10px 30px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
    }
  }
}
.wrap-gys-cont {
  .gys-box {
    background-color: #e8f5e9;
    padding: 20px 20px;
    border-radius: 4px;
    width: 100%;
    box-sizing: border-box;
    .btn-gys {
      margin-top: 12px;
      background-color: #2e7d32; /* 深绿色按钮背景 */
      color: white;
      border: none;
      border-radius: 20px;
      padding: 10px 30px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
    }
  }
}
</style>
