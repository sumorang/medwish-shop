<template>
  <NavBarView title="Purchasing Festival"></NavBarView>

  <!-- ======= HERO ======= -->
  <section class="hero" id="hero">
    <div class="wrap">
      <!-- 左边 -->
      <div class="hero-left">
        <span class="hero-eyebrow"><span class="pulse"></span>Limited Time · Online Exclusive</span>
        <h1>
          MEDWISH Global<br />
          Procurement Festival
        </h1>
        <div class="hero-off">UP TO <b>32%</b> OFF</div>
        <p class="hero-sub">order online in minutes, no quote needed.</p>
        <div class="hero-dates">Limited Time Offer · Campaign ends Nov 15, 2026</div>
        <div class="hero-ctas">
          <a class="btn btn-primary" href="#zone-ship">Shop Festival Deals →</a>
          <a class="btn btn-ghost" href="#zone-bundle">Explore Bundles</a>
        </div>
      </div>
      <!-- 右边 -->
      <div class="hero-visual">
        <div class="hero-img">
          <img src="@/assets/images/lapa.png" alt="" />
        </div>
        <div class="float-badge b1" style="width: 118px;height: 118px;border-radius: 50%;line-height: 1.3;box-sizing: border-box;padding-top: 13px;">
          <span style="display: block;font-weight: bold;font-size: 15px;color: #0A582B;">UP TO</span>
          <span style="display: block;">32%</span>
          <span style="display: block;font-size: 24px;line-height: 1;">OFF</span>
        </div>
        <div class="float-badge b2" style="left: calc(50% - 70px);bottom: auto;top: 53px;">🚚 Free Shipping</div>
      </div>
    </div>
    <!-- 下面 -->
    <div class="hero-strip">
      <div class="wrap">
        <span>Secure Online Payment</span>
        <span>18-Month Warranty</span>
        <span>4,500+ Hospitals Served</span>
        <span>150+ Countries Covered</span>
      </div>
    </div>
  </section>

  <!-- ======= BENEFIT BAR ======= -->
  <div class="benefits">
    <div class="wrap">
      <div class="benefit">
        <span class="ic">🚚</span><span>Free Shipping<small>Selected hot items · 6 designated countries</small></span>
      </div>
      <div class="benefit">
        <span class="ic">📦</span><span>Bundle Deals<small>Save up to $3,400 per package</small></span>
      </div>
      <div class="benefit">
        <span class="ic">🏷️</span><span>Up to 32% OFF<small>3 discount tiers + daily flash deals</small></span>
      </div>
      <div class="benefit">
        <span class="ic">🔒</span><span>Secure Online Purchase<small>Checkout in minutes, no quote wait</small></span>
      </div>
    </div>
  </div>

  <!-- ======= ANCHOR NAV ======= -->
  <template v-if="appStore?.winW > 750">
    <el-affix target=".content-box" :offset="appStore?.winW > 750 ? (appStore?.winW > 1000 ? 117 : 154) : 'none'">
      <nav class="anchor-nav" id="anchorNav">
        <div class="wrap">
          <a :class="(tableListSeckill && tableListSeckill?.length > 0) ? '' : 'idnone'" class="anchor-pill hot" href="#daily-flash">
            ⚡ Daily Flash
          </a>
          <a :class="(tableListFree && tableListFree?.length > 0) ? '' : 'idnone'" class="anchor-pill" href="#zone-ship">
            🚚 Free Shipping Hot Items
          </a>
          <a :class="(tableListBundle && tableListBundle?.length > 0) ? '' : 'idnone'" class="anchor-pill" href="#zone-bundle">📦 Bundle Zone</a>
          <a class="anchor-pill" href="#zone-discount">32% OFF</a>
          <a class="anchor-pill" href="#zone-discount">27% OFF</a>
          <a class="anchor-pill" href="#zone-discount">20% OFF</a>
          <a class="anchor-pill" href="#zone-how">How to Order</a>
          <a class="anchor-pill" href="#zone-faq">FAQ</a>
        </div>
      </nav>
    </el-affix>
  </template>

  <!-- ======= ZONE 1: FREE SHIPPING ======= -->
  <section
    :class="(tableListFree && tableListFree?.length > 0) || (tableListSeckill && tableListSeckill?.length > 0) ? '' : 'idnone'"
    class="zone zone-ship"
    id="zone-ship"
  >
    <div class="wrap">
      <template v-if="tableListFree && tableListFree?.length > 0">
        <div class="zone-head">
          <div>
            <span class="zone-kicker">Zone 01 · Free Shipping</span>
            <h2 class="zone-title">Best Sellers, Shipped Free</h2>
            <p class="zone-desc">
              Self-checkout friendly SKUs with the Free Shipping promise right on the card — no surprises after the product page.
            </p>
          </div>
          <a
            class="zone-link"
            @click="() => {
            let routeData = router.resolve({ path: '/purchase-freeshipping' });
            proxy?.fnOpenRoute(routeData);
          }"
          >
            View all →
          </a>
        </div>
        <div class="ship-note">📍 Free shipping to 5 designated countries</div>
      </template>
      <div class="flash-strip" id="daily-flash" :class="(tableListSeckill && tableListSeckill?.length > 0) ? '' : 'idnone'">
        <template v-if="tableListSeckill && tableListSeckill?.length > 0">
          <div class="flash-head">
            <h3>⚡ Daily Flash Deals</h3>
            <span class="flash-tag">Limited-Time · Ships With Your Order</span>
            <span class="flash-sub"> 4 rotating SKUs daily · while stock lasts </span>
          </div>
          <div class="flash-grid" v-loading="loadingSeckill">
            <article
              class="fcard"
              @click="router.push({ path: '/product-detail', query: { id: item?.id, titleStr: item?.productName  } })"
              v-for="item in tableListSeckill || []"
              :key="item?.id"
            >
              <div class="ph">
                <div style="width: 100%;height: 165px;overflow: hidden;background-color: #fff;">
                  <imageCom :src="item?.mainImgUrl" :resizeFlag="[]" :srcList="[]" fit="contain" :lazy="true" :watermarkFlag="true" />
                </div>
                <span class="flash-badge">FLASH</span>
              </div>
              <h3 class="text-uniline-two name">{{ item?.productName || '' }}</h3>
              <span class="ship-note2">📦 Ships with your order</span>
              <div class="text-uniline price-line">
                <span class="text-uniline now">
                  {{ (item?.activityPrice || item?.productPrice) ? proxy?.fnComCurrency(item.activityPrice || item.productPrice).divide(100).format() : '0' }}
                </span>
                <span class="text-uniline was">
                  {{ item?.productPrice ? proxy?.fnComCurrency(item.productPrice).divide(100).format() : '0' }}
                </span>
              </div>
              <template v-if="userStore?.userInfo?.userId">
                <template v-if="status === 'plan'">
                  <button class="flash-add">Wait a moment</button>
                </template>
                <template v-else-if="status === 'pre'">
                  <button class="flash-add">
                    <span>Countdown: </span>
                    <span>{{ timeObj.h }}</span>
                    <span>:</span>
                    <span>{{ timeObj.m }}</span>
                    <span>:</span>
                    <span>{{ timeObj.s }}</span>
                  </button>
                </template>
                <template v-else-if="status === 'on'">
                  <button @click.stop="fnSettlement(item)" class="flash-add">Grab Today's Deal</button>
                </template>
                <template v-else>
                  <button class="flash-add">Sold out</button>
                </template>
              </template>
              <template v-else>
                <button v-if="appStore.winW > proxy?.$winW" class="login-add" @click.stop="dialogStore.fnDialogLogin">Login</button>
                <button v-else class="login-add" @click.stop="router.push('/login')">Login</button>
              </template>
            </article>
          </div>
        </template>
      </div>
      <template v-if="tableListFree && tableListFree?.length > 0">
        <div class="product-grid" v-loading="loadingFree">
          <!-- card -->
          <article
            class="pcard"
            @click="router.push({ path: '/product-detail', query: { id: item?.id, titleStr: item?.productName  } })"
            v-for="item in tableListFree || []"
            :key="item?.id"
          >
            <div class="thumb">
              <div style="width: 100%;height: 210px;overflow: hidden;background-color: #fff;">
                <imageCom :src="item?.mainImgUrl" :resizeFlag="[]" :srcList="[]" fit="contain" :lazy="true" :watermarkFlag="true" />
              </div>
              <div class="badge-row">
                <span class="badge ship">Free Shipping</span>
                <span class="badge hot">Best Seller</span>
              </div>
            </div>
            <div class="body">
              <h3 class="text-uniline-two name">{{ item?.productName || '' }}</h3>
              <div class="meta">★★★★★ 5.0 · {{ item?.productModel || '' }}</div>
              <div class="text-uniline price-row">
                <span class="text-uniline price-now">
                  {{ (item?.activityPrice || item?.productPrice) ? proxy?.fnComCurrency(item.activityPrice || item.productPrice).divide(100).format() : '0' }}
                </span>
                <span class="text-uniline price-was">
                  {{ item?.productPrice ? proxy?.fnComCurrency(item.productPrice).divide(100).format() : '0' }}
                </span>
              </div>
              <template v-if="userStore?.userInfo?.userId">
                <div class="card-actions">
                  <button class="btn-cart" @click.stop="fnShopping(item)"><van-icon name="shopping-cart-o" />Add to Cart</button>
                  <button class="btn-buy" @click.stop="fnSettlement(item)">Buy Now</button>
                </div>
              </template>
              <template v-else>
                <button v-if="appStore.winW > proxy?.$winW" class="login-add" @click.stop="dialogStore.fnDialogLogin">Login</button>
                <button v-else class="login-add" @click.stop="router.push('/login')">Login</button>
              </template>
              <a class="quote-link" @click.stop="fnQuotation(item)">Request a Quote (bulk orders)</a>
            </div>
          </article>
        </div>
      </template>
    </div>
  </section>

  <!-- ======= ZONE 2: BUNDLES ======= -->
  <section :class="(tableListBundle && tableListBundle?.length > 0) ? '' : 'idnone'" class="zone zone-bundle" id="zone-bundle">
    <div class="wrap" v-if="tableListBundle && tableListBundle?.length > 0">
      <div class="zone-head">
        <div>
          <span class="zone-kicker">Zone 02 · Bundle Deals</span>
          <h2 class="zone-title">One-Click Department Packages</h2>
          <p class="zone-desc">
            Each bundle is a single SKU — see exactly what's inside, add the whole package to cart, and share the same checkout as regular items.
          </p>
        </div>
        <!-- <a
          class="zone-link"
          @click="() => {
            let routeData = router.resolve({ path: '/purchase-bundledeals' });
            proxy?.fnOpenRoute(routeData);
          }"
        >
          View all 6 packages →
        </a> -->
      </div>
      <div class="bundle-content" v-loading="loadingBundle">
        <TaocanView v-if="tableListBundle && tableListBundle?.length > 0" :bannerList="tableListBundle"></TaocanView>
      </div>
      <!-- <div class="bundle-grid" v-loading="loadingBundle">
        <article
          class="bcard"
          @click="router.push({ path: '/product-detail', query: { id: item?.id, titleStr: item?.productName  } })"
          v-for="item in tableListBundle || []"
          :key="item?.id"
        >
          <div class="b-img">
            <div style="width: 100%;height: 250px;overflow: hidden;background-color: #fff;">
              <imageCom :src="item?.mainImgUrl" :resizeFlag="[]" :srcList="[]" fit="contain" :lazy="true" :watermarkFlag="true" />
            </div>
            <span class="b-badge">View Package Contents</span>
          </div>
          <div class="b-body">
            <h3 class="text-uniline">{{ item?.productModel || '' }}</h3>
            <p class="text-uniline-two b-scene">{{ item?.productName || '' }}</p>
            <div class="b-items" v-for="(itemTwo, indexTwo) in item?.tcDec?.split('&')" :key="indexTwo">
              <div class="text-uniline b-item" v-if="parseFloat(itemTwo + '') < 4"><span class="sq">×1</span>{{ item || '' }}</div>
            </div>
            <div class="text-uniline b-price">
              <span class="text-uniline now">
                {{ (item?.activityPrice || item?.productPrice) ? proxy?.fnComCurrency(item.activityPrice || item.productPrice).divide(100).format() : '0' }}
              </span>
              <span class="text-uniline was">
                {{ item?.productPrice ? proxy?.fnComCurrency(item.productPrice).divide(100).format() : '0' }}
              </span>
              <span class="text-uniline save" v-if="item?.savePrice">
                SAVE
                {{ item?.savePrice ? proxy?.fnComCurrency(item.savePrice).divide(100).format() : '0' }}
              </span>
            </div>
            <template v-if="userStore?.userInfo?.userId">
              <div class="b-actions">
                <button class="btn-cart" @click.stop="fnShopping(item)"><van-icon name="shopping-cart-o" /> Add Package to Cart</button>
                <button class="btn-view">View Package</button>
              </div>
            </template>
            <template v-else>
              <button v-if="appStore.winW > proxy?.$winW" class="login-add" @click.stop="dialogStore.fnDialogLogin">Login</button>
              <button v-else class="login-add" @click.stop="router.push('/login')">Login</button>
            </template>
          </div>
        </article>
      </div> -->
    </div>
  </section>

  <!-- ======= ZONE 3: DISCOUNT TIERS ======= -->
  <section class="zone zone-discount" id="zone-discount">
    <div class="wrap">
      <div class="zone-head">
        <div>
          <span class="zone-kicker">Zone 03 · Tiered Discounts</span>
          <h2 class="zone-title">Single-Item Deals by Discount Tier</h2>
          <p class="zone-desc">
            Clear 32% / 27% / 20% tiers with unified badge components — original price, deal price and discount all visible on the card.
          </p>
        </div>
        <a
          class="zone-link"
          @click="() => {
            let routeData = router.resolve({ path: '/purchase-discount' });
            proxy?.fnOpenRoute(routeData);
          }"
        >
          View all →
        </a>
      </div>
      <div class="tab-bar">
        <button
          @click="discountTabsNav = item?.value || '0'"
          class="tab"
          :class="item?.value === discountTabsNav ? 'active' : ''"
          v-for="item in discountTabsList"
          :key="item?.value"
        >
          {{ item?.label || '' }}
        </button>
      </div>

      <div class="tab-panel show product-grid" v-loading="loadingDiscount">
        <article
          class="pcard"
          @click="router.push({ path: '/product-detail', query: { id: item?.id, titleStr: item?.productName  } })"
          v-for="item in tableListDiscount || []"
          :key="item?.id"
        >
          <div class="thumb">
            <div style="width: 100%;height: 210px;overflow: hidden;background-color: #fff;">
              <imageCom :src="item?.mainImgUrl" :resizeFlag="[]" :srcList="[]" fit="contain" :lazy="true" :watermarkFlag="true" />
            </div>
            <div class="badge-row" v-if="tableObjDiscount?.discount">
              <span class="badge off">-{{ tableObjDiscount?.discount }}%</span>
            </div>
          </div>
          <div class="body">
            <h3 class="text-uniline-two name">{{ item?.productName || '' }}</h3>
            <div class="meta">★★★★★ 5.0 · {{ item?.productModel || '' }}</div>
            <div class="text-uniline price-row">
              <span class="text-uniline price-now">
                {{ (item?.activityPrice || item?.productPrice) ? proxy?.fnComCurrency(item.activityPrice || item.productPrice).divide(100).format() : '0' }}
              </span>
              <span class="text-uniline price-was">
                {{ item?.productPrice ? proxy?.fnComCurrency(item.productPrice).divide(100).format() : '0' }}
              </span>
              <span class="save-chip" v-if="tableObjDiscount?.discount">-{{ tableObjDiscount?.discount }}%</span>
            </div>
            <template v-if="userStore?.userInfo?.userId">
              <div class="card-actions">
                <button class="btn-cart" @click.stop="fnShopping(item)"><van-icon name="shopping-cart-o" /> Add to Cart</button>
                <button class="btn-buy" @click.stop="fnSettlement(item)">Buy Now</button>
              </div>
            </template>
            <template v-else>
              <button v-if="appStore.winW > proxy?.$winW" class="login-add" @click.stop="dialogStore.fnDialogLogin">Login</button>
              <button v-else class="login-add" @click.stop="router.push('/login')">Login</button>
            </template>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- ======= HOW TO BUY ======= -->
  <section class="zone zone-how" id="zone-how">
    <div class="wrap">
      <div class="zone-head" style="justify-content:center;text-align:center">
        <div>
          <span class="zone-kicker">Online Ordering, Simplified</span>
          <h2 class="zone-title">From Browsing to Order in 4 Steps</h2>
          <p class="zone-desc" style="margin-left:auto;margin-right:auto">
            No quote requests, no waiting for a sales rep — check out directly. Need help? Our specialists are one tap away, without leaving the flow.
          </p>
        </div>
      </div>
      <div class="steps">
        <div class="step">
          <div class="sic">
            <el-icon style="font-size: 20px;color: #008016;"><Search /></el-icon>
          </div>
          <h4>Select Product</h4>
          <p>Browse festival zones, compare deal prices and badges right on the card — free shipping and discounts shown upfront.</p>
        </div>
        <div class="step">
          <div class="sic">
            <el-icon style="font-size: 20px;color: #008016;"><ShoppingTrolley /></el-icon>
          </div>
          <h4>Add to Cart</h4>
          <p>Items and whole bundles go into one shared cart. See merchandise total, applied discounts and free- shipping eligibility instantly.</p>
        </div>
        <div class="step">
          <div class="sic">
            <el-icon style="font-size: 20px;color: #008016;"><DocumentChecked /></el-icon>
          </div>
          <h4>Checkout</h4>
          <p>Confirm address, delivery method and pay with any of 6 supported methods — card, T/T, and regional options.</p>
        </div>
        <div class="step">
          <div class="sic">
            <el-icon style="font-size: 20px;color: #008016;"><DataLine /></el-icon>
          </div>
          <h4>Place Order</h4>
          <p>Get instant confirmation and track status anytime under My Orders. 18- month warranty starts on delivery.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ======= TRUST & BRAND ======= -->
  <section class="zone zone-trust" id="zone-trust">
    <div class="wrap">
      <div class="zone-head">
        <div>
          <span class="zone-kicker">Why Buy Direct on MEDWISH</span>
          <h2 class="zone-title" style="color:#fff">Purchase with Confidence</h2>
          <p class="zone-desc">Every festival order is backed by the same infrastructure that serves thousands of hospitals worldwide.</p>
        </div>
      </div>
      <div class="trust-grid">
        <div class="trust-card">
          <span class="tic">
            <el-icon style="font-size: 20px;color: #fff;"><PriceTag /></el-icon>
          </span>
          <div>
            <h5>Secure Payment</h5>
            <p>Escrow-protected transactions, 6 payment methods including card & T/T.</p>
          </div>
        </div>
        <div class="trust-card">
          <span class="tic">
            <el-icon style="font-size: 20px;color: #fff;"><Setting /></el-icon>
          </span>
          <div>
            <h5>18 Months Warranty</h5>
            <p>Extended coverage on all equipment, with spare- parts support.</p>
          </div>
        </div>
        <div class="trust-card">
          <span class="tic">
            <el-icon style="font-size: 20px;color: #fff;"><User /></el-icon>
          </span>
          <div>
            <h5>Technical Support</h5>
            <p>Local engineers in key markets, remote installation guidance included.</p>
          </div>
        </div>
        <div class="trust-card">
          <span class="tic">
            <el-icon style="font-size: 20px;color: #fff;"><Ship /></el-icon>
          </span>
          <div>
            <h5>Global Delivery</h5>
            <p>Door-to-door logistics with full export documentation handled.</p>
          </div>
        </div>
      </div>
      <div class="stats" ref="statWrapRef">
        <div class="stat">
          <div class="num"><el-statistic style="display: inline-block;" :value="numOneTransition" />+</div>
          <div class="lbl">Hospitals Served</div>
        </div>
        <div class="stat">
          <div class="num"><el-statistic style="display: inline-block;" :value="numTwoTransition" />+</div>
          <div class="lbl">Countries Covered</div>
        </div>
        <div class="stat">
          <div class="num"><el-statistic style="display: inline-block;" :value="numThreeTransition" /></div>
          <div class="lbl">Years in Medical Exports</div>
        </div>
        <div class="stat">
          <div class="num"><el-statistic style="display: inline-block;" :value="numFourTransition" /></div>
          <div class="lbl">Payment Methods</div>
        </div>
        <div class="stat">
          <div class="num"><el-statistic style="display: inline-block;" :value="numFiveTransition" />+</div>
          <div class="lbl">Department Solutions</div>
        </div>
      </div>
    </div>
  </section>

  <!-- ======= FAQ ======= -->
  <section class="zone zone-faq" id="zone-faq">
    <div class="wrap">
      <div class="zone-head" style="justify-content:center;text-align:center">
        <div>
          <span class="zone-kicker">Before You Order</span>
          <h2 class="zone-title">Frequently Asked Questions</h2>
        </div>
      </div>
      <div class="faq-list">
        <div class="faq-item" @click="faqObj[0] = !faqObj[0]" :class="faqObj[0] ? 'open' : ''">
          <button class="faq-q">Which countries qualify for free shipping during the festival?<span class="chev">▾</span></button>
          <div class="faq-a">
            <div>
              Free shipping applies to selected hot items shipped to 5–6 designated countries (final list to be announced at launch). Look for the
              green <b>Free Shipping</b> badge on the product card — eligibility is confirmed again in your cart before payment. Weight and item-range
              limits may apply.
            </div>
          </div>
        </div>
        <div class="faq-item" @click="faqObj[1] = !faqObj[1]" :class="faqObj[1] ? 'open' : ''">
          <button class="faq-q">How do the 32% / 27% / 20% discounts work?<span class="chev">▾</span></button>
          <div class="faq-a">
            <div>
              Each item in the festival belongs to one discount tier — 32%, 27% or 20% — shown as a red badge on the card. The deal price is final —
              no coupon needed, and the same price carries through the product page, cart and checkout automatically. Daily flash items are extra
              limited-time picks that ship together with your order.
            </div>
          </div>
        </div>
        <div class="faq-item" @click="faqObj[2] = !faqObj[2]" :class="faqObj[2] ? 'open' : ''">
          <button class="faq-q">What's included in a bundle, and how is it shipped?<span class="chev">▾</span></button>
          <div class="faq-a">
            <div>
              Each bundle is a single SKU with a fixed product list — open "View Package" to see every item, quantity and key parameter. Add the
              package to cart like any regular product; components ship together with consolidated export documentation.
            </div>
          </div>
        </div>
        <div class="faq-item" @click="faqObj[3] = !faqObj[3]" :class="faqObj[3] ? 'open' : ''">
          <button class="faq-q">Which payment methods can I use at checkout?<span class="chev">▾</span></button>
          <div class="faq-a">
            <div>
              We support 6 payment methods, including major credit/debit cards, T/T bank transfer and selected regional options. All transactions are
              escrow-protected, and pro-forma invoices are generated automatically for your records.
            </div>
          </div>
        </div>
        <div class="faq-item" @click="faqObj[4] = !faqObj[4]" :class="faqObj[4] ? 'open' : ''">
          <button class="faq-q">What warranty and after-sales support do I get?<span class="chev">▾</span></button>
          <div class="faq-a">
            <div>
              All equipment carries an 18-month warranty from delivery. Our technical team provides remote installation guidance, and local engineers
              are available in key markets for on-site support.
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ======= BOTTOM CTA ======= -->
  <section class="bottom-cta" id="bottom-cta">
    <div class="wrap">
      <h2>
        Deals End November 15.<br />
        Stock Is Allocated First-Come.
      </h2>
      <p>Lock in festival pricing on the equipment your facility needs — check out online in minutes, or keep browsing the zones above.</p>
      <div class="row">
        <a class="btn btn-primary" href="#zone-ship">Continue Shopping Deals →</a>
        <a class="btn btn-ghost" @click="router.push({ path: '/cart' });">Review My Cart</a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import moment from 'moment';
import { Toast } from "vant";
import { useI18n } from 'vue-i18n';
import NavBarView from "@/views/common/wrap/navBar.vue";
import TaocanView from "./taocan.vue";
import { useTransition } from '@vueuse/core';
import { trackCartAddClick } from "@/utils/track";
import { getProductListIndex, changeShoppingCart } from '@/api/shop/common';
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
import useDialogStore from '@/store/modules/dialog';
const { t } = useI18n();
const appStore = useAppStore();
const userStore = useUserStore();
const dialogStore = useDialogStore();
const route = useRoute();
const router = useRouter();

const instance = getCurrentInstance() as ComponentInternalInstance;
const proxy = instance.proxy as any;

// 导航
const fnComNavEvent = () => {
  // 获取导航项
  const navItems = document.querySelectorAll('.anchor-pill');
  // 获取所有区块
  const sections = document.querySelectorAll('section[id]');

  // 配置交叉观察器
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        // 清除所有active
        navItems.forEach(item => item.classList.remove('active'))
        // 找到对应导航，添加active
        const targetId = entry.target.getAttribute('id');
        const activeNav = document.querySelector(`.anchor-pill[href="#${targetId}"]`);
        if(activeNav) activeNav.classList.add('active');
      }
    })
  }, {
    rootMargin: "-20% 0px -70% 0px" // 中间区域触发，可微调：-20%顶部预留，-70%底部
  });

  // 监听所有区块
  sections.forEach(sec => observer.observe(sec));
}

// 秒杀活动
const timeObj = reactive({
  h: '00',
  m: '00',
  s: '00'
})
const status = ref('pre') // pre预热 / on抢购中 / sold售罄 / plan - 预热没反应
let timer = null as any;
function calcTime() {
  const now = moment()
  // 每天 09:00倒计时、10:00开始、10:10结束
  const today9 = moment().hour(14).minute(0).second(0).valueOf()
  const today10 = moment().hour(15).minute(0).second(0).valueOf()
  const today10_10 = moment().hour(15).minute(10).second(0).valueOf()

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
const loadingSeckill = ref(false as boolean);
const tableListSeckill = ref([] as any);
const fnSeckill = () => {
  loadingSeckill.value = true;
  getProductListIndex({
    pageNum: 1,
    pageSize: 4,
    id: 25,
    userId :userStore?.userInfo?.userId || '',
  }).then(res => {
    loadingSeckill.value = false;
    tableListSeckill.value = res?.data?.productVoList || [];
  }).catch(() => {
    loadingSeckill.value = false;
  })
}
fnSeckill();

// 包邮活动
const loadingFree = ref(false as boolean);
const tableListFree = ref([] as any);
const fnFreeShipping = () => {
  loadingFree.value = true;
  getProductListIndex({
    pageNum: 1,
    pageSize: 4,
    id: 24,
    userId :userStore?.userInfo?.userId || '',
  }).then(res => {
    loadingFree.value = false;
    tableListFree.value = res?.data?.productVoList || [];
  }).catch(() => {
    loadingFree.value = false;
  })
}
fnFreeShipping();

// 套餐活动
const loadingBundle = ref(false as boolean);
const tableListBundle = ref([] as any);
const fnBundleDeals = () => {
  loadingBundle.value = true;
  getProductListIndex({
    pageNum: 1,
    pageSize: 50,
    id: 23,
    userId :userStore?.userInfo?.userId || '',
   }).then(res => {
    loadingBundle.value = false;
    tableListBundle.value = res?.data?.productVoList || [];
  }).catch(() => {
    loadingBundle.value = false;
  })
}
fnBundleDeals();

// 促销百分比活动
const discountTabsList = ref([
  {
    label: '32% OFF',
    disc: '42 items · deepest cuts',
    value: '22',
  },
  {
    label: '27% OFF',
    disc: '118 items',
    value: '21',
  },
  {
    label: '20% OFF',
    disc: '160+ items',
    value: '20'
  }
] as any);
const discountTabsNav = ref('22' as any);
const loadingDiscount = ref(false as boolean);
const tableListDiscount = ref([] as any);
const tableObjDiscount = ref({} as any);
const fnDiscount = (id: any = '') => {
  if(!id) return;
  loadingDiscount.value = true;
  getProductListIndex({
    pageNum: 1,
    pageSize: 4,
    id: id,
    userId :userStore?.userInfo?.userId || '',
  }).then(res => {
    loadingDiscount.value = false;
    tableObjDiscount.value = res?.data || {};
    tableListDiscount.value = res?.data?.productVoList || [];
  }).catch(() => {
    loadingDiscount.value = false;
  })
}
watch(() => discountTabsNav.value, (val) => {
  fnDiscount(val);
}, { deep: true, immediate: true });

/* 辅助 */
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
      message: t('common.successOperation')
    });
    // getList(); // 不需要刷新
    userStore.fnCartCount(); // 记录购物车数量
  }).catch(() => {
    Toast.clear();
  })
}
// 结算
const fnSettlement = (item: any) => {
  if (!item?.id) return;
  router.push({
    path: '/settlement',
    query: {
      id: item?.id,
      count: 1,
      productSelectionIds: '',
      pointexchangeFlag: ''
    }
  })
}
// 询价
const fnQuotation = (item: any) => {
  dialogStore.openDialog({
    title: t("quotation.titleStr"),
    class: "com-dialog-box com-dialog-title com-dialog-pull",
    router: "quotationView",
    width: "500px",
    pares: item || {}
  });
}

//  ----------------------------------- 以下静态部分

/* TRUST & BRAND */
const numOne = ref(0 as number);
const numOneTransition = useTransition(numOne, {
  duration: 1500,
});
const numTwo = ref(0 as number);
const numTwoTransition = useTransition(numTwo, {
  duration: 1500,
});
const numThree = ref(0 as number);
const numThreeTransition = useTransition(numThree, {
  duration: 1500,
});
const numFour = ref(0 as number);
const numFourTransition = useTransition(numFour, {
  duration: 1500,
});
const numFive = ref(0 as number);
const numFiveTransition = useTransition(numFive, {
  duration: 1500,
});
// 滚动
const statWrapRef = ref<any>(null);
let observer: IntersectionObserver | null = null;
const fnObserverFun = () => {
  if (!statWrapRef.value) return
  observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0]
      if (entry.isIntersecting) {
        // 具体
        numOne.value = 4500;
        numTwo.value = 150;
        numThree.value = 20;
        numFour.value = 6;
        numFive.value = 14;
      } else {
        numOne.value = 0;
        numTwo.value = 0;
        numThree.value = 0;
        numFour.value = 0;
        numFive.value = 0;
      }
    },
    {
      threshold: 0.2
    }
  )
  observer.observe(statWrapRef.value);
}

/* FAQ */
const faqObj = ref({
  0: false,
  1: false,
  2: false,
  3: false,
  4: false,
});

onMounted(() => {
  // 秒杀
  calcTime();
  timer = setInterval(calcTime, 1000);
  // 导航
  fnComNavEvent();
  // 滚动
  fnObserverFun();

})
onUnmounted(() => {
  clearInterval(timer);
  observer?.disconnect();
})
</script>

<style lang="scss" scoped>
html{scroll-behavior:smooth}
body{font-family:"Sora",sans-serif;color:#14201a;background:#f6f3ea;font-size:16px;line-height:1.6;-webkit-font-smoothing:antialiased}
img{max-width:100%;display:block}
a{text-decoration:none;color:inherit}
button{font-family:inherit;cursor:pointer;border:none}
.wrap{max-width:1240px;margin:0 auto;padding:0 32px}

/* ============ TOP UTILITY BAR ============ */
.topbar{background:#0b3d16;color:#cfe3d2;font-size:12.5px;letter-spacing:.04em}
.topbar .wrap{display:flex;justify-content:space-between;align-items:center;height:36px}
.topbar a{color:#eaf5ec;opacity:.85}
.topbar a:hover{opacity:1}
.topbar .dot{margin:0 10px;opacity:.4}

/* ============ HEADER ============ */
.site-header{background:#fff;border-bottom:1px solid #e6e2d4;position:sticky;top:0;z-index:60}
.site-header .wrap{display:flex;align-items:center;gap:28px;height:68px}
.logo{font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:24px;color:#008016;letter-spacing:-.02em;display:flex;align-items:center;gap:8px}
.logo .cross{width:26px;height:26px;border-radius:7px;background:#008016;display:grid;place-items:center;color:#fff;font-size:16px;font-weight:800}
.search{flex:1;display:flex;max-width:520px;border:2px solid #008016;border-radius:999px;overflow:hidden;background:#fff}
.search input{flex:1;border:none;outline:none;padding:10px 18px;font-size:14px;font-family:"Sora",sans-serif;color:#14201a}
.search button{background:#008016;color:#fff;padding:0 22px;font-weight:600;font-size:14px}
.header-nav{display:flex;gap:22px;font-size:14px;font-weight:500;color:#33443a;align-items:center}
.header-nav .cart{position:relative}
.cart-count{position:absolute;top:-8px;right:-10px;background:#F45A0A;color:#fff;font-size:10.5px;font-weight:700;min-width:17px;height:17px;border-radius:999px;display:grid;place-items:center;padding:0 4px}

/* ============ HERO ============ */
.hero{position:relative;background:
    linear-gradient(95deg,rgba(6,52,15,.94) 0%,rgba(6,52,15,.82) 34%,rgba(6,52,15,.5) 58%,rgba(6,52,15,.22) 82%,rgba(6,52,15,.35) 100%),
    #008016;
  color:#fff;overflow:hidden}
.hero::before{content:"";position:absolute;inset:0;
  background-image:radial-gradient(rgba(255,255,255,.10) 1.5px,transparent 1.5px);
  background-size:26px 26px;mask-image:linear-gradient(to bottom,transparent,black 20%,black 80%,transparent)}
.hero .wrap{position:relative;display:grid;grid-template-columns:1.05fr .95fr;gap:36px;align-items:center;padding:40px 32px 48px}
.hero-eyebrow{display:inline-flex;align-items:center;gap:10px;background:rgba(0,0,0,.22);border:1px solid rgba(255,255,255,.25);
  padding:7px 16px;border-radius:999px;font-size:12.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase}
.hero-eyebrow .pulse{width:8px;height:8px;border-radius:50%;background:#FFD200;box-shadow:0 0 0 0 rgba(255,210,0,.7);animation:pulse 2s infinite}
@keyframes pulse{70%{box-shadow:0 0 0 9px rgba(255,210,0,0)}100%{box-shadow:0 0 0 0 rgba(255,210,0,0)}}
.hero h1{font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",sans-serif;font-weight:700;font-size:clamp(34px,4.4vw,56px);line-height:1.06;letter-spacing:-.035em;margin:16px 0 6px}
.hero h1 .hl{color:#FFD200}
.hero-off{font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",sans-serif;font-weight:800;font-size:clamp(26px,3.2vw,42px);letter-spacing:-.02em;color:#FFD200;margin-top:8px}
.hero-off b{font-size:1.35em}
.hero-sub{font-size:15.5px;color:rgba(255,255,255,.92);max-width:480px;margin:10px 0 4px}
.hero-dates{display:inline-flex;align-items:center;gap:8px;margin-top:10px;background:#FFD200;color:#3a2c00;
  font-weight:700;font-size:13px;padding:6px 14px;border-radius:9px;transform:rotate(-1.2deg);box-shadow:0 5px 14px rgba(0,0,0,.25)}
.hero-ctas{display:flex;gap:12px;margin-top:20px;flex-wrap:wrap}
.btn{display:inline-flex;align-items:center;gap:9px;font-weight:700;border-radius:12px;transition:transform .12s ease,box-shadow .12s ease}
.btn:active{transform:scale(.97)}
.btn-primary{background:#FFD200;color:#20260a;font-size:15px;padding:13px 24px;box-shadow:0 8px 24px rgba(255,210,0,.35)}
.btn-primary:hover{box-shadow:0 10px 30px rgba(255,210,0,.5);transform:translateY(-1px)}
.btn-ghost{background:rgba(255,255,255,.12);color:#fff;border:1.5px solid rgba(255,255,255,.55);font-size:14px;padding:12px 22px}
.btn-ghost:hover{background:rgba(255,255,255,.2)}
.hero-visual{position:relative;max-width:500px;justify-self:end;width:100%}
.hero-card{background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.22);border-radius:20px;
  backdrop-filter:blur(8px);padding:16px;box-shadow:0 24px 48px rgba(0,40,10,.35)}
.hero-card-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.mini-deal{background:#fff;color:#14201a;border-radius:12px;padding:10px;position:relative;overflow:hidden}
.mini-deal .tag{position:absolute;top:8px;left:-1px;background:#F45A0A;color:#fff;font-size:10px;font-weight:800;padding:2px 9px;border-radius:0 7px 7px 0}
.mini-deal .thumb{height:56px;border-radius:8px;background:linear-gradient(135deg,#eef7ee,#dcefdc);display:grid;place-items:center;margin-bottom:8px}
.mini-deal .thumb svg{width:44px;height:33px}
.mini-deal .name{font-size:11.5px;font-weight:600;line-height:1.3;min-height:30px}
.mini-deal .price{font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:15px;color:#F45A0A;margin-top:3px}
.mini-deal .price s{font-size:11px;color:#9aa79d;font-weight:500;margin-left:5px}
.float-badge{position:absolute;background:#FFD200;color:#E53B18;font-family:"Bricolage Grotesque",sans-serif;font-weight:800;text-align: center;
  padding:9px 16px;border-radius:13px;box-shadow:0 12px 26px rgba(0,0,0,.3);transform:rotate(-4deg)}
.float-badge.b1{bottom:33px;right:0;font-size:36px}
.float-badge.b2{bottom:-13px;left:-12px;font-size:12.5px;transform:rotate(-3deg);background:#fff;color:#005a10}
.hero-strip{position:relative;background:rgba(0,0,0,.18);border-top:1px solid rgba(255,255,255,.15)}
.hero-strip .wrap{display:flex;justify-content:space-between;gap:20px;padding:10px 32px;font-size:12.5px;font-weight:600;flex-wrap:wrap}
.hero-strip span{display:inline-flex;align-items:center;gap:8px}

/* ============ BENEFIT BAR ============ */
.benefits{background:#FFD200}
.benefits .wrap{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;padding:16px 32px}
.benefit{display:flex;align-items:center;gap:12px;color:#33280a;font-weight:700;font-size:14.5px}
.benefit .ic{width:38px;height:38px;flex:none;border-radius:11px;background:#fff;display:grid;place-items:center;box-shadow:0 3px 8px rgba(0,0,0,.12)}
.benefit small{display:block;font-weight:500;font-size:11.5px;color:#6b5a1a}

/* ============ ANCHOR NAV ============ */
.anchor-nav{position:relative;background:rgba(253,249,239,.92);backdrop-filter:blur(10px);border-bottom:1px solid #e9e4d2}
.anchor-nav .wrap{display:flex;gap:8px;overflow-x:auto;padding:12px 32px;scrollbar-width:none}
.anchor-nav::-webkit-scrollbar{display:none}
.anchor-pill{flex:none;padding:9px 20px;border-radius:999px;font-size:13.5px;font-weight:600;color:#40513f;border:1.5px solid transparent;transition:.15s}
.anchor-pill:hover{border-color:#008016;color:#005a10}
.anchor-pill.hot{background:#F45A0A;color:#fff}
.anchor-pill.active{background:#008016;color:#fff}

/* ============ DAILY FLASH (内嵌于单品折扣区) ============ */
.flash-strip{background:linear-gradient(135deg,#d1540a 0%,#F45A0A 55%,#ff8c1a 130%);border-radius:20px;
  padding:22px 22px 24px;margin-bottom:30px;color:#fff;box-shadow:0 14px 34px rgba(209,84,10,.22)}
.flash-head{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:16px}
.flash-head h3{font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:clamp(19px,2.2vw,24px);letter-spacing:-.01em}
.flash-tag{background:#FFD200;color:#7a2c00;font-size:11.5px;font-weight:800;padding:4px 12px;border-radius:7px;letter-spacing:.05em;text-transform:uppercase;transform:rotate(-1.5deg)}
.flash-sub{font-size:12px;color:rgba(255,255,255,.85);margin-left:auto;font-weight:600}
.flash-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.fcard{background:#fff;color:#14201a;border-radius:14px;padding:12px;position:relative;display:flex;flex-direction:column;box-shadow:0 10px 26px rgba(90,10,0,.25);transition:transform .15s}
.fcard:hover{transform:translateY(-4px)}
.fcard .ph{position:relative;border-radius:10px;aspect-ratio:4/2.6;background:linear-gradient(140deg,#fdf3ef,#fde9e0);display:grid;place-items:center;overflow:hidden}
.fcard .ph svg{width:52%}
.fcard .flash-badge{position:absolute;top:8px;left:8px;background:#F45A0A;color:#fff;font-size:10px;font-weight:800;padding:4px 9px;border-radius:6px;letter-spacing:.05em}
.fcard .name{font-size:13px;font-weight:600;line-height:1.35;margin:10px 2px 2px;min-height:36px}
.fcard .ship-note2{display:inline-flex;align-items:center;gap:5px;font-size:10.5px;font-weight:700;color:#d1540a;background:#fdeee8;border-radius:999px;padding:3px 9px;margin:6px 2px 0;align-self:flex-start}
.fcard .price-line{display:flex;align-items:center;gap:7px;margin:8px 2px 0}
.fcard .now{font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:18px;color:#F45A0A}
.fcard .was{font-size:11px;color:#a3ada4;text-decoration:line-through}
.fcard .flash-add{margin-top:10px;width:100%;background:#F45A0A;color:#fff;font-weight:700;font-size:13px;padding:10px;border-radius:9px;transition:.15s}
.fcard .flash-add:hover{background:#d1540a}
.fcard .flash-add.added{background:#008016}
@media(max-width:1080px){.flash-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:640px){.flash-grid{grid-template-columns:repeat(1,1fr)}.flash-sub{margin-left:0;width:100%}}

/* ============ SECTION SHELL ============ */
section.zone{padding:64px 0 72px;scroll-margin-top:130px}
.zone-head{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;margin-bottom:30px;flex-wrap:wrap}
.zone-kicker{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;padding:6px 14px;border-radius:8px}
.zone-title{font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:clamp(30px,3.6vw,44px);letter-spacing:-.02em;line-height:1.1;margin-top:10px}
.zone-desc{color:#5c6b60;font-size:15px;max-width:560px;margin-top:8px}
.zone-link{font-weight:700;color:#005a10;font-size:14.5px;display:inline-flex;align-items:center;gap:6px;border-bottom:2px solid #FFD200;padding-bottom:2px}

/* ============ PRODUCT CARDS ============ */
.product-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
.pcard{background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 2px 6px rgba(11,61,22,.08),0 12px 32px rgba(11,61,22,.10);display:flex;flex-direction:column;
  transition:transform .18s ease,box-shadow .18s ease;position:relative}
.pcard:hover{transform:translateY(-5px);box-shadow:0 4px 10px rgba(11,61,22,.14),0 20px 48px rgba(11,61,22,.18)}
.pcard .thumb{position:relative;aspect-ratio:4/3;background:linear-gradient(140deg,#f0f7f0,#dfeddf);display:grid;place-items:center}
.pcard .thumb svg{width:62%;height:auto}
.badge-row{position:absolute;top:12px;left:12px;display:flex;flex-direction:column;gap:6px;align-items:flex-start}
.badge{font-size:11px;font-weight:800;letter-spacing:.05em;padding:4px 10px;border-radius:7px;color:#fff;text-transform:uppercase}
.badge.ship{background:#008016}
.badge.off{background:#F45A0A}
.badge.bundle{background:#6c3df4}
.badge.hot{background:#FF6B00}
.pcard .body{padding:16px 16px 18px;display:flex;flex-direction:column;flex:1}
.pcard .name{font-weight:600;font-size:15px;line-height:1.4;min-height:42px}
.pcard .meta{font-size:12px;color:#5c6b60;margin-top:5px;display:flex;align-items:center;gap:6px}
.price-row{display:flex;align-items:baseline;gap:8px;margin-top:12px}
.price-now{font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:23px;color:#F45A0A;letter-spacing:-.01em}
.price-now .cur{font-size:14px;margin-right:1px}
.price-was{font-size:13px;color:#9aa79d;text-decoration:line-through}
.save-chip{margin-left:auto;font-size:11px;font-weight:800;color:#005a10;background:#e4f2e4;padding:3px 9px;border-radius:999px}
.card-actions{display:flex;gap:8px;margin-top:14px}
.btn-cart{flex:1;background:#008016;color:#fff;font-weight:700;font-size:14px;padding:11px 0;border-radius:10px;display:flex;align-items:center;justify-content:center;gap:7px;transition:.15s}
.btn-cart:hover{background:#005a10}
.btn-cart.added{background:#FF6B00}
.btn-buy{background:#FFD200;color:#2c2408;font-weight:800;font-size:14px;padding:11px 16px;border-radius:10px;transition:.15s}
.btn-buy:hover{filter:brightness(1.05)}
.quote-link{display:block;text-align:center;font-size:12.5px;color:#5c6b60;margin-top:10px;text-decoration:underline;text-underline-offset:3px}
.quote-link:hover{color:#005a10}

/* ============ ZONE THEMES ============ */
.zone-ship{background:linear-gradient(180deg,#e4f2e4 0%,#f6f3ea 78%)}
.zone-ship .zone-kicker{background:#008016;color:#fff}
.ship-note{display:inline-flex;align-items:center;gap:8px;background:#fff;border:1.5px dashed #008016;color:#005a10;
  font-size:13px;font-weight:600;padding:8px 16px;border-radius:10px;margin-bottom:26px}

.zone-bundle{background:linear-gradient(160deg,#123f1e 0%,#0b3d16 55%,#123f1e 100%);color:#fff}
.zone-bundle .zone-kicker{background:#FFD200;color:#3a2c00}
.zone-bundle .zone-desc{color:rgba(255,255,255,.72)}
.zone-bundle .zone-link{color:#FFD200;border-color:rgba(255,210,0,.4)}
.bundle-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.bcard{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.16);border-radius:22px;padding:0;
  backdrop-filter:blur(6px);display:flex;flex-direction:column;transition:.18s;position:relative;overflow:hidden}
.bcard:hover{background:rgba(255,255,255,.10);transform:translateY(-4px)}
.bcard.featured{background:linear-gradient(150deg,rgba(255,210,0,.16),rgba(255,255,255,.07));border-color:rgba(255,210,0,.5)}
.b-img{position:relative;aspect-ratio:3/2;overflow:hidden;background:#eef5ee}
.b-img img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .35s ease}
.bcard:hover .b-img img{transform:scale(1.045)}
.b-img .b-badge{position:absolute;top:14px;left:14px;box-shadow:0 4px 12px rgba(0,0,0,.3)}
.b-img .b-count{position:absolute;top:14px;right:14px;background:rgba(11,29,17,.72);color:#FFD200;
  padding:5px 12px;border-radius:999px;font-size:12px;font-weight:700;backdrop-filter:blur(4px)}
.b-body{padding:20px 22px 22px;display:flex;flex-direction:column;flex:1}
.bcard .b-badge{background:#6c3df4;color:#fff;font-size:11px;font-weight:800;padding:5px 12px;border-radius:8px;letter-spacing:.06em;text-transform:uppercase}
.bcard h3{font-family:"Bricolage Grotesque",sans-serif;font-weight:700;font-size:21px;line-height:1.25;margin:2px 0 6px;letter-spacing:-.01em}
.bcard .b-scene{font-size:13.5px;color:rgba(255,255,255,.7);min-height:44px}
.b-items{margin:16px 0;display:flex;flex-direction:column;gap:7px}
.b-item{display:flex;align-items:center;gap:9px;font-size:13px;color:rgba(255,255,255,.85)}
.b-item .sq{width:26px;height:26px;flex:none;border-radius:7px;background:rgba(255,255,255,.12);display:grid;place-items:center;font-size:12px}
.b-price{display:flex;align-items:baseline;gap:10px;margin-top:auto;padding-top:14px;border-top:1px dashed rgba(255,255,255,.2)}
.b-price .now{font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:27px;color:#FFD200}
.b-price .was{font-size:13px;color:rgba(255,255,255,.5);text-decoration:line-through}
.b-price .save{margin-left:auto;background:#F45A0A;color:#fff;font-size:11.5px;font-weight:800;padding:4px 10px;border-radius:999px}
.b-actions{display:flex;gap:10px;margin-top:16px}
.b-actions .btn-cart{background:#FFD200;color:#2c2408}
.b-actions .btn-cart:hover{filter:brightness(1.06)}
.b-actions .btn-view{background:transparent;border:1.5px solid rgba(255,255,255,.4);color:#fff;font-weight:600;font-size:14px;padding:11px 16px;border-radius:10px}
.b-actions .btn-view:hover{border-color:#fff}

/* ============ DISCOUNT TABS ============ */
.zone-discount{background:#fdf9ef}
.zone-discount .zone-kicker{background:#F45A0A;color:#fff}
.tab-bar{display:flex;gap:10px;margin-bottom:28px;flex-wrap:wrap}
.tab{padding:12px 28px;border-radius:999px;font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:17px;border:2px solid #ddd6c2;color:#6a7268;background:#fff;transition:.15s}
.tab small{font-family:"Sora",sans-serif;font-weight:500;font-size:11.5px;display:block;letter-spacing:.02em}
.tab.active{background:#F45A0A;border-color:#F45A0A;color:#fff;box-shadow:0 8px 22px rgba(244,90,10,.3)}
.tab-panel{display:none}
.tab-panel.show{display:grid;animation:fadeUp .35s ease}
@keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}

/* ============ HOW TO BUY ============ */
.zone-how{background:linear-gradient(180deg,#f6f3ea 0%,#e4f2e4 100%)}
.zone-how .zone-kicker{background:#0b3d16;color:#FFD200}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;counter-reset:step}
.step{background:#fff;border-radius:18px;padding:26px 22px;box-shadow:0 2px 6px rgba(11,61,22,.08),0 12px 32px rgba(11,61,22,.10);position:relative}
.step::before{counter-increment:step;content:counter(step);position:absolute;top:-16px;left:22px;
  width:36px;height:36px;border-radius:12px;background:#008016;color:#fff;font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:17px;
  display:grid;place-items:center;box-shadow:0 6px 14px rgba(0,128,22,.35)}
.step h4{font-family:"Bricolage Grotesque",sans-serif;font-weight:700;font-size:17px;margin:10px 0 6px}
.step p{font-size:13px;color:#5c6b60;line-height:1.55}
.step .sic{width:44px;height:44px;border-radius:12px;background:#e4f2e4;display:grid;place-items:center;margin-top:6px}

/* ============ TRUST ============ */
.zone-trust{background:#0b3d16;color:#fff}
.zone-trust .zone-kicker{background:rgba(255,210,0,.15);color:#FFD200;border:1px solid rgba(255,210,0,.35)}
.zone-trust .zone-desc{color:rgba(255,255,255,.65)}
.trust-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.trust-card{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.13);border-radius:16px;padding:22px;display:flex;gap:14px;align-items:flex-start}
.trust-card .tic{width:44px;height:44px;flex:none;border-radius:12px;background:rgba(255,210,0,.14);display:grid;place-items:center}
.trust-card h5{font-family:"Bricolage Grotesque",sans-serif;font-size:16px;font-weight:700}
.trust-card p{font-size:12.5px;color:rgba(255,255,255,.6);margin-top:3px;line-height:1.5}
.stats{display:grid;grid-template-columns:repeat(5,1fr);gap:14px;margin-top:40px;border-top:1px solid rgba(255,255,255,.12);padding-top:36px}
.stat{text-align:center}
.stat .num{font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:clamp(26px,3vw,38px);color:#FFD200;letter-spacing:-.02em}
.stat .lbl{font-size:12.5px;color:rgba(255,255,255,.6);margin-top:4px;letter-spacing:.04em}
:deep.stat .num {
  .el-statistic__number {
    font-family: "Bricolage Grotesque", sans-serif;
    font-weight: 800;
    font-size: clamp(26px, 3vw, 38px);
    color: #FFD200;
    letter-spacing: -0.02em;
  }
}
/* ============ FAQ ============ */
.zone-faq{background:#f6f3ea}
.zone-faq .zone-kicker{background:#FF6B00;color:#fff}
.faq-list{max-width:820px;margin:0 auto;display:flex;flex-direction:column;gap:12px}
.faq-item{background:#fff;border-radius:14px;box-shadow:0 2px 6px rgba(11,61,22,.08),0 12px 32px rgba(11,61,22,.10);overflow:hidden}
.faq-q{width:100%;display:flex;justify-content:space-between;align-items:center;gap:16px;text-align:left;
  padding:19px 24px;font-weight:600;font-size:15.5px;background:none;color:#14201a}
.faq-q .chev{flex:none;width:28px;height:28px;border-radius:9px;background:#e4f2e4;display:grid;place-items:center;transition:transform .25s;color:#005a10}
.faq-item.open .chev{transform:rotate(180deg);background:#008016;color:#fff}
.faq-a{max-height:0;overflow:hidden;transition:max-height .3s ease;color:#5c6b60;font-size:14px}
.faq-a>div{padding:0 24px 20px}
.faq-item.open .faq-a {
  max-height: none;
}

/* ============ BOTTOM CTA ============ */
.bottom-cta{background:linear-gradient(120deg,#008016 0%,#00a523 60%,#008016 100%);position:relative;overflow:hidden;color:#fff}
.bottom-cta::before{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.12) 1.5px,transparent 1.5px);background-size:24px 24px}
.bottom-cta .wrap{position:relative;text-align:center;padding:72px 32px}
.bottom-cta h2{font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:clamp(30px,4vw,50px);letter-spacing:-.02em}
.bottom-cta p{margin:14px auto 28px;max-width:520px;color:rgba(255,255,255,.88);font-size:16px}
.bottom-cta .row{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}

/* ============ FOOTER ============ */
footer{background:#0a2c11;color:#9db8a3;font-size:13px}
footer .wrap{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:36px;padding:52px 32px 36px}
footer h6{color:#fff;font-size:14px;font-weight:700;margin-bottom:14px;letter-spacing:.03em}
footer li{list-style:none;margin-bottom:9px}
footer a:hover{color:#fff}
.footer-note{border-top:1px solid rgba(255,255,255,.1);padding:20px 32px;text-align:center;font-size:12px;color:#7b957f}

/* ============ FLOATING ASSIST ============ */
.float-assist{position:fixed;right:22px;bottom:22px;z-index:80;display:flex;flex-direction:column;gap:10px}
.float-btn{display:flex;align-items:center;gap:10px;background:#fff;border-radius:999px;padding:12px 18px 12px 12px;
  box-shadow:0 10px 30px rgba(11,61,22,.25);font-size:13.5px;font-weight:700;color:#14201a;border:1px solid #e6e2d4;transition:.15s}
.float-btn:hover{transform:translateY(-2px)}
.float-btn .wa{width:34px;height:34px;border-radius:50%;background:#25d366;display:grid;place-items:center}
.float-btn.secondary .wa{background:#008016}

/* ============ TOAST ============ */
.toast{position:fixed;left:50%;bottom:34px;transform:translate(-50%,80px);background:#14201a;color:#fff;
  padding:13px 26px;border-radius:12px;font-size:14px;font-weight:600;box-shadow:0 14px 34px rgba(0,0,0,.3);
  opacity:0;transition:.3s;z-index:99;display:flex;align-items:center;gap:10px}
.toast.show{transform:translate(-50%,0);opacity:1}

/* ============ RESPONSIVE ============ */
@media(max-width:1080px){
  .product-grid{grid-template-columns:repeat(2,1fr)}
  .bundle-grid{grid-template-columns:1fr 1fr}
  .steps{grid-template-columns:repeat(2,1fr)}
  .trust-grid{grid-template-columns:repeat(2,1fr)}
  .stats{grid-template-columns:repeat(3,1fr);gap:26px}
  .hero .wrap{grid-template-columns:1fr;padding:36px 32px 48px}
  .hero-visual{max-width:520px;justify-self:start}
  footer .wrap{grid-template-columns:1fr 1fr}
}
@media(max-width:640px){
  .wrap{padding:0 18px}
  .site-header .wrap{gap:14px}
  .header-nav{display:none}
  .benefits .wrap{grid-template-columns:1fr 1fr;gap:12px}
  .product-grid,.bundle-grid,.steps,.trust-grid{grid-template-columns:1fr}
  .topbar{display:none}
  footer .wrap{grid-template-columns:1fr;padding:40px 18px}
  .float-assist{right:14px;bottom:14px}
  .float-btn span{display:none}
}
@media (prefers-reduced-motion:reduce){
  *{animation:none!important;transition:none!important}
  html{scroll-behavior:auto}
}
.hero-left {
  position: relative;
  &::before {
    content: '';
    position: absolute;
    left: -54px;
    top: 24px;
    width: 10px;
    height: 33px;
    background: #FFD423;
    border-radius: 2px;
    transform: rotate(45deg);
  }
  &::after {
    content: '';
    position: absolute;
    left: -96px;
    bottom: 63px;
    width: 9px;
    height: 23px;
    background: #FFD423;
    border-radius: 2px;
    transform: rotate(-45deg);
  }
}
@media(max-width: 750px){
  .hero-left {
    &::before,
    &::after {
      display: none;
    }
  }
}
// 秒杀
.count-down {
  font-size: 20px;
}
// 样式优化
.fcard .price-line {
  display: block;
  width: 100%;
  overflow: hidden;
  span {
    display: inline-block;
    vertical-align: top;
    max-width: 50%;
    margin-left: 3px;
    &:first-child {
      margin-left: 0;
    }
  }
  .was {
    margin-top: 7px;
  }
}
.price-row {
  display: block;
  width: 100%;
  overflow: hidden;
  position: relative;
  .save-chip {
    float: right;
    margin-top: 4px;
  }
  .price-now,
  .price-was {
    display: inline-block;
    vertical-align: top;
    max-width: calc(50% - 25px);
    padding-right: 3px;
    box-sizing: border-box;
  }
  .price-was {
    margin-top: 7px;
  }
}
#zone-ship {
  .price-row {
    .price-now,
    .price-was {
      max-width: 50%;
    }
  }
}
.b-price {
  display: block;
  width: 100%;
  overflow: hidden;
  position: relative;
  span {
    display: inline-block;
    vertical-align: top;
    max-width: calc(100% / 3);
    padding-left: 3px;
    box-sizing: border-box;
    &:first-child {
      padding-left: 0;
    }
  }
  .was {
    margin-top: 13px;
  }
}
.login-add {
  margin-top: 10px;
  width: 100%;
  background: #F45A0A;
  color: #fff;
  font-weight: 700;
  font-size: 13px;
  padding: 10px;
  border-radius: 9px;
  transition: 0.15s;
}
.idnone {
  display: none !important;
}
.pcard .thumb {
  background: #fff;
}
</style>
