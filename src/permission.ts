import router from './router';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';
import { getToken } from '@/utils/auth';
import { trackLeave, trackPage } from '@/utils/track';
import useAppStore from '@/store/modules/app';
import useUserStore from '@/store/modules/user';
import useDialogStore from '@/store/modules/dialog';
import useSettingsStore from '@/store/modules/settings';
import { comWinW } from '@/utils/rem';
//首屏加载动画
NProgress.configure({ showSpinner: false });
const whiteList = [
  '/login',
  '/login-other',
  '/profiles-add',
  '/register',
  '/forgot',
  '/social-callback',
  '/index',
  '/search',
  '/product',
  '/product-solution',
  '/product-detail',
  '/solution',
  '/my',
  '/news',
  '/news-detail',
  '/hospital-projects-register',
  '/hospital-projects-register-form',
  '/settings',
  '/financing-services-form',
  '/city-partner',
  '/about-medwish',
  '/contact-us',
  '/return-and-refund-policy',
  '/privacy-policy',
  '/transaction-rules',
  '/certifications',
  '/shipping-policy',
  '/terms-and-conditions',
  '/pntellectual-property-policy',
  '/logistics-terms',
  '/ar',
  '/tribute-announcement',
  '/401',
  '/404',
  '/start',
  '/purchase',
  '/purchase-freeshipping',
  '/purchase-bundledeals',
  '/purchase-discount'
];
const whiteListName = [
  'news',
  'newsDetail',
  'hospitalProjectsRegister',
  'product-pageResolver',
  'product',
  'productDetail',
  'solution',
  'productSolution'
];
const pcNoList = [
  '/search',
  '/Search',
  '/login',
  '/forgot',
  '/my-info',
  '/confirm',
  '/settings',
  '/after-sale-detail',
  '/product-solution',
  '/withdraw-list',
  '/share'
];

let count = 0; // 记录进入系统跳转次数
const pageEnterTimeMap = new Map<string, number>(); // 页面停留时间
router.beforeEach((to: any, from: any, next: any) => {
  // seo拦截开始
  if (to?.path == '/hospital-projects-register') {
    next({ path: '/blog/hospital-projects-register' });
  } else if (to?.path == '/financing-services-form') {
    next({ path: '/financing-application' });
  } else if (to?.path == '/solution') {
    next({ path: '/hospital-solution' });
  }
  // seo拦截结束
  count++;
  // pc和h5多余页面全部返回首页
  if (useAppStore().winW > comWinW && pcNoList.indexOf(to.path) !== -1) {
    next({ path: '/index' });
  }
  // 页面计入存进入时间
  useAppStore()?.setTimeObj(Date.now() || 0, to.path);
  // 页面进入埋点
  trackPage(from.path, from?.query || {});
  // 页面停留时长埋点
  if (from?.path && from.path !== '/' && pageEnterTimeMap.has(from.path)) {
    const enterTime = pageEnterTimeMap.get(from.path) || Date.now();
    const durationMs = Date.now() - enterTime;
    if (durationMs > 0) {
      trackLeave(from.path, durationMs, from?.query || {});
    }
  }
  //
  NProgress.start();
  if (!(useAppStore()?.navTreeList && useAppStore()?.navTreeList?.length > 0) || count === 1) {
    useAppStore().getNavTreeList(); // 记录树级nav
  }
  useAppStore().changeNavImgObj({}); // 清空分类信息 - 分类图片
  let token = getToken();
  if (token) {
    to.meta.title && useSettingsStore().setTitle(to.meta.title as string);
    useUserStore().loginFun(token); // token同步
    useUserStore().getInfo(); // 记录个人信息
    useUserStore().fnCartCount(); // 记录购物车数量
    useUserStore().fnCollectCount(); // 记录收藏数量
    useUserStore().fnOrderAllCount(); // 记录订单数量
    useUserStore().fnAfterSaleCount(); // 记录售后数量
    /* has token*/
    if (to.path === '/login') {
      next({ path: '/index' });
      NProgress.done();
    } else if (whiteList.indexOf(to.path) !== -1 || (to.name && whiteListName.indexOf(to?.name?.split('-')[0]) !== -1)) {
      next();
      NProgress.done();
    } else {
      next();
      NProgress.done();
      // if (useUserStore().roles.length === 0) {
      //   isRelogin.show = true;
      //   // 判断当前用户是否已拉取完user_info信息
      //   const [err] = await tos(useUserStore().getInfo());
      //   if (err) {
      //     await useUserStore().logout();
      //     ElMessage.error(err);
      //     next({ path: '/login' });
      //   } else {
      //     isRelogin.show = false;
      //     const accessRoutes = await usePermissionStore().generateRoutes();
      //     // 根据roles权限生成可访问的路由表
      //     accessRoutes.forEach((route) => {
      //       if (!isHttp(route.path)) {
      //         router.addRoute(route); // 动态添加可访问路由表
      //       }
      //     });
      //     next({ ...to, replace: true }); // hack方法 确保addRoutes已完成
      //   }
      // } else {
      //   next();
      // }
    }
  } else {
    // 没有token
    if (whiteList.indexOf(to.path) !== -1 || (to.name && whiteListName.indexOf(to?.name?.split('-')[0]) !== -1)) {
      // 在免登录白名单，直接进入
      next();
      NProgress.done();
    } else {
      //
      useAppStore().changeFirstUrl(to.path || '/index', to.query || {});
      if (useAppStore().winW > comWinW) {
        useDialogStore().fnDialogLogin();
        next({
          path: from?.path,
          query: from?.query
        }); // 否则全部重定向到首页
      } else {
        next(`/login`); // 否则全部重定向到登录页
      }
      NProgress.done();
    }
  }
});

router.afterEach((to, from, next) => {
  pageEnterTimeMap.set(to?.path, Date.now());
  if (to.path == '/product-detail') {
    document.title = to?.query?.titleStr ? to?.query?.titleStr + ' | Medwish.com' : 'Medwish.com';
  } else {
    document.title = to?.meta?.title ? to?.meta?.title + '' : 'Medwish.com';
  }
  NProgress.done();
});

router.isReady().then(() => {
  // prerender logic here
  // console.log(11);
});

// 缓存刷新
const fetchResourcesErrors = ['Failed to fetch dynamically imported module', 'Importing a module script failed'];
router.onError((error) => {
  if (fetchResourcesErrors.some((item) => error?.message && error.message?.includes(item))) {
    window.location.reload();
  }
});
