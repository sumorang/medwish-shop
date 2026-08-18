import { trackEvent, TrackEventData } from '@/api/track';

export const TrackEventEnum = {
  PRODUCT_QUOTATION: 'product_quotation', // 产品发起的问价
  WHATSAPP_CLICK: 'whatsapp', // WhatsApp调取
  PRODUCT_UPLOAD_CLICK: 'product_upload_file', // 产品里面上传文件点击
  PRODUCT_DETAIL_VIEW: 'product_detail', // 产品详情
  CATEGORY_CLICK: 'category' // 大分类点击
} as const;

export type TrackEventCode = keyof typeof TrackEventEnum;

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
    elementId,
    ...getBaseData(),
    extraObj: extra || {}
  };
  trackEvent(payload).catch(() => {});
}

/**
 * 上报页面浏览事件
 */
export function trackPage(page?: string, extra: Omit<Partial<TrackEventData>, 'eventType' | 'page'> = {}) {
  const payload: TrackEventData = {
    eventType: 'page',
    page: page || getBaseData().page || '',
    ...getBaseData(),
    ...extra
  };
  trackEvent(payload).catch(() => {});
}

/**
 * 上报离开页面事件
 */
export function trackLeave(page: string, durationMs: number, extra: Omit<Partial<TrackEventData>, 'eventType' | 'page' | 'durationMs'> = {}) {
  const payload: TrackEventData = {
    eventType: 'leave',
    page,
    durationMs,
    ...getBaseData(),
    ...extra
  };
  trackEvent(payload).catch(() => {});
}

/* 点击事件开始 */
// 产品发起的问价 - quotation
export function trackQuotationClick(productId?: string | number, productModel?: string, productName?: string) {
  trackClick(TrackEventEnum.PRODUCT_QUOTATION, {
    productId,
    productModel,
    productName
  });
}

// WhatsApp 调取
export function trackWhatsAppClick(productId?: string | number, productName?: string) {
  trackClick(TrackEventEnum.WHATSAPP_CLICK, {
    productId,
    productName
  });
}

/**
 * 产品里面上传文件点击
 */
export function trackProductUploadClick(productId?: string | number, productName?: string) {
  trackClick(TrackEventEnum.PRODUCT_UPLOAD_CLICK, {
    productId,
    productName
  });
}

/**
 * 产品详情页面浏览
 */
export function trackProductDetailView(productId?: string | number, productName?: string) {
  trackPage(undefined, {
    elementId: TrackEventEnum.PRODUCT_DETAIL_VIEW,
    productId,
    productName
  });
}

/**
 * 大分类点击
 */
export function trackCategoryClick(categoryId?: string | number, categoryName?: string) {
  trackClick(TrackEventEnum.CATEGORY_CLICK, {
    categoryId,
    categoryName
  });
}
