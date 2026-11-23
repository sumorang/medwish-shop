import { trackEvent, TrackEventData } from '@/api/track';
import { Search } from 'vant';

export const TrackEventEnum = {
  QUOTATION_CLICK: 'product_quotation', // quotation
  WHATSAPP_CLICK: 'whatsapp', // WhatsApp调取
  PRODUCT_UPLOAD_CLICK: 'product_upload_file', // 产品详情中的文件点击
  CATEGORY_CLICK: 'category', // 大分类点击
  SEARCH_CLICK: 'search', // 搜索点击
  CART_ADD_CLICK: 'cart_add', // 加入购物车点击
  SETTLEMENT_CLICK: 'settlement', // 结算点击
  LANGUAGE_SWITCH: 'language_switch' // 语言切换
} as const;

export type TrackEventCode = keyof typeof TrackEventEnum;

/*
 * /mx
 * /redirect    /redirect/:path(.*)
 * /social-callback
 */
export const TrackEventEnumPage = {
  INDEX_PAGE: 'index_page', // 首页
  LOGIN_PAGE: 'login_page', // 登录页
  REGISTER_PAGE: 'register_page', // 注册页
  FORGOT_PAGE: 'forgot_page', // 忘记密码页
  SEARCH_PAGE: 'search_page', // 搜索页
  PRODUCTLIST_PAGE: 'product_list_page', // 产品列表页
  PRODUCTDETAIL_PAGE: 'product_detail_page', // 产品详情页
  SOLUTION_PAGE: 'solution_page', // 解决方案页
  CART_PAGE: 'cart_page', // 购物车页
  PURCHASE_PAGE: 'purchase_page' // 采购节页面
} as const;

export type TrackEventPageCode = keyof typeof TrackEventEnumPage;

function genId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function getVisitorId() {
  let id = localStorage.getItem('mw_visitor_id');
  if (!id) {
    id = genId();
    localStorage.setItem('mw_visitor_id', id);
  }
  return id;
}

function getSessionId() {
  let id = sessionStorage.getItem('mw_session_id');
  if (!id) {
    id = genId();
    sessionStorage.setItem('mw_session_id', id);
  }
  return id;
}

function getBaseData(): Partial<TrackEventData> {
  return {
    page: typeof window !== 'undefined' ? window.location.pathname : '',
    referrer: typeof document !== 'undefined' ? document.referrer : '',
    deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent) ? 'wrap' : 'pc',
    visitorId: getVisitorId(),
    sessionId: getSessionId()
  };
}

/**
 * 上报点击事件
 */
export function trackClick(elementId: string, extra: object = {}) {
  if (!elementId) return;
  const payload: TrackEventData = {
    eventType: 'click',
    ...getBaseData(),
    elementId,
    extraObj: extra || {}
  };
  trackEvent(payload).catch(() => {});
}

/**
 * 上报页面来源事件
 */
export function trackSource(page?: string, utmObj: any = {}, extra: object = {}) {
  const payload: TrackEventData = {
    eventType: 'source',
    ...getBaseData(),
    page: page || getBaseData().page || '',
    utmSource: utmObj?.utmSource || '',
    utmMedium: utmObj?.utmMedium || '',
    utmCampaign: utmObj?.utmCampaign || '',
    extraObj: extra || {}
  };
  trackEvent(payload).catch(() => {});
}

/**
 * 上报页面浏览事件
 */
export function trackPage(page?: string, extra: any = {}) {
  const payload: TrackEventData = {
    eventType: 'page',
    ...getBaseData(),
    page: page || getBaseData().page || '',
    extraObj: {
      ...(extra || {}),
      bizType: page?.indexOf('product-detail') !== -1 ? 'productId' : '',
      bizId: extra?.id || ''
    }
  };
  trackEvent(payload).catch(() => {});
}

/**
 * 上报离开页面事件
 */
export function trackLeave(page: string, durationMs: number, extra: any = {}) {
  const payload: TrackEventData = {
    eventType: 'leave',
    ...getBaseData(),
    page,
    durationMs,
    extraObj: {
      ...(extra || {}),
      bizType: page?.indexOf('product-detail') !== -1 ? 'productId' : '',
      bizId: extra?.id || ''
    }
  };
  trackEvent(payload).catch(() => {});
}

/**
 * 点击事件开始
 */

// quotation 点击
export function trackQuotationClick(productId?: string | number) {
  trackClick(TrackEventEnum.QUOTATION_CLICK, {
    productId, // 产品id
    bizType: productId ? 'productId' : '',
    bizId: productId || ''
  });
}

// WhatsApp 点击
export function trackWhatsAppClick(orderId?: string | number, productId?: string | number) {
  trackClick(TrackEventEnum.WHATSAPP_CLICK, {
    orderId, // 订单id
    productId, // 产品id
    bizType: productId ? 'productId' : orderId ? 'orderId' : '',
    bizId: productId || orderId || ''
  });
}

// 产品详情中的文件点击
export function trackProductUploadClick(productId?: string | number, fileType?: string, fileUrl?: string) {
  trackClick(TrackEventEnum.PRODUCT_UPLOAD_CLICK, {
    productId,
    fileType, // 文件类型 - colorPages：产品彩页 brochure：产品资料 certificate：证书
    fileUrl, // 文件链接
    bizType: fileType || '',
    bizId: productId || ''
  });
}

// 大分类点击
export function trackCategoryClick(categoryId?: string | number) {
  trackClick(TrackEventEnum.CATEGORY_CLICK, {
    categoryId, // 分类id
    bizType: categoryId ? 'categoryId' : '',
    bizId: categoryId || ''
  });
}

// 搜索点击
export function trackSearchClick(keyword?: string) {
  trackClick(TrackEventEnum.SEARCH_CLICK, {
    keyword // 搜索关键词
  });
}

// 加入购物车点击
export function trackCartAddClick(
  productId?: string | number,
  flag?: string,
  count?: number,
  productSelectionIds?: string | number,
  shopCartItemId?: string | number,
  shareObj?: object
) {
  trackClick(TrackEventEnum.CART_ADD_CLICK, {
    productId, // 产品id
    flag, // 加购标识 - 1：叠加 其余：替换
    count: count || 1, // 加购数量
    productSelectionIds, // 产品规格id - 以逗号分割
    shopCartItemId, // 购物车项id
    shareObj, // 分享购物车加购或者list匹配加购
    bizType: productId ? 'productId' : '',
    bizId: productId || ''
  });
}

// 结算点击
export function trackSettlementClick(reduceCode?: any, pointAreaFlag?: string, pointFlag?: string, remark?: any, orderItemList?: any) {
  trackClick(TrackEventEnum.SETTLEMENT_CLICK, {
    reduceCode,
    pointAreaFlag,
    pointFlag,
    remark,
    orderItemList
  });
}

// 语言切换
export function trackLanguageSwitch(toLang?: string) {
  trackClick(TrackEventEnum.LANGUAGE_SWITCH, {
    toLang // 切换后语言
  });
}
