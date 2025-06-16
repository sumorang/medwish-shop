// 自定义国际化配置
import { fnLocalCacheSet, fnLocalCacheGet } from '@/store/index';
import { createI18n } from 'vue-i18n';

// 本地语言包
import enUSLocale from './en_US';
import zhCNLocale from './zh_CN';
import spESLocale from './sp_ES';

const messages = {
  zh_CN: {
    ...zhCNLocale
  },
  en_US: {
    ...enUSLocale
  },
  sp_ES: {
    ...spESLocale
  }
};

/**
 * 默认语言
 */
export const defaultLanguage = 'en_US';

/**
 * 获取当前语言 - 语言切换
 * @returns zh-cn|en ...
 */
export const getLanguage = () => {
  if (!fnLocalCacheGet('language')) fnLocalCacheSet('language', defaultLanguage);
  const language = fnLocalCacheGet('language');
  return language || defaultLanguage;
};

const i18n = createI18n({
  legacy: false, // 如果要支持compositionAPI，此项必须设置为false;
  globalInjection: true, // 全局注册$t方法
  locale: getLanguage(),
  messages
});

export default i18n;
