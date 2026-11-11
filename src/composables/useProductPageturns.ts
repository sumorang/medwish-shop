/*
 * 产品列表页面跳转 - /product或者product-pageResolver
 * 1. 分类点击(默认) - url/id - url跳转的是product-pageResolver这个页面
 * 2. 所有产品(allproduct) - 展示所有产品
 * 3. 首页(index)
 * 4. 搜索触达(search)
 * 5. solution解决方案(solution)
 * 6. brand品牌(brand)
 */
import { removeEmptyValues, fnGetSlug } from '@/utils/index';
import { trackCategoryClick } from '@/utils/track';
import useAppStore from '@/store/modules/app';

// 分类点击通用逻辑 - 按 langCode 拼接路径跳转
export function useCategoryClick() {
  const router = useRouter();
  const appStore = useAppStore();

  // 按 langCode 拼接路径跳转 - name:product-pageResolver
  const fnLangCodeUrl = (item: any) => {
    let strArr = [] as any; // url拼接数组 - 分类
    if (item?.id) {
      let idArr = appStore?.navTreeObjId[item?.id]?.crumbsArr || [];
      if (Array.isArray(idArr)) {
        strArr = idArr.map((childId: any) => fnGetSlug(appStore?.navTreeObjId[childId || '']?.langCode || ''));
        strArr = removeEmptyValues(strArr);
      }
    }
    // 获取url
    let url = '' as any;
    if (Array.isArray(strArr) && strArr.length > 0) {
      url = (strArr || []).join('/');
    } else if (item?.langCode) {
      url = fnGetSlug(item?.langCode);
    }
    // 跳转
    if (url) router.push({ path: '/product/' + url });
  };
  // 按 id 拼接路径跳转 - 第一个为主id - name:product
  const fnArrDispose = (arr: any, ids: string) => {
    if (arr && arr.length > 0) {
      arr.forEach((item) => {
        if (item?.id) ids += ',' + item?.id;
        if (item?.children && Array.isArray(item?.children)) ids = fnArrDispose(item?.children, ids);
      });
      return ids;
    }
    return ids;
  };
  const fnIdUrl = (item: any) => {
    let id = item.id + '';
    id = fnArrDispose(item?.children, id);
    router.push({ path: '/product', query: { id: id, titleName: item?.label } });
  };

  const fnCategoryClick = (item: any) => {
    if (item?.id) {
      trackCategoryClick(item?.id || ''); // 埋点 - 大分类点击
      // 判断langCode或id
      if (item?.langCode) {
        fnLangCodeUrl(item);
      } else {
        fnIdUrl(item);
      }
    }
  };

  return {
    fnArrDispose,
    fnCategoryClick
  };
}

// 展示所有产品
export function useProductAllClick() {
  const router = useRouter();

  const fnProductAllClick = () => {
    trackCategoryClick(); // 埋点 - 大分类点击
    router.push({ path: '/product', query: { pageFlag: 'allproduct' } });
  };

  return {
    fnProductAllClick
  };
}
