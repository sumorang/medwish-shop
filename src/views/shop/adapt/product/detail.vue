<template>
  <div class="product-detail-box">
    <div class="container">
      <div :style="appStore?.winW > proxy?.$winW ? 'margin-bottom: 16px;' : 'padding-top: 16px;'">
        <!-- 面包屑内容 - 都是默认情况 -->
        <BreadcrumbView
          v-if="productDetailObj?.productTypes"
          pageType="productDetail"
          pageFlag=""
          :categoryId="productDetailObj?.productTypes"
          :productModel="productDetailObj?.productModel"
        ></BreadcrumbView>
      </div>

      <!-- 正常商品内容 -->
      <template v-if="productShowFlag == 'true'">
        <div>
          <div class="card pdp-hero">
            <!-- 左：图库 -->
            <div>
              <SwiperDetail :outZoomer="appStore.winW > 1100" :bannerList="productDetailObj?.productMediumInfoList"></SwiperDetail>
              <!-- 分享 -->
              <div class="collect-info-box" style="margin-top: 12px;text-align: center;">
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

            <!-- 右：信息 -->
            <div class="hero-info">
              <h1>
                {{ productDetailObj?.productName }} {{ productDetailObj?.productModel }}
                <!-- 业务内部产品标识 -->
                <el-tag
                  v-if="productDetailObj?.isPrivate == '1'"
                  type="success"
                  effect="dark"
                  size="small"
                  round
                  style="margin-left: 3px;transform: translateY(-5px);"
                >
                  private
                </el-tag>
              </h1>

              <div class="hero-meta">
                <span class="stars">★★★★★</span><span>5.0</span>
                <span class="meta-divider"></span>
                <span><b class="link-green link-review" @click="fnScrollToTab('review')">Reviews</b></span>
                <span class="meta-divider"></span>
                <span>
                  Model: <b>{{ productDetailObj?.productModel }}</b>
                </span>
                <!-- 外部产品 - 没有品牌 -->
                <template v-if="!(productDetailObj?.isForeignBrand == 1)">
                  <span class="meta-divider"></span>
                  <span>
                    Brand: <b>{{ productDetailObj?.brand }}</b>
                  </span>
                </template>
              </div>

              <div class="price-box" v-if="productDetailObj?.activityPrice">
                <!-- 积分 - 钱 -->
                <div class="price-row num-auto" v-if="route?.query?.pointexchangeFlag">
                  <span class="price-now notranslate">
                    <b style="font-size: 12px;">POINTS</b>
                    {{ 
                        proxy?.fnComCurrency(productDetailObj?.activityPrice).divide(5).format({ 
                          symbol: '', // 不显示单位
                          precision: 0, // 保留两位小数
                          formatWithSymbol: false, // 不显示货币符号
                          decimal: '.', // 小数点
                          thousand: ',' // 千位分隔符
                        })
                    }}
                  </span>
                </div>
                <div class="price-row num-auto" v-else>
                  <span class="price-now notranslate">
                    {{ proxy?.fnComPrice((Number(productDetailObj?.activityPrice) || 0) + (Number(moneyAll) || 0)) }}
                  </span>
                  <template v-if="productDetailObj?.savePrice">
                    <span class="price-old notranslate">
                      {{ proxy?.fnComPrice((Number(productDetailObj?.productPrice) || 0) + (Number(moneyAll) || 0)) }}
                    </span>
                    <span class="price-save notranslate">SAVE {{ proxy?.fnComPrice(productDetailObj?.savePrice || 0) }}</span>
                  </template>
                </div>
                <!-- 阶梯价 -->
                <div
                  class="tier-table"
                  v-if="productDetailObj?.productQuantityPriceVoList && productDetailObj?.productQuantityPriceVoList.length > 0"
                >
                  <template v-for="item in productDetailObj?.productQuantityPriceVoList || []" :key="item?.id">
                    <div class="tier" v-if="item?.discountUnitPrice">
                      <!-- 积分 - 钱 -->
                      <b class="num-auto notranslate" v-if="route?.query?.pointexchangeFlag">
                        {{ 
                          proxy?.fnComCurrency(item?.discountUnitPrice).divide(5).format({ 
                            symbol: '', // 不显示单位
                            precision: 0, // 保留两位小数
                            formatWithSymbol: false, // 不显示货币符号
                            decimal: '.', // 小数点
                            thousand: ',' // 千位分隔符
                          })
                        }}
                      </b>
                      <b class="num-auto notranslate" v-else>{{ proxy?.fnComPrice(item?.discountUnitPrice || 0) }}</b>
                      <span class="num-auto notranslate">{{ item?.quantity }}+</span>
                    </div>
                  </template>
                </div>
              </div>

              <div class="trust-strip">
                <span class="trust-item" v-if="productDetailObj?.warrantyPeriod">
                  <el-icon><Medal /></el-icon>{{ productDetailObj?.warrantyPeriod }} Months Warranty
                </span>
                <span
                  class="trust-item"
                  v-if="productDetailObj?.certCe == 'Y' || productDetailObj?.certFda == 'Y' || productDetailObj?.certIso13485 == 'Y'"
                >
                  <el-icon><CircleCheck /></el-icon>
                  {{ [productDetailObj?.certCe == 'Y' && 'CE', productDetailObj?.certFda == 'Y' && 'FDA', productDetailObj?.certIso13485 == 'Y' && 'ISO13485'].filter(Boolean).join(' · ') }}
                  Certified
                </span>
                <span class="trust-item">
                  <svg class="freighter-icon" viewBox="0 0 64 48" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M6 33h52l-7 11H13L6 33z" />
                    <rect x="11" y="24" width="9" height="7" />
                    <rect x="22" y="24" width="9" height="7" />
                    <rect x="33" y="24" width="9" height="7" />
                    <rect x="45" y="13" width="10" height="18" />
                    <rect x="47" y="7" width="3" height="6" />
                    <rect x="51" y="7" width="3" height="6" />
                  </svg>
                  Worldwide Shipping
                </span>
                <span class="trust-item"
                  ><el-icon><Stamp /></el-icon>Customs Clearance Support</span
                >
                <span class="trust-item"
                  ><el-icon><Lock /></el-icon>Secure Payment</span
                >
                <span class="trust-item"
                  ><el-icon><CircleCheckFilled /></el-icon>Buyer Protection</span
                >
              </div>

              <div class="key-attrs">
                <div>
                  Min.Order: <b>{{ productDetailObj?.leastNum || 1 }} Set</b>
                </div>
                <div v-if="productDetailObj?.leadTime">
                  Lead Time: <b>Ships in {{ productDetailObj?.leadTime }} days</b>
                </div>
                <div v-if="productDetailObj?.packingSize">
                  Packing Size: <b>{{ productDetailObj?.packingSize }}{{ productDetailObj?.mz }}</b>
                </div>
                <div v-if="productDetailObj?.size">
                  Product Size: <b>{{ productDetailObj?.size }}</b>
                </div>
              </div>

              <!-- 产品文件：彩页/资料/证书 -->
              <div
                ref="docsRowRef"
                class="docs-row"
                v-if="(productDetailObj?.colorPages && productDetailObj?.colorPages.length > 0) || (productDetailObj?.brochure && productDetailObj?.brochure.length > 0) || (productDetailObj?.certificate && productDetailObj?.certificate.length > 0)"
              >
                <span
                  class="doc-btn"
                  v-if="productDetailObj?.colorPages && productDetailObj?.colorPages.length > 0"
                  @click="fnOpenDocsDialog('colorPages')"
                >
                  ⬇ E-catalogue
                </span>
                <span
                  class="doc-btn"
                  v-if="productDetailObj?.brochure && productDetailObj?.brochure.length > 0"
                  @click="fnOpenDocsDialog('brochure')"
                >
                  ⬇ Operation Manual
                </span>
                <span
                  class="doc-btn"
                  v-if="productDetailObj?.certificate && productDetailObj?.certificate.length > 0"
                  @click="fnOpenDocsDialog('certificate')"
                >
                  ⬇ Certificate
                </span>
              </div>

              <!-- 加减+选配 -->
              <div class="space-between-two-box">
                <div class="space-between-two-item" v-if="userStore?.token && productDetailObj?.productPrice">
                  <span class="item-lable">Quantity:</span>
                  <van-stepper v-model="stepNum" autosize input-width="150px" integer :min="productDetailObj?.leastNum || 1" :max="countMax" />
                </div>
                <!-- 选配 -->
                <div class="space-between-two-item" v-for="(item, index) in productDetailObj?.productSelectionKeyVOList || []" :key="index">
                  <span class="item-lable">{{ item?.selectionKey }}</span>
                  <el-select
                    v-model="selectionArr[index]"
                    :empty-values="undefined"
                    :value-on-clear="undefined"
                    value-key="id"
                    :placeholder="item?.selectionKey"
                    :clearable="false"
                    style="width: 100%"
                  >
                    <el-option label="Without" :value="undefined">Without</el-option>
                    <!-- 积分 - 钱 -->
                    <el-option
                      v-for="itemTwo in item?.productSelectionVoList || []"
                      :key="itemTwo.id"
                      :label="itemTwo.selectionValue"
                      :value="itemTwo"
                    >
                      {{ itemTwo?.selectionValue}}
                      <template v-if="route?.query?.pointexchangeFlag && userStore?.token && itemTwo?.selectionDiscountPrice">
                        {{
                          proxy?.fnComCurrency(itemTwo?.selectionDiscountPrice).divide(5).format({ 
                            symbol: '', // 不显示单位
                            precision: 0, // 保留两位小数
                            formatWithSymbol: false, // 不显示货币符号
                            decimal: '.', // 小数点
                            thousand: ',' // 千位分隔符
                          })
                        }}
                      </template>
                      <template v-if="!route?.query?.pointexchangeFlag">
                        {{ (userStore?.token && itemTwo?.selectionDiscountPrice) ? `(${ proxy?.fnComPrice(itemTwo?.selectionDiscountPrice) })` : '' }}
                      </template>
                    </el-option>
                  </el-select>
                </div>
              </div>

              <!-- 按钮 - 外部产品没有按钮，替换成联系方式 -->
              <div class="info-cont" v-if="productDetailObj?.isForeignBrand == 1">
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
                  <div class="info-text">
                    Need help purchasing this specific model? Our team provides dedicated assistance for verified procurement.
                  </div>
                  <button class="consult-btn-el" @click.stop="router.push('/contact-us')">
                    <span style="font-size: 28px;">
                      <van-icon name="phone-o" />
                    </span>
                    Consult Immediately
                  </button>
                </div>
              </div>
              <div class="cta-row" v-else>
                <button @click.stop="fnQuotation(productDetailObj)" class="btn btn-quote">Get Best Price / Request Quote</button>
                <template v-if="userStore?.token">
                  <template v-if="productDetailObj?.activityPrice">
                    <!-- 积分兑换 -->
                    <template v-if="route?.query?.pointexchangeFlag">
                      <button @click="fnSettlement('pointexchangeFlag')" class="btn btn-cart">Check Out</button>
                    </template>
                    <!-- 秒杀产品 -->
                    <template v-else-if="productDetailObj?.activityVo?.activityAttr == 4">
                      <button v-if="status === 'plan'" class="btn btn-cart" style="cursor: no-drop;">Wait a moment</button>
                      <button v-else-if="status === 'pre'" class="btn btn-cart" style="cursor: no-drop;">
                        Countdown: {{ timeObj.h }}:{{ timeObj.m }}:{{ timeObj.s }}
                      </button>
                      <button v-else-if="status === 'on'" @click="fnSettlement" class="btn btn-cart">Check Out</button>
                      <button v-else class="btn btn-cart" style="opacity: 0.6;cursor: no-drop;">Sold out</button>
                    </template>
                    <!-- 正常 - 加入购物车 -->
                    <template v-else>
                      <button @click="fnAddShopCart" class="btn btn-cart">Add to Cart</button>
                    </template>
                  </template>
                </template>
                <template v-else>
                  <button
                    @click="() => {
                      if(appStore?.winW > proxy?.$winW) {
                        dialogStore.fnDialogLogin();
                      } else {
                        router.push('/login')
                      }
                    }"
                    class="btn btn-cart"
                  >
                    Sign In
                  </button>
                </template>
                <div
                  class="btn-wa"
                  title="Chat With Us"
                  @click="() => {
                    trackWhatsAppClick(); // 埋点 - WhatsApp点击
                    fnGoUrl(proxy?.comLinkOutObj[0]?.dictValue);
                  }"
                >
                  <svg class="cs-icon" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <!-- 气泡 -->
                    <circle cx="12" cy="10.5" r="10.2" />
                    <path d="M6.4 18.8l-3.4 4 6.8-2.2z" />
                    <!-- 耳麦 -->
                    <g fill="#25d366" transform="translate(12 10.8) scale(0.82) translate(-12 -12.8)">
                      <path d="M12 5a6 6 0 0 1 6 6v2.8h-1.8V11a4.2 4.2 0 0 0-8.4 0v2.8H6V11a6 6 0 0 1 6-6z" />
                      <rect x="5.2" y="11.8" width="2.6" height="4.6" rx="1.3" />
                      <rect x="16.2" y="11.8" width="2.6" height="4.6" rx="1.3" />
                      <path d="M17.5 16.4c0 1.6-2 2.6-4.3 2.6" fill="none" stroke="#25d366" stroke-width="1.6" stroke-linecap="round" />
                      <circle cx="13" cy="19" r="1.05" />
                    </g>
                  </svg>
                  {{ appStore?.winW > proxy?.$winW ? '' : ' Chat With Us' }}
                </div>
              </div>

              <div class="cta-note">⚡ Response within 12 hours · Bulk &amp; hospital project orders welcome</div>
              <div class="delivery-box">
                <div class="delivery-main">
                  {{ productDetailObj?.leadTime ? `🚚 Ships in ${productDetailObj?.leadTime} days · ` : '' }}Worldwide delivery to 150+ countries
                </div>
                <div class="delivery-sub">
                  <template v-if="deliveryWayList && deliveryWayList?.length > 0">
                    <template v-for="(item, index) in deliveryWayList || []" :key="item?.value">
                      {{ index ? ' / ' : '' }}{{ item?.lable || '' }}
                    </template>
                    available ·
                  </template>
                  Damaged-on-arrival replacement &amp; not-as-described refund covered by
                  <b>Buyer Protection</b>
                </div>
                <div class="delivery-sub" v-if="productDetailObj?.samplePolicy">🛃 {{ productDetailObj?.samplePolicy }}</div>
                <!-- 支付方式 -->
                <div class="payment-box">
                  <span class="payment-label">Buy Now</span>
                  <div
                    class="payment-list"
                    style="cursor: pointer;"
                    @click="() => {
                      // 必须登录，必须有价格 - 不能为外部产品也不能为秒杀产品
                      if(userStore?.token && productDetailObj?.activityPrice && !(productDetailObj?.isForeignBrand == 1 || productDetailObj?.activityVo?.activityAttr == 4)) {
                        fnSettlement(route?.query?.pointexchangeFlag ? 'pointexchangeFlag' : '');
                      }
                    }"
                  >
                    <span class="pay-badge" title="Mastercard">
                      <svg class="pay-svg" viewBox="0 0 36 22" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <circle cx="13" cy="11" r="8" fill="#eb001b" />
                        <circle cx="23" cy="11" r="8" fill="#f79e1b" fill-opacity="0.85" />
                      </svg>
                    </span>
                    <span class="pay-badge pay-visa" title="VISA">VISA</span>
                    <span class="pay-badge pay-amex" title="American Express">AMEX</span>
                    <!-- <span class="pay-badge pay-wu" title="Western Union">WU</span> -->
                    <span class="pay-badge pay-paypal" title="PayPal">PayPal</span>
                    <span class="pay-badge pay-mg" title="MoneyGram">MoneyGram</span>
                    <span class="pay-badge pay-bank" title="Letter of Credit">L/C</span>
                    <span class="pay-badge pay-bank" title="Telegraphic Transfer">T/T</span>
                    <span class="pay-badge pay-local" title="Local Currency">Local Currency</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="card tabs-card" ref="tabsCardRef">
            <el-affix target=".content-box" :offset="appStore?.winW > proxy?.$winW ? 'none' : 42">
              <div class="tabs-nav">
                <button class="tab-btn" :class="{ active: tabActive == 'desc' }" @click="tabActive = 'desc'">Description</button>
                <button class="tab-btn" :class="{ active: tabActive == 'spec' }" @click="tabActive = 'spec'">Specifications</button>
                <!-- <button class="tab-btn" :class="{ active: tabActive == 'config' }" @click="tabActive = 'config'">Configuration</button> -->
                <button class="tab-btn" :class="{ active: tabActive == 'faq' }" @click="tabActive = 'faq'">FAQ</button>
                <button class="tab-btn" :class="{ active: tabActive == 'review' }" @click="tabActive = 'review'">Reviews</button>
              </div>
            </el-affix>
            <!-- Description -->
            <div class="tab-pane" :class="{ active: tabActive == 'desc' }" id="tab-desc">
              <div class="act-block">
                <!-- <h3>{{ productDetailObj?.productName }}</h3> -->
                <!-- 描述 -->
                <div class="article-info">
                  <!-- <div class="main-title">DESCRIPTION</div> -->
                  <div class="com-editor-detail">
                    <div class="ql-container ql-snow com-detail-box">
                      <div class="ql-editor">
                        <div v-html="productDetailObj?.productDescribe"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <!-- 外部产品 - 免责说明 -->
                <div v-if="productDetailObj?.isForeignBrand == 1" class="liability-exemption-box" style="margin-top: 10px;">
                  <p style="margin-bottom: 10px;">[Disclaimer]</p>
                  <p>
                    Disclaimer: All Product-Related Data In This Section Is Sourced From Publicly Available Information From The Brand Or Other
                    Legally Disclosed Third-Party Information Channels. This Information Is For Reference Only. The brands and logos listed in this
                    section belong to their respective owners and are for industry information reference only.
                  </p>
                </div>
              </div>
              <!-- 购买理由 -->
              <div class="act-block" v-if="productDetailObj?.productAttrGmlyInfoList && productDetailObj?.productAttrGmlyInfoList?.length > 0">
                <h3>Core Advantages</h3>
                <div class="feature-grid">
                  <div class="feature-item" v-for="item in productDetailObj?.productAttrGmlyInfoList || []" :key="item?.attrKey">
                    <b>{{ item?.attrKey }}</b>
                    <p>{{ item?.attrValue }}</p>
                  </div>
                </div>
              </div>
              <!-- 证书 -->
              <div class="act-block">
                <h3>Certified &amp; Trusted</h3>
                <p>
                  <template v-if="productDetailObj?.certCe == 'Y' || productDetailObj?.certFda == 'Y' || productDetailObj?.certIso13485 == 'Y'">
                    {{ [productDetailObj?.certCe == 'Y' && 'CE', productDetailObj?.certFda == 'Y' && 'FDA', productDetailObj?.certIso13485 == 'Y' && 'ISO13485'].filter(Boolean).join(' and ') }}
                    certified.
                  </template>
                  <!-- 点击滚动到上方文件下载区 -->
                  <template
                    v-if="(productDetailObj?.colorPages && productDetailObj?.colorPages.length > 0) || (productDetailObj?.brochure && productDetailObj?.brochure.length > 0) || (productDetailObj?.certificate && productDetailObj?.certificate.length > 0)"
                  >
                    <span class="link-docs" @click="fnScrollToDocs">Test reports and certificates available for download above.</span>
                  </template>
                  Used in 4,500+ hospitals across Africa, Middle East, Southeast Asia and Latin America.
                </p>
              </div>
              <!-- 物流售后 -->
              <div
                class="act-block"
                v-if="productDetailObj?.leadTime || (deliveryWayList && deliveryWayList?.length > 0) || productDetailObj?.warrantyPeriod"
              >
                <h3>Delivery &amp; After-sales</h3>
                <p>
                  <template v-if="productDetailObj?.leadTime">Ships in {{ productDetailObj?.leadTime }} days. </template>
                  {{ productDetailObj?.leadTime ? `` : '' }}
                  <template v-if="deliveryWayList && deliveryWayList?.length > 0">
                    <template v-for="(item, index) in deliveryWayList || []" :key="item?.value">
                      {{ index ? ' / ' : '' }}{{ item?.lable || '' }}
                    </template>
                    trade terms supported.
                  </template>
                  <template v-if="productDetailObj?.warrantyPeriod">
                    {{ productDetailObj?.warrantyPeriod }}-month warranty with video-guided installation, online technical support and spare parts
                    supply.
                  </template>
                </p>
              </div>
            </div>
            <!-- Specifications -->
            <div class="tab-pane" :class="{ active: tabActive == 'spec' }" id="tab-spec">
              <table class="spec-table">
                <tr v-for="(row, rowIndex) in specRows" :key="rowIndex">
                  <template v-for="cell in row" :key="cell.label">
                    <td class="k">{{ cell.label }}</td>
                    <td :colspan="row.length === 1 ? 3 : 1">{{ cell.value }}</td>
                  </template>
                </tr>
              </table>
            </div>
            <!-- Configuration -->
            <div class="tab-pane" :class="{ active: tabActive == 'config' }" id="tab-config">
              <table class="config-table">
                <tr>
                  <th>Module</th>
                  <th>Standard Config <span class="tag-std">INCLUDED</span></th>
                  <th>Optional Config <span class="tag-opt">ADD-ON</span></th>
                </tr>
                <tr>
                  <td>Display</td>
                  <td>12.1" TFT LED</td>
                  <td>Touch screen</td>
                </tr>
                <tr>
                  <td>ECG</td>
                  <td>3/5-lead ECG</td>
                  <td>—</td>
                </tr>
                <tr>
                  <td>SpO2</td>
                  <td>Standard SpO2</td>
                  <td>Nellcor SpO2 / Masimo SpO2</td>
                </tr>
                <tr>
                  <td>Temperature</td>
                  <td>1-TEMP</td>
                  <td>2-TEMP</td>
                </tr>
                <tr>
                  <td>Blood Pressure</td>
                  <td>NIBP</td>
                  <td>1/2 IBP (invasive)</td>
                </tr>
                <tr>
                  <td>CO2</td>
                  <td>—</td>
                  <td>Mainstream EtCO2</td>
                </tr>
                <tr>
                  <td>Mounting</td>
                  <td>Desktop</td>
                  <td>Wall-mount / Trolley</td>
                </tr>
                <tr>
                  <td>Central Monitoring</td>
                  <td>Interface ready</td>
                  <td>Central Monitoring Station</td>
                </tr>
              </table>
            </div>
            <!-- FAQ -->
            <div class="tab-pane" :class="{ active: tabActive == 'faq' }" id="tab-faq">
              <div v-for="(item, index) in faqList" :key="index" class="faq-item" :class="{ open: faqActive === Number(index) }">
                <div class="faq-q" @click="fnFaqToggle(Number(index))">
                  <span>{{ item?.name }}</span>
                </div>
                <div class="faq-a">
                  {{ item?.text || '' }}
                </div>
              </div>
            </div>
            <!-- Reviews -->
            <div class="tab-pane" :class="{ active: tabActive == 'review' }" id="tab-review">
              <div class="review-summary">
                <div><span class="score-big">5.0</span><span class="stars" style="font-size:18px">★★★★★</span></div>
              </div>
              <div class="review-item" v-for="(item, index) in scoreArr" :key="index">
                <div class="rhead">
                  <b>{{ item?.name || '' }}</b> · {{ item?.time || '' }} <span class="badge-verified">✔ Verified Purchase</span>
                  <span class="stars">★★★★★</span>
                </div>
                <p>
                  {{ item?.text || '' }}
                </p>
              </div>
            </div>
          </div>

          <!-- 推荐产品 -->
          <div class="card rec-section" v-if="recommendProductsList && recommendProductsList?.length > 0">
            <div class="rec-head">
              <h2>{{ recommendProductsList[0]?.solutionName || 'Complete Your Hospital — Frequently Purchased Together' }}</h2>
              <a
                class="rec-more"
                v-if="recommendProductsList[0]?.solutionId"
                @click="router.push({ path: '/product', query: { pageFlag: 'solution', id: recommendProductsList[0]?.solutionId, titleName: recommendProductsList[0]?.solutionName, solutionFlag: 1 } })"
              >
                More
                <svg
                  class="rec-more-arrow"
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </a>
            </div>
            <div class="rec-grid">
              <ProductListingView :listArr="recommendProductsList"></ProductListingView>
            </div>
          </div>
        </div>
      </template>
      <!-- 商品下架|商品错误 -->
      <template v-else-if="productShowFlag == 'outage' || productShowFlag == 'err'">
        <div>
          <el-empty description="Item unavailable. Contact support for details." />
        </div>
      </template>
    </div>

    <!-- 产品文件列表弹框 -->
    <el-dialog
      v-model="docsDialogVisible"
      :title="docsTypeNameObj[docsDialogType] || 'Files'"
      :close-on-click-modal="true"
      :width="appStore?.winW > proxy?.$winW ? '360px' : '90%'"
      class="docs-dialog"
      append-to-body
    >
      <div class="file-info-item">
        <div
          class="file-item"
          v-for="(item, index) in docsDialogList || []"
          :key="index"
          @click="() => {
            trackProductUploadClick(productDetailObj?.id || '', docsDialogType, item?.fileUrl || item?.url || ''); // 埋点 - 产品详情中的文件点击
            fnGoUrl(item?.fileUrl || item?.url);
          }"
        >
          <i class="icon-shop icon-shop-certificate"></i>
          {{ docsTypeNameObj[docsDialogType] + (index ? ('-' + index) : '') }}
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import moment from "moment";
import { Toast } from "vant";
import { trackProductUploadClick, trackCartAddClick, trackWhatsAppClick } from '@/utils/track';
import { fnGetEvaluateList } from '@/api/dict';
import { scoreTypeObj } from '@/api/types';
import { getSeoProduct, getProductDetail, getCollectProductInfo, changeCollectProduct, changeShoppingCart, getProductPrice, getNavParentId, getProductDetailListNew } from '@/api/shop/common';
import BreadcrumbView from "@/views/shop/pc/product/common/breadcrumb.vue";
import SwiperDetail from "@/views/shop/adapt/product/common/swiperDetail.vue";
import ProductListingView from "@/views/productCom/listing.vue"
import { fnGetDeliveryWay } from '@/api/dict';
const deliveryWayList = ref<Array<any>>([]);
deliveryWayList.value = fnGetDeliveryWay();
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
import useDialogStore from '@/store/modules/dialog';
const appStore = useAppStore();
const userStore = useUserStore();
const dialogStore = useDialogStore();

const route = useRoute();
const router = useRouter();
const evaluateList = ref(fnGetEvaluateList() as any);
const props = defineProps({
  detailObj: {
    type: Object,
    default: () => {}
  },
})

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;
// 备用路由
const routeQueryId = computed(() => {
  return route?.query?.id || props?.detailObj?.id || '';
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
  fnGetRecommendProductsList(id);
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
      priceAll += Number(item?.selectionDiscountPrice || 0)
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
      message: proxy?.$commonTitObj?.common?.successOperationText || ''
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
    title: proxy?.$commonTitObj?.quotationText,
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
/* 新版本新增 - 开始 */
// Tab 切换
const tabActive = ref('desc');
const tabsCardRef = ref(null as any);
const fnScrollToTab = (tab: string) => {
  if (tab) tabActive.value = tab;
  tabsCardRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
// FAQ 手风琴
const faqActive = ref(0);
const fnFaqToggle = (index: number) => {
  faqActive.value = faqActive.value === index ? -1 : index;
}
// 产品文件弹框：彩页(colorPages)/资料(brochure)/证书(certificate)
const docsRowRef = ref(null as any);
const fnScrollToDocs = () => {
  docsRowRef.value?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
const docsDialogVisible = ref(false);
const docsDialogType = ref('' as string);
const docsTypeNameObj = {
  colorPages: 'E-catalogue',
  brochure: 'Operation Manual',
  certificate: 'Certificate'
} as any;
const docsDialogList = computed(() => (docsDialogType.value && productDetailObj.value?.[docsDialogType.value]) || []);
const fnOpenDocsDialog = (type: string) => {
  const list = productDetailObj.value?.[type] || [];
  // 单个文件直接下载，多个文件打开弹框
  if (list.length <= 1) {
    trackProductUploadClick(productDetailObj.value?.id || '', type, list[0]?.fileUrl || list[0]?.url || ''); // 埋点 - 产品详情中的文件点击
    fnGoUrl(list[0]?.fileUrl || list[0]?.url);
    return;
  }
  docsDialogType.value = type;
  docsDialogVisible.value = true;
}
// Specifications规格表数据
const specRows = computed(() => {
  const d = productDetailObj.value || {};
  const list: Array<{ label: string; value: string }> = [];
  const push = (label: any, value: any) => {
    if (label && value !== null && value !== undefined && String(value).trim() !== '') {
      list.push({ label: String(label), value: String(value) });
    }
  };
  if(d?.productModel) push('Model', d?.productModel);
  if(d?.brand) push('Brand', d?.brand);
  if(d?.countryOfOrigin) push('Country of Origin', d?.countryOfOrigin);
  // 证书
  const certText = [d?.certCe == 'Y' && 'CE', d?.certFda == 'Y' && 'FDA', d?.certIso13485 == 'Y' && 'ISO13485'].filter(Boolean).join(', ');
  if(certText) push('Certification', certText);
  // 技术参数
  (d?.productAttrTpInfoList || []).forEach((item: any) => push(item?.attrKey, item?.attrValue));
  if(d?.size) push('Product Size', d?.size);
  if(d?.packingWay) push('Packaging Method', d?.packingWay);
  if(d?.jz) push('Net Weight', d?.jz);
  if(d?.material) push('Material', d?.material);
  if(d?.packingSize) push('Packing Size', d?.packingSize);
  if(d?.mz) push('Gross Weight', d?.mz);
  if(d?.warrantyPeriod) push('Warranty', d?.warrantyPeriod ? `${d.warrantyPeriod} months;${d.warrantyPeriodRemark}` : '');
  if(d?.leastNum) push('MOQ', d?.leastNum ? `${d.leastNum} set` : '');
  if(d?.leadTime) push('Lead Time', d?.leadTime ? `Ships in ${d.leadTime} days` : '');
  if(d?.port) push('Loading Port', d?.port);
  if(deliveryWayList.value && deliveryWayList.value?.length > 0) push('Trade Terms', (deliveryWayList.value || []).map((item: any) => item?.lable).filter(Boolean).join(' / '));
  if(d?.boxItems) push("What's in the Box", d?.boxItems);
  // 包装说明
  (d?.productAttrPiInfoList || []).forEach((item: any) => push(item?.attrKey, item?.attrValue));
  //
  const rows: Array<Array<{ label: string; value: string }>> = [];
  for (let i = 0; i < list.length; i += 2) rows.push(list.slice(i, i + 2));
  return rows;
});
// 推荐产品
const recommendProductsList = ref([] as any);
const fnGetRecommendProductsList = async (id: string) => {
  if(!id) return;
  await getProductDetailListNew({
    pageNum: 1,
    pageSize: 4,
    productId: id || ''
  }).then((res) => {
    recommendProductsList.value = res.rows || [];
  })
}
/* 新版本新增 - 结束 */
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
const seoObj = ref({} as any);
let schemaScript: HTMLScriptElement | null = null;
let keywordsMeta: HTMLMetaElement | null = null;
let descriptionMeta: HTMLMetaElement | null = null;
// 组件存活标识，卸载后不再向 head 插入标签
let seoAliveFlag = true;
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
const fnGetSeoData = async (id) => {
  if(!id) return;
  await getSeoProduct(id).then(async res => {
    let detailData = await getProductDetail(id);
    // 接口返回前组件可能已卸载，卸载后不再操作 head，避免标签泄漏到其他页面
    if(!seoAliveFlag) return;
    seoObj.value = {
      ...res?.data,
      pageTittle: res?.data?.pageTittle || '',
      metaName: res?.data?.metaName || '',
      metaDescription: res?.data?.metaDescription || '',
      keyWords: res?.data?.keyWords || '',
      faq: res?.data?.faq || ''
    };
    //
    if(seoObj.value?.pageTittle) document.title = seoObj.value?.pageTittle + ' | Medwish.com';
    else document.title = (route?.meta?.title as string) || 'Medwish.com';
    // keywords/description 手动插入到 <title> 后面，保证在 head 中位置靠前
    keywordsMeta?.remove();
    descriptionMeta?.remove();
    descriptionMeta = fnUpsertMeta('description', seoObj.value?.metaDescription);
    keywordsMeta = fnUpsertMeta('keywords', seoObj.value?.keyWords);
    // FAQ
    if(seoObj.value?.faq) {
      let arrList = JSON.parse(seoObj.value?.faq);
      arrList = arrList.map(item => {
        return {
          name: item?.attrKey || '',
          text: item?.attrValue || ''
        }
      });
      faqList.value = arrList;
    }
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

    // 手动触发插入Schema，放在 description meta 后面
    schemaScript?.remove();
    document.head.querySelectorAll('script[type="application/ld+json"][data-seo-manual]').forEach((item) => item.remove());
    schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.setAttribute('data-seo-manual', '1');
    schemaScript.textContent = JSON.stringify(dynamicSchema);
    document.head.insertBefore(schemaScript, descriptionMeta ? descriptionMeta.nextSibling : null);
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
  // 统一使用中国时间（UTC+8），避免用户本地时区影响
  const now = moment().utcOffset(8)
  const hour = now.hour()

  // 抢购时段：00:00 - 03:00  或  15:00 - 24:00
  const isOnSale = hour < 3 || hour >= 15

  if (isOnSale) {
    status.value = 'on'
    timeObj.h = '00'
    timeObj.m = '00'
    timeObj.s = '00'
    return
  }

  // 其余时间（03:00 - 15:00）为预热倒计时，倒计时到当天 15:00
  status.value = 'pre'
  const today15 = now.clone().hour(15).minute(0).second(0).millisecond(0)
  const dur = moment.duration(today15.diff(now))

  timeObj.h = String(Math.floor(dur.asHours())).padStart(2, '0')
  timeObj.m = String(dur.minutes()).padStart(2, '0')
  timeObj.s = String(dur.seconds()).padStart(2, '0')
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
  seoAliveFlag = false;
  clearInterval(timer);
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
    fnGetProductDetail(routeQueryId.value);
    fnGetCollectProductInfo(routeQueryId.value);
    fnGetProductPrice(stepNum.value);
  }
}, { deep: true });
</script>

<style lang="scss" scoped>
// 分享样式
.share-info-item {
  padding: 0 20px;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  font-size: 16px;
  line-height: 24px;
  color: #555555;
  border-right: 1px solid #ccc;
  i {
    margin-right: 5px;
    font-size: 16px;
    color: #555555;
  }
  &:last-child {
    border: 0;
  }
  &.active {
    color: #ff2d04;
    i {
      color: #ff2d04;
    }
  }
  .social-box {
    margin-left: 5px;
    padding: 0 !important;
    .social-btn {
      margin-bottom: 0 !important;
      margin-right: 6px !important;
      i {
        font-size: 16px !important;
        margin: 0 !important;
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
// 数字自动换行
.num-auto {
  word-break: break-word;
}
// 选配
.space-between-two-box {
  width: 100%;
  margin-left: 0;
  font-size: 16px;
  line-height: 32px;
  color: #000;
  text-align: left;
  .space-between-two-item {
    display: inline-flex;
    vertical-align: top;
    justify-content: flex-start;
    align-items: flex-start;
    width: 100%;
    margin: 0;
    padding: 8px;
    .item-lable {
      margin-right: 13px;
      // min-width: 65px;
      white-space: nowrap;
    }
  }
  &.space-between-box {
    width: 100%;
    margin-left: 0;
    .space-between-two-item {
      width: 100%;
    }
  }
}
@media (max-width: $winW) {
  .space-between-two-box {
    width: 100%;
    margin-left: 0;
    padding-bottom: 0;
    .space-between-two-item {
      width: 100%;
      margin: 0;
      padding: 4px;
    }
    &.space-between-box {
      width: 100%;
      margin-left: 0;
      .space-between-two-item {
        width: 100%;
      }
    }
  }
}
// 外部商品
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
</style>
<style lang="scss" scoped>
// pdp-hero
.pdp-hero {
  display:grid;
  grid-template-columns:460px 1fr;
  gap:24px;
  padding:20px;
  .hero-info {
    h1 {
      font-size: 20px;
      line-height: 1.4;
      font-weight: 700;
      margin-bottom: 8px;
    }
    .hero-meta {
      display: flex;
      align-items: center;
      gap: 14px;
      color: #909399;
      font-size: 12px;
      margin-bottom: 12px;
      flex-wrap: wrap;
      .stars {
        color: #f7a23b;
        letter-spacing: 2px;
      }
      .link-green {
        color: #008016;
        &.link-review {
          cursor: pointer;
          &:hover {
            text-decoration: underline;
          }
        }
      }
      .meta-divider {
        width: 1px;
        height: 12px;
        background: #e5e5e5;
      }
    }
  }
  .price-box {
    background: #fff3ef;
    border-radius: 8px;
    padding: 14px 16px;
    margin-bottom: 12px;
    .price-row {
      display: flex;
      align-items: baseline;
      gap: 12px;
    }
    .price-now {
      color: #f86339;
      font-size: 30px;
      font-weight: 800;
    }
    .price-old {
      color: #909399;
      text-decoration: line-through;
      font-size: 14px;
    }
    .price-save {
      background: #f86339;
      color: #fff;
      font-size: 11px;
      padding: 2px 8px;
      border-radius: 10px;
    }
    .tier-table {
      margin-top: 10px;
      display: flex;
      gap: 0;
      border: 1px solid #ffd9cb;
      border-radius: 6px;
      overflow: hidden;
      font-size: 12px;
    }
    .tier {
      flex: 1;
      text-align: center;
      padding: 6px 4px;
      background: #fff;
    }
    .tier b {
      display: block;
      color: #f86339;
      font-size: 13px;
    }
    .tier span {
      color: #909399;
    }
  }
  .trust-strip {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 12px 0;
    .trust-item {
      display: flex;
      align-items: center;
      gap: 6px;
      background: #e8f5e9;
      color: #006b12;
      border: 1px solid #c8e6c9;
      padding: 5px 10px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: 600;
    }
    .trust-item i {
      font-style: normal;
    }
    .trust-item .el-icon {
      font-size: 1.15em;
    }
    .trust-item .freighter-icon {
      width: 1.4em;
      height: 1.05em;
      flex-shrink: 0;
    }
  }
  .key-attrs {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px 20px;
    font-size: 13px;
    margin: 10px 0;
    color: #4b5563;
    b {
      color: #171819;
      font-weight: 600;
    }
  }
  .docs-row {
    display: flex;
    gap: 10px;
    margin: 12px 0;
    .doc-btn {
      display: flex;
      align-items: center;
      gap: 6px;
      border: 1px solid #008016;
      color: #008016;
      background: #fff;
      padding: 7px 12px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }
    .doc-btn:hover {
      background: #e8f5e9;
    }
  }
  .cta-row {
    display: flex;
    gap: 12px;
    margin-top: 14px;
    .btn {
      border: none;
      border-radius: 6px;
      font-size: 15px;
      font-weight: 700;
      padding: 13px 0;
      flex: 1;
      cursor: pointer;
    }
    .btn-cart {
      background: #f86339;
      color: #fff;
    }
    .btn-cart:hover {
      background: #e4532c;
    }
    .btn-quote {
      background: #008016;
      color: #fff;
    }
    .btn-quote:hover {
      background: #006b12;
    }
    .btn-wa {
      flex: 0 0 56px;
      background: #25d366;
      font-size: 15px;
      font-weight: 700;
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 6px;
      cursor: pointer;
      .cs-icon {
        width: 24px;
        height: 24px;
      }
    }
  }
  .cta-note {
    margin-top: 8px;
    color: #909399;
    font-size: 12px;
  }
  .delivery-box {
    margin-top: 12px;
    background: #e8f5e9;
    border: 1px solid #c8e6c9;
    border-radius: 8px;
    padding: 10px 14px;
    .delivery-main {
      display: flex;
      align-items: center;
      gap: 6px;
      color: #006b12;
      font-weight: 700;
      font-size: 13px;
    }
    .delivery-sub {
      margin-top: 5px;
      font-size: 12px;
      color: #4b5563;
    }
    // 支付方式
    .payment-box {
      margin-top: 8px;
      padding-top: 8px;
      border-top: 1px dashed #c8e6c9;
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
      .payment-label {
        font-size: 12px;
        font-weight: 700;
        color: #006b12;
        white-space: nowrap;
      }
      .payment-list {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
      }
      .pay-badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 22px;
        min-width: 36px;
        padding: 0 6px;
        background: #fff;
        border: 1px solid #e0e0e0;
        border-radius: 4px;
        font-size: 10px;
        font-weight: 800;
        line-height: 1;
        color: #333;
        box-sizing: border-box;
        .pay-svg {
          width: 26px;
          height: 16px;
        }
      }
      .pay-visa {
        color: #1a1f71;
        font-style: italic;
        letter-spacing: 0.5px;
      }
      .pay-amex {
        color: #fff;
        background: #2e77bc;
        border-color: #2e77bc;
      }
      .pay-wu {
        color: #000;
        background: #ffdd00;
        border-color: #ffdd00;
      }
      .pay-paypal {
        color: #003087;
        font-style: italic;
      }
      .pay-mg {
        color: #e1251b;
      }
      .pay-bank {
        color: #1f3a5f;
      }
      .pay-local {
        color: #fff;
        background: #008016;
        border-color: #008016;
      }
    }
  }
}
// tabs-card
.tabs-card {
  margin-top: 16px;
  scroll-margin-top: 130px;
  .tabs-nav {
    display: flex;
    border-bottom: 1px solid #e5e5e5;
    padding: 0 20px;
    gap: 4px;
    flex-wrap: wrap;
    background: #fff;
    .tab-btn {
      padding: 14px 18px;
      font-size: 15px;
      font-weight: 600;
      color: #4b5563;
      cursor: pointer;
      border-bottom: 2px solid transparent;
      background: none;
      border-top: none;
      border-left: none;
      border-right: none;
      font-family: inherit;
    }
    .tab-btn.active {
      color: #008016;
      border-bottom-color: #008016;
    }
  }
  .tab-pane {
    padding: 24px 20px;
    display: none;
    &.active {
      display: block;
    }
  }
  // 描述区：五幕式
  .act-block {
    margin-bottom: 26px;
    h3 {
      font-size: 17px;
      margin-bottom: 8px;
      display: flex;
      align-items: center;
      gap: 8px;
      &::before {
        content: "";
        width: 4px;
        height: 16px;
        background: #008016;
        border-radius: 2px;
      }
    }
    p {
      color: #4b5563;
    }
    .link-docs {
      cursor: pointer;
      &:hover {
        color: #008016;
      }
    }
  }
  .act-img {
    background: linear-gradient(145deg, #eef4f8, #dfeaf2);
    border-radius: 8px;
    height: 180px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #909399;
    margin-top: 10px;
    font-size: 13px;
    border: 1px dashed #c8d4e4;
  }
  .feature-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
    margin-top: 12px;
    .feature-item {
      border: 1px solid #e5e5e5;
      border-radius: 8px;
      padding: 14px;
      background: #fff;
      b {
        display: block;
        margin-bottom: 4px;
        font-size: 14px;
      }
      p {
        font-size: 12px;
        color: #4b5563;
      }
    }
  }
  // 结构化参数表（优化点）
  .spec-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
    td {
      border: 1px solid #e5e5e5;
      padding: 9px 14px;
      &.k {
        background: #fafbfc;
        color: #4b5563;
        width: 180px;
        font-weight: 600;
      }
    }
  }
  .spec-note {
    margin-top: 10px;
    font-size: 12px;
    color: #909399;
  }
  // 配置对比（优化点）
  .config-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
    th,
    td {
      border: 1px solid #e5e5e5;
      padding: 10px 14px;
      text-align: left;
    }
    th {
      background: #e8f5e9;
      color: #006b12;
    }
    .tag-std {
      background: #e8f5e9;
      color: #006b12;
      font-size: 11px;
      padding: 2px 8px;
      border-radius: 10px;
      font-weight: 700;
    }
    .tag-opt {
      background: #fff7e6;
      color: #b26a00;
      font-size: 11px;
      padding: 2px 8px;
      border-radius: 10px;
      font-weight: 700;
    }
  }
  // FAQ（优化点）
  .faq-item {
    border: 1px solid #e5e5e5;
    border-radius: 8px;
    margin-bottom: 10px;
    background: #fff;
    .faq-q {
      padding: 13px 16px;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .faq-a {
      padding: 0 14px 14px;
      color: #4b5563;
      font-size: 13px;
      display: none;
    }
    &.open {
      border-color: #008016;
      .faq-a {
        display: block;
      }
    }
  }
  // Reviews
  .review-summary {
    display: flex;
    gap: 30px;
    align-items: center;
    margin-bottom: 18px;
    .score-big {
      font-size: 40px;
      font-weight: 800;
      color: #f86339;
    }
    .stars {
      color: #f7a23b;
      letter-spacing: 2px;
    }
  }
  .review-item {
    border-top: 1px solid #e5e5e5;
    padding: 14px 0;
    .rhead {
      display: flex;
      gap: 10px;
      align-items: center;
      font-size: 12px;
      color: #909399;
      margin-bottom: 6px;
      .stars {
        color: #f7a23b;
        letter-spacing: 2px;
      }
    }
    .badge-verified {
      background: #e8f5e9;
      color: #006b12;
      padding: 1px 8px;
      border-radius: 10px;
      font-weight: 700;
    }
  }
}
// 推荐区（优化点）
.rec-section {
  margin-top: 16px;
  padding: 20px;
  .rec-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 14px;
    h2 {
      margin-bottom: 0;
    }
  }
  h2 {
    font-size: 18px;
    margin-bottom: 14px;
    display: flex;
    align-items: center;
    gap: 8px;
    &::before {
      content: "";
      width: 4px;
      height: 18px;
      background: #008016;
      border-radius: 2px;
    }
  }
  .rec-more {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    padding: 5px 12px;
    font-size: 13px;
    font-weight: 600;
    color: #008016;
    background: rgba(0, 128, 22, 0.08);
    border: 1px solid rgba(0, 128, 22, 0.25);
    border-radius: 999px;
    cursor: pointer;
    white-space: nowrap;
    transition: all 0.25s ease;
    .rec-more-arrow {
      transition: transform 0.25s ease;
    }
    &:hover {
      color: #fff;
      background: #008016;
      border-color: #008016;
      box-shadow: 0 4px 10px rgba(0, 128, 22, 0.3);
      .rec-more-arrow {
        transform: translateX(3px);
      }
    }
  }
  .rec-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 14px;
  }
}
// 优化点标注
.anno {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #f86339;
  color: #fff;
  font-size: 11px;
  font-weight: 800;
  margin-right: 6px;
  vertical-align: 2px;
  cursor: default;
  box-shadow: 0 0 0 2px #fff3ef;
}
// main
.product-detail-box {
  background: #f4f8fb;
  padding-bottom: 30px;
}
.container {
  max-width:1200px;
  margin:0 auto;
  padding:0 16px;
}
.card {
  background:#fff;
  border-radius:8px;
  border:1px solid #e5e5e5;
}
@media (max-width:1100px) {
  .pdp-hero {
    grid-template-columns:360px 1fr;
    gap:16px;
    padding:14px;
  }
}
@media (max-width:900px){
  // pdp-hero
  .pdp-hero {
    grid-template-columns:1fr;
    padding:14px;
    > div {
      min-width: 0; // 允许收缩，使 SwiperDetail 能量到真实容器宽度
    }
    .hero-info {
      max-width: calc(100% - 12px);
      margin-top: 16px;
    }
  }
  // tabs-card
  .tabs-card {
    .feature-grid {
      grid-template-columns: 1fr;
    }
  }
  // rec-section
  .rec-section {
    .rec-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
  // main
}
@media (max-width:600px) {
  // pdp-hero
  .pdp-hero {
    grid-template-columns:1fr;
    padding:14px;
    .hero-info {
      h1 {
        font-size: 17px;
      }
    }
    .trust-strip {
      gap: 6px;
      .trust-item {
        font-size: 11px;
        padding: 4px 8px;
      }
    }
    .key-attrs {
      grid-template-columns: 1fr;
    }
    .docs-row {
      flex-wrap: wrap;
    }
    .cta-row {
      flex-direction: column;
      .btn-wa {
        flex: none;
        height: 48px;
      }
    }
  }
  // tabs-card
  .tabs-card {
    .tabs-nav {
      flex-wrap: nowrap;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      padding: 0 8px;
      .tab-btn {
        padding: 12px 14px;
        font-size: 14px;
        white-space: nowrap;
        flex: none;
      }
    }
    // 参数表/配置表：堆叠成卡片
    .spec-table,
    .config-table {
      tr {
        display: block;
        margin-bottom: 8px;
        border: 1px solid #e5e5e5;
        border-radius: 6px;
        overflow: hidden;
      }
      td,
      th {
        display: block;
        width: 100% !important;
        border: none;
        border-bottom: 1px solid #e5e5e5;
        padding: 8px 12px;
      }
      td:last-child {
        border-bottom: none;
      }
    }
    .config-table {
      tr:first-child {
        display: none;
      }
    }
    .spec-table {
      td.k {
        background: #e8f5e9;
        font-weight: 700;
      }
    }
    // 评价/案例
    .review-summary {
      flex-direction: column;
      align-items: flex-start;
      gap: 10px;
    }
  }
  // rec-section
  .rec-section {
    .rec-grid {
      gap: 10px;
    }
    .rec-title {
      font-size: 12px;
    }
  }
  // main
  .container {
    padding:0 10px;
  }
}
</style>
