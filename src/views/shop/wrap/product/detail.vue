<template>
  <div class="article product-detail" :class="{ 'haveToken': userStore?.token }">
    <template v-if="productShowFlag == 'true'">
      <div style="padding: 0 0.42rem;">
        <crumbsView
          v-if="route?.query?.crumbs || crumbsAncestors"
          :crumbsStr="route?.query?.crumbs || crumbsAncestors || ''"
          :detailTitStr="productDetailObj?.productModel || productDetailObj?.productName || route?.query?.titleStr"
        ></crumbsView>
        <SwiperImg :bannerList="productDetailObj?.productMediumInfoList"></SwiperImg>
        <div class="article-desc">
          {{ productDetailObj?.productName }}
          <el-tag v-if="productDetailObj?.isPrivate == '1'" type="success" effect="dark" size="small" round style="margin-left: 3px;">
            private
          </el-tag>
        </div>
        <template v-if="productDetailObj?.isForeignBrand == 1">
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
            <button class="consult-btn-el" @click.stop="router.push('/contact-us')">
              <span style="font-size: 16px;">
                <van-icon name="phone-o" />
              </span>
              Consult Immediately
            </button>
          </div>
        </template>
        <template v-else>
          <!-- 积分 - 钱 -->
          <template v-if="route?.query?.pointexchangeFlag">
            <div class="article-price notranslate" v-if="productDetailObj?.activityPrice">
              POINTS
              {{ 
                proxy?.fnComCurrency(productDetailObj?.activityPrice).divide(5).format({ 
                  symbol: '', // 不显示单位
                  precision: 0, // 保留两位小数
                  formatWithSymbol: false, // 不显示货币符号
                  decimal: '.', // 小数点
                  thousand: ',' // 千位分隔符
                })
              }}
            </div>
          </template>
          <template v-else>
            <!-- 注意409价格 -->
            <!-- 价格横线 -->
            <div
              class="orign-price notranslate"
              v-show="!(productDetailObj?.activityVo?.id == 17 || productDetailObj?.activityVo?.id == 18)"
              v-if="productDetailObj?.productPrice"
            >
              {{ productDetailObj?.productPrice ? proxy?.fnComCurrency(productDetailObj?.productPrice).divide(100).format() : '0' }}
            </div>
            <!-- 注意409价格 -->
            <div class="article-price notranslate" v-if="productDetailObj?.activityPrice">
              USD {{ productDetailObj?.activityPrice ? proxy?.fnComCurrency(productDetailObj?.activityPrice).divide(100).format() : '0' }}
              <span class="unit">/{{ $t('product.setStr') }}</span>
              <div class="article-save">
                {{ $t('product.saveStr') }}:
                <span
                  class="save-price notranslate"
                  >{{ productDetailObj?.savePrice ? proxy?.fnComCurrency(productDetailObj?.savePrice).divide(100).format() : '0' }}</span
                >
              </div>
              <div class="sold">{{ $t('product.soldStr') }}: {{ productDetailObj?.sold || 0 }}</div>
            </div>
          </template>
          <!-- 起售量和批发信息 -->
          <!-- 积分 - 钱 -->
          <template v-if="route?.query?.pointexchangeFlag">
            <div class="new-price-box" v-if="userStore?.token">
              <div class="min-count">Min.Order {{ productDetailObj?.leastNum || 1 }} set</div>
              <div
                class="price-btn"
                @click="batchPriceShow = !batchPriceShow"
                v-if="productDetailObj?.productQuantityPriceVoList && productDetailObj?.productQuantityPriceVoList.length > 0"
              >
                Quantity Price
              </div>
              <div
                class="batch-price-box"
                v-show="batchPriceShow"
                v-if="productDetailObj?.productQuantityPriceVoList && productDetailObj?.productQuantityPriceVoList.length > 0"
              >
                <div class="batch-price-title">Our quantity disocunts:</div>
                <div class="batch-price-item title-box">
                  <div class="left-text">quantity</div>
                  <div class="right-text">points</div>
                </div>
                <div class="batch-price-item" v-for="item in productDetailObj?.productQuantityPriceVoList || []" :key="item?.id">
                  <div class="left-text">{{ item?.quantity }}+</div>
                  <div class="right-text notranslate" v-if="item?.discountUnitPrice">
                    {{ 
                      proxy?.fnComCurrency(item?.discountUnitPrice).divide(5).format({ 
                        symbol: '', // 不显示单位
                        precision: 0, // 保留两位小数
                        formatWithSymbol: false, // 不显示货币符号
                        decimal: '.', // 小数点
                        thousand: ',' // 千位分隔符
                      })
                    }}
                  </div>
                </div>
              </div>
            </div>
          </template>
          <template v-else>
            <div class="new-price-box" v-if="userStore?.token">
              <div class="min-count">Min.Order {{ productDetailObj?.leastNum || 1 }} set</div>
              <div
                class="price-btn"
                @click="batchPriceShow = !batchPriceShow"
                v-if="productDetailObj?.productQuantityPriceVoList && productDetailObj?.productQuantityPriceVoList.length > 0"
              >
                Quantity Price
              </div>
              <div
                class="batch-price-box"
                v-show="batchPriceShow"
                v-if="productDetailObj?.productQuantityPriceVoList && productDetailObj?.productQuantityPriceVoList.length > 0"
              >
                <div class="batch-price-title">Our quantity disocunts:</div>
                <div class="batch-price-item title-box">
                  <div class="left-text">quantity</div>
                  <div class="right-text">unit price</div>
                </div>
                <div class="batch-price-item" v-for="item in productDetailObj?.productQuantityPriceVoList || []" :key="item?.id">
                  <div class="left-text">{{ item?.quantity }}+</div>
                  <div class="right-text notranslate">
                    {{ item?.discountUnitPrice ? proxy?.fnComCurrency(item?.discountUnitPrice).divide(100).format() : '0' }}
                  </div>
                </div>
              </div>
            </div>
          </template>
          <!-- 售后信息 -->
          <div class="article-tip" v-if="productDetailObj?.warrantyInfo">
            <div class="tip-li" v-for="(item, index) in productDetailObj?.warrantyInfo?.split('^&^')" :key="index">
              <img src="@/assets/images/wrap/img/icon_tip1.png" alt="" />
              <span>{{ item }}</span>
            </div>
          </div>
          <!-- 其他信息 -->
          <div class="other-info-box" style="margin-top: 0.13rem;">
            <div class="other-info-item" v-if="productDetailObj?.size">
              <span class="other-info-tite">Product Size:</span>
              <span>{{ productDetailObj?.size }}</span>
            </div>
            <div class="other-info-item" v-if="productDetailObj?.packingSize">
              <span class="other-info-tite">Packing Size:</span>
              <span>{{ productDetailObj?.packingSize }}</span>
            </div>
            <div class="other-info-item" v-if="productDetailObj?.port">
              <span class="other-info-tite">Port:</span>
              <span>{{ productDetailObj?.port }}</span>
            </div>
          </div>
          <!-- 选配 -->
          <!-- 积分 - 钱 -->
          <div
            class="space-between-two-box com-vanform-box form-box"
            v-if="productDetailObj?.productSelectionKeyVOList && productDetailObj?.productSelectionKeyVOList.length > 0"
          >
            <div class="space-between-two-item" v-for="(item, index) in productDetailObj?.productSelectionKeyVOList || []" :key="index">
              <van-field
                v-model="item.selectionValueStr"
                :formatter="(val) => val || 'Without'"
                right-icon="arrow"
                readonly
                name="id"
                :label="item?.selectionKey"
                placeholder=" "
                :rules="[{ required: true, message: $t('common.selectHint') }]"
                @click="showSelectionObj = { ...item, indexes: index }; showSelectionKey++; showSelectionPicker = true"
              />
            </div>
            <van-popup v-model:show="showSelectionPicker" :key="showSelectionKey" position="bottom">
              <!-- :columns-field-names="{ text: 'selectionValue'  }" -->
              <van-picker
                :confirm-button-text="$t('common.pickerConfirmBtnText')"
                :cancel-button-text="$t('common.pickerCancelBtnText')"
                :columns="[ { selectionValue: 'Without' }, ...(showSelectionObj?.productSelectionVoList || []) ]"
                @confirm="onSelectionConfirm"
                @cancel="showSelectionPicker = false"
              >
                <template #option="option">
                  {{ option?.selectionValue }}
                  <template v-if="route?.query?.pointexchangeFlag && userStore?.token && option?.selectionDiscountPrice">
                    {{
                    proxy?.fnComCurrency(option?.selectionDiscountPrice).divide(5).format({ 
                      symbol: '', // 不显示单位
                      precision: 0, // 保留两位小数
                      formatWithSymbol: false, // 不显示货币符号
                      decimal: '.', // 小数点
                      thousand: ',' // 千位分隔符
                    })
                    }}
                  </template>
                  <template v-if="!route?.query?.pointexchangeFlag">
                    {{ (userStore?.token && option?.selectionDiscountPrice) ? `(${ proxy?.fnComCurrency(option?.selectionDiscountPrice).divide(100).format() })` : '' }}
                  </template>
                </template>
              </van-picker>
            </van-popup>
          </div>
          <!-- 证书和产品说明资料 -->
          <div
            class="file-info-box"
            v-if="(productDetailObj?.colorPages && productDetailObj?.colorPages.length > 0) || (productDetailObj?.brochure && productDetailObj?.brochure.length > 0) || (productDetailObj?.certificate && productDetailObj?.certificate.length > 0)"
          >
            <!-- 产品彩页 -->
            <div class="file-info-item">
              <div
                class="file-item red"
                v-for="(item, index) in productDetailObj?.colorPages || []"
                :key="index"
                @click="() => {
                  trackProductUploadClick(productDetailObj?.id || '', 'colorPages', item?.fileUrl || item?.url || ''); // 埋点 - 产品详情中的文件点击
                  fnGoUrl(item?.fileUrl || item?.url);
                }"
              >
                <svg-icon icon-class="pdf1" />
                {{ 'E-catalogue' }}
                {{ (productDetailObj?.colorPages && productDetailObj?.colorPages.length > 1) ? '-' + (parseFloat(index + '') + 1) : '' }}
              </div>
            </div>
            <!-- 产品资料 -->
            <div class="file-info-item">
              <div
                class="file-item red"
                v-for="(item, index) in productDetailObj?.brochure || []"
                :key="index"
                @click="() => {
                  trackProductUploadClick(productDetailObj?.id || '', 'brochure', item?.fileUrl || item?.url || ''); // 埋点 - 产品详情中的文件点击
                  fnGoUrl(item?.fileUrl || item?.url);
                }"
              >
                <svg-icon icon-class="pdf1" />
                {{ 'Operation Manual' }}
                {{ (productDetailObj?.brochure && productDetailObj?.brochure.length > 1) ? '-' + (parseFloat(index + '') + 1) : '' }}
              </div>
            </div>
            <!-- 证书 -->
            <div class="file-info-item">
              <div
                class="file-item"
                v-for="(item, index) in productDetailObj?.certificate || []"
                :key="index"
                @click="() => {
                  trackProductUploadClick(productDetailObj?.id || '', 'certificate', item?.fileUrl || item?.url || ''); // 埋点 - 产品详情中的文件点击
                  fnGoUrl(item?.fileUrl || item?.url);
                }"
              >
                <i class="icon-shop icon-shop-certificate"></i>
                {{ 'Certificate' }}
                {{ (productDetailObj?.certificate && productDetailObj?.certificate.length > 1) ? '-' + (parseFloat(index + '') + 1) : '' }}
              </div>
            </div>
          </div>
        </template>
        <el-divider style="margin: 0.33rem auto;" />
        <div class="tab-box" v-if="!(productDetailObj?.isForeignBrand == 1)">
          <div class="tab-item" :class="{ 'active': scoreActive == 0 }" @click="scoreActive = 0">Description</div>
          <div class="tab-item" :class="{ 'active': scoreActive == 1 }" @click="scoreActive = 1">Reviews</div>
        </div>
        <div class="tab-content" v-show="scoreActive == 0">
          <template v-if="productDetailObj?.isForeignBrand == 1">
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
          </template>
          <template v-else>
            <!-- 型号-品牌-原产地 -->
            <div class="other-info-box" style="margin-bottom: 0.15rem;">
              <div class="other-info-item" style="color: #000; display: inline-block; margin-right: 20px;" v-if="productDetailObj?.productModel">
                <span class="other-info-tite">Model:</span>
                <span>{{ productDetailObj?.productModel }}</span>
              </div>
              <div class="other-info-item" style="color: #000; display: inline-block; margin-right: 20px;" v-if="productDetailObj?.brand">
                <span class="other-info-tite">Brand:</span>
                <span>{{ productDetailObj?.brand }}</span>
              </div>
              <div class="other-info-item" style="color: #000; display: inline-block; margin-right: 20px;" v-if="productDetailObj?.countryOfOrigin">
                <span class="other-info-tite">Country of origin:</span>
                <span>{{ productDetailObj?.countryOfOrigin }}</span>
              </div>
            </div>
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
            <!-- 购买理由 -->
            <div class="article-info">
              <div class="main-title">Reason To Buy</div>
              <div class="com-stats-box" v-if="productDetailObj?.purchaseReason">
                <div class="clearfix stats-item" v-for="(item, index) in productDetailObj?.purchaseReason?.split('^&^')" :key="index">
                  <!-- <span></span> -->
                  {{ item }}
                </div>
              </div>
            </div>
            <!-- 技术参数 -->
            <div class="article-info">
              <div class="main-title">Parameters</div>
              <div class="com-stats-box" v-if="productDetailObj?.size">
                <div class="clearfix stats-item">
                  <span>Product Size:</span>
                  {{ productDetailObj?.size }}
                </div>
              </div>
              <div class="com-stats-box" v-if="productDetailObj?.material">
                <div class="clearfix stats-item">
                  <span>Materials:</span>
                  {{ productDetailObj?.material }}
                </div>
              </div>
              <div class="com-stats-box" v-if="productDetailObj?.countryOfOrigin">
                <div class="clearfix stats-item">
                  <span>Country of origin:</span>
                  {{ productDetailObj?.countryOfOrigin }}
                </div>
              </div>
              <div class="com-stats-box" v-if="productDetailObj?.productAttrTpInfoList && productDetailObj?.productAttrTpInfoList.length > 0">
                <div class="clearfix stats-item" v-for="item in productDetailObj?.productAttrTpInfoList || []" :key="item?.id">
                  <span>{{ item?.attrKey }}:</span>
                  {{ item?.attrValue }}
                </div>
              </div>
            </div>
            <!-- 包装说明 -->
            <div class="article-info">
              <div class="main-title">Packing Desrciption</div>
              <div class="com-stats-box" v-if="productDetailObj?.productAttrPiInfoList && productDetailObj?.productAttrPiInfoList.length > 0">
                <div class="clearfix stats-item" v-for="item in productDetailObj?.productAttrPiInfoList || []" :key="item?.id">
                  <span>{{ item?.attrKey }}:</span>
                  {{ item?.attrValue }}
                </div>
              </div>
              <div class="com-stats-box" v-if="productDetailObj?.packingSize">
                <div class="clearfix stats-item">
                  <span>Packing Size:</span>
                  {{ productDetailObj?.packingSize }}
                </div>
              </div>
              <div class="com-stats-box" v-if="productDetailObj?.packingWay">
                <div class="clearfix stats-item">
                  <span>Package:</span>
                  {{ productDetailObj?.packingWay }}
                </div>
              </div>
            </div>
            <!-- 其他服务 -->
            <div class="article-info">
              <div class="main-title">Other Services</div>
              <div class="com-stats-box" v-if="productDetailObj?.otherServices">
                <div class="clearfix stats-item" v-for="(item, index) in productDetailObj?.otherServices?.split('^&^')" :key="index">
                  <!-- <span></span> -->
                  {{ item }}
                </div>
              </div>
            </div>
          </template>
          <!-- FAQ -->
          <div class="article-info">
            <div class="main-title">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                data-lucide="message-circle-question"
                aria-hidden="true"
              >
                <path
                  d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"
                ></path>
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                <path d="M12 17h.01"></path>
              </svg>
              Frequently Asked Questions
            </div>
            <div class="com-stats-box">
              <div class="faq-collapse-box" v-for="(item, index) in faqList" :key="index">
                <el-collapse style="width: 100%;">
                  <el-collapse-item :title="item?.name" :name="index">
                    {{ item?.text || '' }}
                  </el-collapse-item>
                </el-collapse>
              </div>
            </div>
          </div>
        </div>
        <div class="clearfix tab-content score-cont-box" v-show="scoreActive == 1">
          <div class="title-box">Customer Review</div>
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
              <div class="right-item-title">{{ item?.name || '' }}</div>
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
        <el-empty description="This product has been taken off the shelves!" />
      </div>
    </template>
    <!-- 推荐商品 -->
    <div class="product-box">
      <div class="title">{{ $t('product.recommendText') }}</div>
      <div class="clearfix product-cont">
        <ProductListView :token="userStore.token" :productDetail="true" :productDetailId="routeQueryId"></ProductListView>
      </div>
    </div>
  </div>
  <template v-if="productDetailObj?.isForeignBrand == 1">
    <div class="footer" v-if="userStore?.token">
      <div class="footer-top" style="margin-bottom: 0;">
        <div style="width: 100%;" class="footer-top-colect" :class="{ 'active': collectFlag }" @click="fnCollectFlagChange(routeQueryId)">
          <img v-if="collectFlag" src="@/assets/images/wrap/img/product_icon_like@2x.png" />
          <img v-else src="@/assets/images/wrap/img/icon_collect.png" />
          <span>{{ $t('product.wishlistStr') }}</span>
        </div>
      </div>
    </div>
  </template>
  <template v-else>
    <div class="footer" v-if="userStore?.token && activityPriceTotal">
      <div class="footer-top">
        <div class="footer-stepper-box">
          <van-stepper v-model="stepNum" integer :min="productDetailObj?.leastNum || 1" :max="countMax" />
        </div>
        <div class="footer-top-colect" :class="{ 'active': collectFlag }" @click="fnCollectFlagChange(routeQueryId)">
          <img v-if="collectFlag" src="@/assets/images/wrap/img/product_icon_like@2x.png" />
          <img v-else src="@/assets/images/wrap/img/icon_collect.png" />
          <span>{{ $t('product.wishlistStr') }}</span>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="price-box">
          <div class="text-uniline">
            <span>{{ $t('common.totalFooterStr') }}:</span>
            <span class="price notranslate">{{ activityPriceTotal ? proxy?.fnComCurrency(activityPriceTotal).divide(100).format() : '0' }}</span>
          </div>
          <div class="text-uniline save">
            {{ $t('common.saveFooterStr') }}:
            <span class="notranslate">{{ savePriceTotal ? proxy?.fnComCurrency(savePriceTotal).divide(100).format() : '0' }}</span>
          </div>
        </div>
        <!-- 积分 - 钱 -->
        <!-- 秒杀判断 -->
        <template v-if="productDetailObj?.activityVo?.activityAttr == 4">
          <template v-if="userStore?.token">
            <div class="btn-right" v-if="status === 'plan'">
              <span class="pay-btn">Wait a moment</span>
            </div>
            <div class="btn-right" v-else-if="status === 'pre'">
              <span class="pay-btn">
                <span>Countdown: </span>
                <span>{{ timeObj.h }}</span>
                <span>:</span>
                <span>{{ timeObj.m }}</span>
                <span>:</span>
                <span>{{ timeObj.s }}</span>
              </span>
            </div>
            <div class="btn-right" v-else-if="status === 'on'">
              <span class="pay-btn" @click="fnSettlement">{{ $t('product.checkFooterStr') }}</span>
            </div>
            <div class="btn-right" v-else>
              <span class="pay-btn" style="opacity: 0.6;">Sold out</span>
            </div>
          </template>
        </template>
        <template v-else>
          <div class="btn-right">
            <template v-if="route?.query?.pointexchangeFlag">
              <!-- 到订单结算页 -->
              <span class="pay-btn" @click="fnSettlement('pointexchangeFlag')">{{ $t('product.checkFooterStr') }}</span>
            </template>
            <template v-else>
              <!-- 在购物车加，但不跳转至购物车 -->
              <span class="add-btn" @click="fnAddShopCart">{{ $t('product.cartFooterStr') }}</span>
              <!-- 到订单结算页 -->
              <span class="pay-btn" @click="fnSettlement">{{ $t('product.checkFooterStr') }}</span>
            </template>
          </div>
        </template>
      </div>
    </div>
    <div class="btn-box footer quotation-box" v-else-if="userStore?.token">
      <van-button class="com-van-btn round-four" style="width: 100%;" type="primary" size="normal" @click.stop="fnQuotation(productDetailObj)">
        {{ $t("common.quotationStr") }}
      </van-button>
    </div>
    <div class="btn-box footer quotation-box" v-else>
      <van-button
        class="com-van-btn round-four"
        style="width: calc(50% - 6px); padding: 0; margin-right: 12px;"
        type="primary"
        size="normal"
        @click.stop="router.push('/login')"
      >
        {{ $t("common.loginToViewThePriceStr") }}
      </van-button>
      <van-button
        class="com-van-btn round-four"
        style="width: calc(50% - 6px); padding: 0;"
        type="primary"
        size="normal"
        plain
        @click.stop="fnQuotation(productDetailObj)"
      >
        {{ $t("common.quotationStr") }}
      </van-button>
    </div>
  </template>
</template>

<script setup lang="ts">
import moment from "moment";
import { Toast } from "vant";
import { useI18n } from 'vue-i18n';
import { useMeta } from 'vue-meta';
import { trackProductUploadClick, trackCartAddClick } from '@/utils/track';
import { removeEmptyValues } from '@/utils/index';
import productObj from "@/api/product.json";
import { getCurrentInstance } from 'vue';
import { scoreTypeObj } from '@/api/types';
import { getSeoProduct, getProductDetail, getCollectProductInfo, changeCollectProduct, changeShoppingCart, getProductPrice, getNavParentId } from '@/api/shop/common';
import crumbsView from "@/views/common/crumbs.vue";
import SwiperImg from "./swiperImg.vue";
import ProductListView from "../../../index/list.vue"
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
  //   className: 'hierarchy',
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
        time: moment(getRandomTime()).format("YYYY-MM-DD HH:mm:ss")
      });
      scoreArrStart.push({
        name: getCharacter('upper') + getCharacter('lower') + '***' + getCharacter('lower'),
        time: moment(getRandomTime()).format("YYYY-MM-DD HH:mm:ss")
      });
      scoreArrStart.push({
        name: getCharacter('upper') + getCharacter('lower') + '***' + getCharacter('lower'),
        time: moment(getRandomTime()).format("YYYY-MM-DD HH:mm:ss")
      });
      scoreArr.value = scoreArrStart.sort(dateData('time', false));
      //
    } else {
      productShowFlag.value = 'err';
      productShowFlag.value = 'outage';
    }
  }).catch(() => {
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
    className: 'hierarchy',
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
  }).catch(() => {
    Toast.clear();
  })
}
// 选配
const selectionArr = ref<Array<any>>([]);
const showSelectionPicker = ref(false);
const showSelectionKey = ref(0 as number);
const showSelectionObj = ref({} as any);
const onSelectionConfirm = (value, index) => {
  selectionArr.value[showSelectionObj.value?.indexes] = value || {};
  productDetailObj.value.productSelectionKeyVOList[showSelectionObj.value?.indexes].selectionValue = value.selectionValue || '';
  productDetailObj.value.productSelectionKeyVOList[showSelectionObj.value?.indexes].selectionValueStr = (value?.selectionValue || '') + '' + ((userStore?.token && value?.selectionDiscountPrice) ? `(${ instance?.appContext.config.globalProperties.fnComCurrency(value?.selectionDiscountPrice).divide(100).format() })` : '');
  showSelectionPicker.value = false;
}
watch(selectionArr, (val) => {
  if(userStore?.token) fnGetProductPrice(stepNum.value);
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
    className: 'hierarchy',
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
  trackCartAddClick(parseFloat(routeQueryId.value + ''), '1', stepNum.value, productSelectionIdsArr.join(',')); // 埋点 - 加入购物车
  changeShoppingCart({
    productId: routeQueryId.value,
    count: stepNum.value,
    flag: '1',
    productSelectionIds: productSelectionIdsArr.join(',')
  }).then(() => {
    Toast.clear();
    Toast({
      className: 'hierarchy',
      type: 'success',
      message: t('common.successOperation')
    });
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
      Toast({
        className: 'hierarchy',
        message: 'Insufficient points!'
      });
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
watch(route, (val: any) => {
  if(val?.name?.split('-')[0] == '/productDetail') {
    scoreActive.value = 0;
    fnGetProductDetail(routeQueryId.value);
    if(userStore?.token) {
      fnGetCollectProductInfo(routeQueryId.value);
      fnGetProductPrice(stepNum.value);
    }
  }
})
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
  var start = new Date('2024-08-01T00:00:00').getTime(); // 任意的开始日期
  var end = new Date().getTime(); // 当前的日期和时间
  var range = end - start; // 开始日期和当前日期的时间差
  var rand = start + Math.random() * range; // 在这个范围内生成一个随机数
  return new Date(rand); // 把随机数转换成日期格式
}
// 跳转
const fnGoUrl = (url) => {
  if (url) window.open(url, '_blank')
}
// FAQ
const faqList = ref([
  {
    "name": "What international quality certifications do the medical devices on this platform hold?",
    "text": "The medical equipment we provide meets international medical standards, including CE and ISO certifications. Depending on the specific product, FDA clearance, Mexico's COFEPRIS, and Colombia's INVIMA certifications are also available. Please refer to the 'Specifications' tab to view the exact certification details for this specific model."
  },
  {
    "name": "What is the warranty period and after-sales support policy for this equipment?",
    "text": "Yes, we provide a standard 12-18 month warranty for all main medical devices starting from the date of delivery. During this period, we offer free replacement parts for non-human damage. Lifetime online technical support and video troubleshooting guides are also provided."
  },
  {
    "name": "Do you offer global shipping and assist with customs clearance for medical equipment?",
    "text": "We support global shipping via sea freight, air freight, and international express (e.g., DHL, FedEx). Delivery times typically range from 7 to 30 days depending on the destination and shipping method. We provide all necessary commercial invoices, packing lists, and origin certificates to assist your local customs clearance process."
  },
  {
    "name": "Is there a discount for bulk hospital procurement or B2B wholesale orders?",
    "text": "Yes, we offer tiered pricing discounts for bulk hospital procurement and long-term distributor partnerships. For orders exceeding our standard MOQ (Minimum Order Quantity), please contact our sales team directly for a customized quotation and project support."
  },
  {
    "name": "How do you handle the installation, training, and after-sales service for your medical equipment?",
    "text": "For standard equipment, we provide detailed English user manuals and step-by-step installation videos. For complex systems (e.g., imaging or surgical equipment), we offer free live remote training sessions hosted by our technical engineers. If needed, you can schedule paid on-site services with our local engineers, as we have contracted after-sales professionals in over 150 countries. For specific large-scale hospital and smart operating room projects, we can also arrange for our Chinese engineers to provide on-site installation and training."
  }
] as any);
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
  await getSeoProduct(id).then(async res => {
    let detailData = await getProductDetail(id);
    seoObj.value = {
      ...res?.data,
      pageTittle: res?.data?.pageTittle || '',
      metaName: res?.data?.metaName || '',
      metaDescription: res?.data?.metaDescription || '',
      keyWords: res?.data?.keyWords || '',
    };
    //
    if(seoObj.value?.pageTittle) meta.title = seoObj.value?.pageTittle + ' | Medwish.com';
    meta.meta = [
      { name: 'keywords', content: seoObj.value?.keyWords },
      { name: 'description', content: seoObj.value?.metaDescription }
    ];
    // Schema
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
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "5",
            "reviewCount": "3",
            "ratingCount": "3"
          },
          "offers": {
            "@type": "Offer",
            "url": window.location.href,
            "priceCurrency": "USD",
            "price": ((parseFloat(detailData?.data?.productPrice) || 0) / 100).toFixed(2),
            "availability": "https://schema.org/InStock",
          },
        },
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

    // 手动触发插入Schema
    schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.textContent = JSON.stringify(dynamicSchema);
    document.head.appendChild(schemaScript);
  })
}
// 秒杀活动
const timeObj = reactive({
  h: '00',
  m: '00',
  s: '00'
})
const status = ref('pre') // pre预热 / on抢购中 / sold售罄
let timer = null as any;
function calcTime() {
  const now = moment()
  // 每天 09:00倒计时、10:00开始、10:10结束
  const today9 = moment().hour(9).minute(0).second(0).valueOf()
  const today10 = moment().hour(10).minute(0).second(0).valueOf()
  const today10_10 = moment().hour(10).minute(10).second(0).valueOf()

  const nowTs = now.valueOf()

  if (nowTs >= today10_10) {
    // 10:10之后售罄
    status.value = 'sold'
    clearInterval(timer)
    return
  } else if (nowTs >= today10) {
    // 10:00 ~10:10 抢购中
    status.value = 'on'
    return
  } else if (nowTs >= today9) {
    // 09:00 ~10:00 预热倒计时
    status.value = 'pre'
    const diff = today10 - nowTs
    const dur = moment.duration(diff)
    timeObj.h = String(dur.hours()).padStart(2, '0')
    timeObj.m = String(dur.minutes()).padStart(2, '0')
    timeObj.s = String(dur.seconds()).padStart(2, '0')
  } else {
    // 09:00之前
    status.value = 'plan'
    const diff = today10 - nowTs
    const dur = moment.duration(diff)
    timeObj.h = String(dur.hours()).padStart(2, '0')
    timeObj.m = String(dur.minutes()).padStart(2, '0')
    timeObj.s = String(dur.seconds()).padStart(2, '0')
  }
}
//
onMounted(async () => {
  // 秒杀
  calcTime();
  timer = setInterval(calcTime, 1000);
  //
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
  clearInterval(timer);
  if (schemaScript) schemaScript.remove();
});
</script>

<style lang="scss" scoped>
.new-price-box {
  font-size: 0.21rem;
  color: #999999;
  line-height: 1.2;
  text-align: left;
  position: relative;
  min-height: 26px;
  .min-count {
    padding: 0.12rem 0;
    box-sizing: border-box;
    padding-right: 1.96rem;
  }
  .price-btn {
    cursor: pointer;
    position: absolute;
    right: 0;
    top: 0;
    border: 1px solid var(--theme-green);
    font-size: 0.24rem;
    line-height: 0.45rem;
    color: var(--theme-green);
    text-align: center;
    padding: 0 0.15rem;
    border-radius: 0.30rem;
    box-sizing: border-box;
  }
  .batch-price-box {
    margin-top: 0.15rem;
    border-radius: 0.12rem;
    border: 1px solid var(--theme-green);
    box-sizing: border-box;
    padding: 0.2rem 0.4rem;
    font-size: 0.24rem;
    line-height: 1.2;
    color: #000;
    text-align: left;
    .batch-price-title {
      margin-left: -0.13rem;
      font-weight: bold;
      font-size: 0.24rem;
      color: #008016;
      line-height: 1.2;
      text-align: left;
    }
    .batch-price-item {
      border-top: 1px solid #DDDDDD;
      padding: 0.14rem 0;
      display: flex;
      &.title-box {
        border-top: 0;
        padding: 0.07rem 0;
        font-size: 0.24rem;
        color: #666666;
        .right-text {
          color: #666666;
        }
      }
      .left-text,
      .right-text {
        width: 50%;
        box-sizing: border-box;
        padding-right: 0.1rem;
      }
      .right-text {
        color: #F86339;
      }
    }
  }
}
//
.product-detail {
  box-sizing: border-box;
  padding-top: calc(0.84rem + 0.4rem) !important;
  height: auto !important;
  padding-bottom: calc(0.56rem + 40px) !important;

  &.haveToken {
    padding-bottom: calc(1.8rem + 30px) !important;
  }
}

.footer {
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.1) !important;
  position: fixed !important;
  bottom: calc(env(safe-area-inset-bottom) + 50px) !important;
  left: 0 !important;
  width: 100% !important;
  z-index: 9 !important;
  background-color: #fff;
  .footer-top {
    width: 100%;
    .footer-top-colect {
      width: calc(100% - 105px);
      overflow: hidden;
      padding-left: 5px;
      padding-right: 5px;
      display: flex;
      justify-content: center;
    }
  }
  .footer-top-colect {
    height: 28px;
    box-sizing: border-box;
    border: 1px solid #141718;
    font-size: 12px;
    line-height: 26px;
    padding-top: 0;
    padding-bottom: 0;

    img {
      width: auto;
      height: 14px;
    }

    &.active {
      background-color: #F86339;
      color: #fff;
      border-color: #F86339;
    }
  }
  // 价格样式
  .footer-bottom {
    width: 100%;
    .price-box {
      width: calc(100% - 3.7rem);
      overflow: hidden;
      text-align: left;
      .save {
        text-align: left;
      }
    }
  }
}
// tab-box
.tab-box {
  padding: 0 0 0.21rem 0;
  font-size: 0;
}
.tab-item {
  cursor: pointer;
  display: inline-block;
  vertical-align: top;
  padding: 0 0.3rem;
  margin-right: 0.21rem;
  font-weight: 500;
  font-size: 12px;
  color: #666666;
  line-height: 2.8;
  text-align: center;
  border-radius: 8px;
  overflow: hidden;
  &.active {
    background: #008016;
    box-shadow: 0px 6px 24px -8px #008016;
    color: #ffffff;
  }
}
//
.crumbs {
  padding: 0.44rem 0.4rem 0.09rem 0.44rem;
  font-weight: 500;
  font-size: 0.21rem;
  color: #605f5f;
  line-height: 0.35rem;
  text-align: left;
  font-style: normal;
}

.crumbs .arrow-right {
  position: relative;
  display: inline-block;
  margin: 0 0.16rem;
}

.arrow-right::before {
  content: "";
  width: 0.1rem;
  height: 0.1rem;
  display: inline-block;
  border-right: 0.02rem solid #605f5f;
  border-top: 0.02rem solid #605f5f;
  -webkit-transform: rotate(45deg);
  transform: rotate(45deg);
}

.crumbs .text.active {
  font-weight: 500;

  color: #121212;
}

.article {
  // padding: 0 0.42rem;
  height: calc(100vh - 4.51rem);
  -webkit-overflow-scrolling: touch;
}

.article .article-img {
  padding-top: 0.07rem;
  width: 100%;

  margin: 0 auto;
  font-size: 0;
  text-align: center;
}

.article .article-img img {
  width: 6.66rem;
  height: 6.94rem;
  background: #ffffff;
  box-shadow: 0 0.07rem 0.07rem 0 rgba(0, 0, 0, 0.25);
  border-radius: 0.07rem;
  border: 0.02rem solid #f4f8fb;
}

.article .article-img .swiper-dot {
  display: flex;
  justify-content: center;
  margin-top: 0.2rem;
}

.article .article-img .swiper-dot .dot-li {
  box-sizing: border-box;
  width: 0.1rem;
  height: 0.12rem;
  border-radius: 50%;
  background: #e3e3e3;
  margin-right: 0.07rem;
}

.article .article-img .swiper-dot .dot-li.active {
  background: #fff;
  border: 1px solid #e3e3e3;
}

.article .article-desc {
  margin: 0.84rem 0 0.47rem;
  font-size: 0.31rem;
  color: #000000;
  line-height: 0.45rem;
  text-align: left;
}

.article .orign-price {
  position: relative;
  font-weight: 500;
  font-size: 0.24rem;
  color: #f86339;
  line-height: 0.35rem;
  text-align: left;
  font-style: normal;
  text-decoration-line: line-through;
  text-transform: none;
}

.article .article-price {
  position: relative;
  font-size: 0.56rem;
  color: #000000;
  line-height: 0.65rem;
}

.article .article-price .unit {
  font-size: 0.28rem;
  margin-left: 0.07rem;
}

.article .article-price .article-save {
  position: absolute;
  left: 0rem;
  bottom: 0.1rem;
  background: #f86339;
  padding: 0.09rem 0.14rem;
  font-size: 0.21rem;
  color: #ffffff;
  line-height: 0.25rem;
}

.article .article-price .article-save::before {
  content: "";
  position: absolute;
  left: 0.16rem;
  top: -0.06rem;

  width: 0;
  height: 0;
  border-width: 0.12rem;
  /* 设置边长 */
  border-style: solid;
  border-color: transparent transparent #f86339 transparent;
  transform: rotate(145deg);
}

.article .article-price .save-price {
  font-weight: bold;
}

.article .article-price .sold {
  width: 100%;
  margin-top: 0.24rem;
  font-size: 0.21rem;
  color: #999999;
  line-height: 0.3rem;
  text-align: right;
}

.article-tip {
  margin-top: 0.21rem;
  padding-bottom: 0.09rem;
}

.article-tip .tip-li {
  font-size: 0.21rem;
  color: #161616;
  line-height: 0.25rem;
  display: flex;
  align-items: center;
  margin-bottom: 0.03rem;
  margin-left: -0.07rem;
}

.article-tip .tip-li img {
  width: 0.42rem;
  height: 0.42rem;
  margin-right: 0.07rem;
}

.article-info {
  margin-bottom: 0.35rem;
}

.article-info .main-title {
  font-family: Poppins, Poppins;
  font-size: 18px;
  color: #161616;
  line-height: 0.42rem;
  margin-bottom: 0.03rem;
  font-weight: bold;
  svg {
    display: inline-block;
    vertical-align: top;
    margin-right: 3px;
    color: var(--theme-green);
  }
}

.article-info .sub-title {
  font-size: 0.21rem;
  color: #333333;
  line-height: 0.28rem;
  margin-bottom: 0.05rem;
}

.article-info .sub-title .label {
  margin-right: 0.6rem;
}

.article-info .more {
  font-size: 0.17rem;
  color: #007fee;
  line-height: 0.2rem;
  margin-left: 0.04rem;
}

.footer {
  padding: 0.28rem 0.38rem;
  box-shadow: 0px -12px 0.17rem 0px #f4f8fb;
}

.footer .footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.21rem;
  color: #0b1527;
  line-height: 0.31rem;
}

.footer .footer-bottom .price {
  font-weight: bold;
  font-size: 0.28rem;
  color: #f86339;
  line-height: 0.41rem;
  text-align: left;
  margin-left: 0.07rem;
}

.footer .footer-bottom .save {
  margin-top: 0.03rem;
  text-align: right;
  font-size: 0.21rem;
  color: #f86339;
  line-height: 0.25rem;
  font-weight: bold;
}

.footer .footer-bottom .pay-btn {
  display: inline-block;
  width: 1.73rem;
  padding: 0.23rem 0;
  background: #008016;
  border-radius: 0.09rem;
  font-weight: bold;
  font-size: 0.21rem;
  color: #ffffff;
  text-align: center;
  line-height: 0.38rem;

  text-align: center;
}

.footer .footer-bottom .add-btn {
  display: inline-block;
  width: 1.73rem;
  padding: 0.23rem 0;
  border-radius: 0.09rem;
  border: 0.02rem solid #008016;
  margin-right: 0.14rem;
  font-weight: bold;
  font-size: 0.21rem;
  color: #008016;
  text-align: center;
  line-height: 0.38rem;
}

.footer-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.33rem;
}

.footer-top .footer-top-num {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 1.78rem;
  margin-top: -0.1rem;
  background: #f5f5f5;
  border-radius: 0.07rem;
  font-size: 0.26rem;
  color: #121212;
}

.footer-top .footer-top-num .delet,
.footer-top .footer-top-num .add {
  height: 0.56rem;
  display: flex;
  align-items: center;
  padding: 0 0.14rem;
  justify-content: center;
}

.footer-top-num .num {
  font-weight: bold;
}

.footer-top .footer-top-num .delet {
  font-size: 0.5rem;
  padding-left: 0;
}

.footer-top .footer-top-num .add {
  font-size: 0.4rem;
}

.footer-top-colect {
  display: flex;
  align-items: center;
  padding: 0.2rem 1.61rem;
  font-weight: bold;
  font-size: 0.24rem;
  color: #141718;
  border: 0.02rem solid #141718;
  border-radius: 0.07rem;
}

.footer-top-colect img {
  width: 0.28rem;
  height: 0.28rem;
  margin-right: 0.17rem;
}

::-webkit-scrollbar {
  display: none;
}

// 产品 - pc已适配 - 手机端适配
.product-box {
  box-sizing: border-box;
  padding: 25px 0 64px 0;
  position: relative;
  background: linear-gradient(180deg, rgba(120, 192, 113, 0.3) 0%, rgba(120, 192, 113, 0) 100%);

  // &::before {
  //   content: '';
  //   position: absolute;
  //   z-index: 1;
  //   top: 0;
  //   left: 0;
  //   width: 100%;
  //   height: 80px;
  //   background: linear-gradient( 180deg, rgba(120,192,113,0.3) 0%, rgba(120,192,113,0) 100%);
  // }
  &>div {
    position: relative;
    z-index: 9;
  }

  .title {
    font-size: 24px;
    color: #000000;
    line-height: 1.2;
    text-align: center;
    margin-bottom: 20px;
  }

  .product-cont {
    box-sizing: border-box;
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
      font-size: 0.38rem;
      line-height: 1.4rem;
      margin-bottom: 0;
    }

    .product-cont {
      padding: 0;
      padding-bottom: 0.3rem;
    }
  }
}
</style>
<style lang="scss" scoped>
:deep.score-cont-box {
  padding-top: 0.21rem;
  .title-box {
    font-size: 0.28rem;
    color: #161616;
    line-height: 0.42rem;
    font-weight: bold;
  }
  .score-left-box {
    width: 100%;
    height: auto;
    .rate-box {
      padding: 0.21rem 0;
      &>span {
        vertical-align: top;
        font-weight: 600;
        font-size: 0.5rem;
        color: #000000;
        line-height: 0.6rem;
        text-align: left;
        margin-right: 15px;
      }
      .el-rate {
        height: 0.6rem;
      }
      .el-rate__item {
        i {
          font-size: 0.6rem;
        }
      }
    }
    .rate-item-box {
      padding-bottom: 0.2rem;
      .rate-item-left {
        float: left;
        font-size: 12px;
        color: #999999;
        line-height: 20px;
        text-align: left;
        width: 45px;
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
        width: calc(100% - 45px);
        margin-top: 2px;
        height: 16px;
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
    width: 100%;
    height: auto;
    .score-right-item {
      border-bottom: 1px solid #DDDDDD;
      box-sizing: border-box;
      padding: 0.3rem 0 0.2rem;
      .right-item-title {
        font-size: 16px;
        color: #000000;
        line-height: 1.2;
        text-align: left;
      }
      .right-item-info {
        &>span {
          margin-left: 5px;
          vertical-align: top;
          font-size: 12px;
          color: #999999;
          line-height: 32px;
          text-align: left;
        }

      }
    }
  }
}
.stats-item {
  font-size: 14px;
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
// 外商产品
.consult-box {
  margin-top: 10px;
  background-color: #f0f9f0;
  border: 1px solid #81c784;
  border-radius: 12px;
  padding: 15px;
  max-width: 100%;
  position: relative;
  overflow: hidden;
  &::before {
    content: "";
    position: absolute;
    right: 18px;
    top: 36px;
    opacity: 0.1;
    width: 60px;
    height: 60px;
    background: url(@/assets/icons/png/customer-service-line.png) center no-repeat;
    background-size: contain;
  }
  .tit-text {
    font-size: 16px;
    color: #2e7d32;
    font-weight: 700;
    margin: 0 0 8px 0;
    line-height: 1.3;
  }
  .info-text {
    font-size: 14px;
    color: #558b58;
    margin: 0 0 12px 0;
    line-height: 1.5;
    max-width: 80%;
  }
  .consult-btn-el {
    background-color: #4caf50;
    color: white;
    border: none;
    border-radius: 10px;
    padding: 8px 20px;
    font-size: 16px;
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
  padding: 0px 0 30px;
  color: #666;
  font-size: 12px;
  line-height: 1.4;
}
:deep.faq-collapse-box {
  margin-top: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
  .el-collapse {
    border: 0 !important;
  }
  .el-collapse-item__header {
    box-sizing: border-box;
    padding: 10px 0;
    padding-left: 15px;
    padding-right: 10px;
    height: auto !important;
    line-height: 1.5 !important;
  }
  .el-collapse-item__arrow.is-active {
    color: var(--theme-green) !important;
  }
  .el-collapse-item__content {
    background-color: #f8fbf8;
    box-sizing: border-box;
    padding: 10px 20px 15px;
  }
}
</style>
