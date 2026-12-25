import request from '@/utils/request';
import { AxiosPromise } from 'axios';

export interface TrackEventData {
  /** 事件类型：page 页面浏览 / leave 离开页面 / click 按钮点击 */
  eventType: 'page' | 'leave' | 'click' | 'source' | string;
  /** 元素标识（click 事件用，如按钮 ID/名称） */
  elementId?: string;
  /** 停留时长毫秒（leave 事件用） */
  durationMs?: number;
  /** 业务扩展字段 */
  extraObj?: any;
  /** 页面路径 */
  page?: string;
  /** 页面路径的类型 */
  pageType?: string;
  /** 来源地址 */
  referrer?: string;
  /** 设备类型 */
  deviceType?: string;
  /** 访客标识 */
  visitorId?: string;
  sessionId?: string;
  [key: string]: any;
}

// 上报埋点事件
export function trackEvent(data: TrackEventData): AxiosPromise<any> {
  return request({
    url: '/system/monitor/track/report',
    method: 'post',
    data: {
      ...(data || {}),
      bizType: data?.extraObj?.bizType || '',
      bizId: data?.extraObj?.bizId ? (data?.extraObj?.bizId + '')?.split(',')[0] : ''
    }
  });
}
