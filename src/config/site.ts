/**
 * 站点统一配置入口
 *
 * 使用方式：
 *   import site from '@/config/site';
 *   if (site.isMainSite) { ... }
 *   if (site.isMexicoSite) { ... }
 *   console.log(site.id, site.code, site.name);
 *
 * 新增站点只需做 3 件事：
 *   1) 复制 .env.site.mx 为 .env.site.<code>，修改 VITE_SITE_ID / VITE_SITE_CODE / VITE_SITE_NAME
 *   2) package.json 加一条脚本："build:<code>": "cross-env SITE=<code> vite build --mode production"
 *   3) 本文件加一个判断函数（如 isBrazilSite），可选
 */

// ============================================================
// 站点 ID 枚举（建议在这里集中管理，方便以后查）
// ============================================================
export const SITE_ID = {
  MAIN: 0,     // 主站
  MX: 1,       // 墨西哥
  // BR: 2,    // 巴西（以后扩展）
} as const;

// ============================================================
// 从环境变量读取（打包时由 vite 注入）
// ============================================================
export const SITE_ID_NUM = Number(import.meta.env.VITE_SITE_ID) ?? SITE_ID.MAIN;
export const SITE_CODE = import.meta.env.VITE_SITE_CODE || 'main';
export const SITE_NAME = import.meta.env.VITE_SITE_NAME || '主站';

// ============================================================
// 便捷判断（业务代码用这个，不要直接比较数字！）
// ============================================================
export const isMainSite = SITE_ID_NUM === SITE_ID.MAIN;
export const isMexicoSite = SITE_ID_NUM === SITE_ID.MX;
// export const isBrazilSite = SITE_ID_NUM === SITE_ID.BR;   // 以后扩展

// ============================================================
// 默认导出（最常用）
// ============================================================
export default {
  id: SITE_ID_NUM,
  code: SITE_CODE,
  name: SITE_NAME,
  isMainSite,
  isMexicoSite,
  // 也可以用 code 判断
  isSite: (code: string) => SITE_CODE === code,
};
