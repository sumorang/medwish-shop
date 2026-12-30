/*
 * 产品详情页面跳转 - /product-detail或者productPageResolver
 * 1. 产品点击(默认) - url/id - url跳转的是productPageResolver这个页面
 * 2. 积分兑换产品(pointexchangeFlag)
 * 3. 新窗口打开产品详情(blank)
 */
import { removeEmptyValues, fnGetSlug } from '@/utils/index';
import useAppStore from '@/store/modules/app';

// 产品详情跳转通用逻辑
export function useProductDetailClick() {
  const router = useRouter();

  // 按 langCode 拼接路径跳转 - name:productPageResolver
  const fnLangCodeUrl = (item: any, blank: any = false, pointexchangeFlag: any = '') => {
    let strArr = [] as any; // url拼接数组 - 分类
    if (item?.productTypes) {
      const appStore = useAppStore();
      let idArr = appStore?.navTreeObjId[item?.productTypes]?.crumbsArr || [];
      if (Array.isArray(idArr)) {
        strArr = idArr.map((childId: any) => fnGetSlug(appStore?.navTreeObjId[childId || '']?.langCode || ''));
        strArr = removeEmptyValues(strArr);
      }
    }
    // 加产品型号
    if (item?.langCode) {
      strArr.push(fnGetSlug(item?.langCode));
    }
    // 获取url
    let url = '' as any;
    if (Array.isArray(strArr) && strArr.length > 0) {
      url = (strArr || []).join('/');
    }
    // 跳转
    if (url) {
      let routeObj = {
        path: '/' + url
      } as any;
      if (pointexchangeFlag) {
        routeObj.query = { pointexchangeFlag: pointexchangeFlag || '' };
      }
      if (blank) {
        const routeData = router.resolve(routeObj);
        window.open(routeData.href, '_blank');
      } else {
        if (item?.replaceFlag) {
          router.replace(routeObj);
        } else {
          router.push(routeObj);
        }
      }
    }
  };

  const fnIdUrl = (item: any, blank: any = false, pointexchangeFlag: any = '') => {
    let routeObj = {
      path: '/product-detail',
      query: {
        id: item?.productId || item?.id
      }
    } as any;
    if (pointexchangeFlag) {
      routeObj.query.pointexchangeFlag = pointexchangeFlag || '';
    }
    if (blank) {
      const routeData = router.resolve(routeObj);
      window.open(routeData.href, '_blank');
    } else {
      if (item?.replaceFlag) {
        router.replace(routeObj);
      } else {
        router.push(routeObj);
      }
    }
  };

  const fnProductDetailClick = (item: any, blank: any = false, pointexchangeFlag: any = '') => {
    if (item?.productId || item?.id) {
      // 判断langCode或id
      if (item?.langCode) {
        fnLangCodeUrl(item, blank, pointexchangeFlag);
      } else {
        fnIdUrl(item, blank, pointexchangeFlag);
      }
    }
  };

  return {
    fnProductDetailClick
  };
}
