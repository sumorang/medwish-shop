<template>
  <div class="swiper-box">
    <swiper
      :modules="swiperActivityTopKeyModules"
      :slides-per-view="'auto'"
      :space-between="0"
      :loop="false"
      :autoplay="{ delay: 3000, stopOnLastSlide: false, disableOnInteraction: false }"
      navigation
      class="swiper-wrap swiperActivityTop"
      ref="swiperActivityTop"
      :key="swiperActivityTopKey"
      :lazy="{
        loadPrevNext: true,
        loadPrevNextAmount: 2,
        loadOnTransitionStart: true
      }"
      :watchSlidesProgress="true"
      :watchSlidesVisibility="true"
    >
      <swiper-slide v-for="item in bannerList" :key="item.id">
        <article class="bcard" @click="fnProductDetailClick(item)">
          <div class="b-img">
            <div style="width: 100%;height: 250px;overflow: hidden;background-color: #fff;">
              <imageCom :src="item?.mainImgUrl" :resizeFlag="[]" :srcList="[]" fit="cover" :lazy="false" :watermarkFlag="true" />
            </div>
            <span class="b-badge">View Package Contents</span>
          </div>
          <div class="b-body">
            <h3 class="text-uniline">{{ item?.productModel || '' }}</h3>
            <p class="text-uniline-two b-scene">{{ item?.productName || '' }}</p>
            <div class="b-items-box">
              <div class="b-items" v-for="(itemTwo, indexTwo) in (item?.tcDec ? (item?.tcDec + '') : '')?.split('&')" :key="indexTwo">
                <div class="text-uniline b-item">
                  <span class="sq">×1</span>
                  {{ itemTwo || '' }}
                </div>
              </div>
            </div>
            <div class="text-uniline b-price">
              <div class="text-uniline now">
                {{ (item?.activityPrice || item?.productPrice) ? fnComCurrency(item.activityPrice || item.productPrice).divide(100).format() : '0' }}
              </div>
              <!-- <span class="text-uniline now">
                {{ (item?.activityPrice || item?.productPrice) ? fnComCurrency(item.activityPrice || item.productPrice).divide(100).format() : '0' }}
              </span> -->
              <!-- <span class="text-uniline was">
                {{ item?.productPrice ? fnComCurrency(item.productPrice).divide(100).format() : '0' }}
              </span>
              <span class="text-uniline save" v-if="item?.savePrice">
                SAVE
                {{ item?.savePrice ? fnComCurrency(item.savePrice).divide(100).format() : '0' }}
              </span> -->
            </div>
            <template v-if="userStore?.userInfo?.userId">
              <div class="b-actions">
                <button class="btn-cart" @click.stop="fnShopping(item)"><van-icon name="shopping-cart-o" /> Add Package to Cart</button>
                <button class="btn-view">View Package</button>
              </div>
            </template>
            <template v-else>
              <button v-if="appStore.winW > $winW" class="login-add" @click.stop="dialogStore.fnDialogLogin">Login</button>
              <button v-else class="login-add" @click.stop="router.push('/login')">Login</button>
            </template>
          </div>
        </article>
      </swiper-slide>
    </swiper>
  </div>
</template>

<script>
import { changeShoppingCart } from '@/api/shop/common';
import { trackCartAddClick } from '@/utils/track';
import { Lazy, Autoplay, Navigation, Pagination, Scrollbar, A11y, Grid } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/lazy';
// import 'swiper/css/Direction';
import { useI18n } from 'vue-i18n';
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
import useDialogStore from '@/store/modules/dialog';
import { useProductDetailClick } from '@/composables/useProductDetailPageturns';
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
      swiperActivityTopKey: 0,
    };
  },
  setup() {
    const { t } = useI18n();
    const appStore = useAppStore();
    const userStore = useUserStore();
    const dialogStore = useDialogStore();
    const { fnProductDetailClick } = useProductDetailClick();
    const instance = getCurrentInstance();
    const proxy = instance.proxy;
    return {
      swiperActivityTopKeyModules: [Lazy, Autoplay, Navigation, Pagination, Scrollbar, A11y, Grid],
      t,
      appStore,
      userStore,
      dialogStore,
      fnProductDetailClick,
      proxy,
    };
  },
  watch: {
    bannerList: {
      handler(val) {
        this.swiperActivityTopKey++
      },
      deep: true
    }
  },
  methods: {
    fnShopping(item) {
      if (!item?.id) return;
      trackCartAddClick(item?.id, '1', item?.leastNum || 1); // 埋点 - 加入购物车
      const loadingToast = this.$toast.loading({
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
        loadingToast.clear();
        this.$toast({
          className: 'hierarchy',
          type: 'success',
          message: this.proxy?.$commonTitObj?.common?.successOperationText || ''
        });
        if(item?.isCartItem == 'N') item.isCartItem = 'Y';
        this.userStore.fnCartCount(); // 记录购物车数量
      }).catch(() => {
        loadingToast.clear();
      })
    },
    fnQuotation(item) {
      this.dialogStore.openDialog({
        title: this.proxy?.$commonTitObj?.quotationText, // 对话框标题
        class: "com-dialog-box com-dialog-title com-dialog-pull", // 对话框样式类
        router: "quotationView", // 路由名称
        width: "500px", // 对话框宽度
        pares: item || {} // 传递给对话框的参数
      });
    }
  }
};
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
.b-items{margin:7px 0;display:flex;flex-direction:column;gap:7px}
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
.b-items-box {
  min-height: 160px;
}
</style>

<style scoped lang="scss">
:deep.swiperActivityTop { // swiper auto
  .swiper-slide {
    width: calc(100% / 3);
    height: auto;
    box-sizing: border-box;
    padding: 0 11px;
  }
}
:deep.swiper-box {
  .swiper-button-prev,
  .swiper-button-next {
    left: 0;
    &::after {
      font-size: 40px;
    }
  }
  .swiper-button-next {
    left: auto;
    right: 0;
  }
}
@media(max-width:1080px){
  :deep.swiperActivityTop { // swiper auto
    .swiper-slide {
      width: 50%;
      height: auto;
    }
  }
}
@media(max-width:640px){
  :deep.swiperActivityTop { // swiper auto
    .swiper-slide {
      width: 100%;
      height: auto;
    }
  }
  :deep.swiper-box {
    .swiper-button-prev,
    .swiper-button-next {
      display: none;
    }
  }
}
:deep.swiper-box {
  text-align: left;
  border-radius: 8px;
  overflow: hidden;
  .swiper-slide {
    height: auto;
    cursor: pointer;
  }
  .swiper-button-prev,
  .swiper-button-next {
    color: var(--theme-green);
  }
  .swiper-pagination-bullet-active {
    background: var(--theme-green);
  }
}
.top-icon-box {
  position: absolute;
  top: 0;
  left: 0;
  background: var(--theme-green);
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
    color: #FFFFFF;
    line-height: 15px;
    text-align: center;
  }
}
.pcard .thumb {
  background: #fff;
}
</style>
