/*
 * /product 产品列表页
 * 1. 分类点击 - 大部分行为 - url/id - url跳转的是product-pageResolver这个页面
 * 2. 所有产品 - 展示所有产品
 * 3. 首页
 * 4. 搜索触达
 * 5. solution解决方案
 * 6. branch品牌
 */
import { removeEmptyValues } from '@/utils/index';
import { trackCategoryClick } from '@/utils/track';
import useAppStore from '@/store/modules/app';
const appStore = useAppStore();

// 分类点击通用逻辑 - 按 langCode 拼接路径跳转
export function useCategoryClick() {
  const router = useRouter();

  const fnCategoryClick = (arr: any = [], item: any) => {
    trackCategoryClick(item?.id || ''); // 埋点 - 大分类点击
    let idArr = appStore?.navTreeObjId[item?.id || ''] || [];
    let strArr = idArr.map((item: any) => appStore?.navTreeObjId[item?.id || '']?.langCode || '');
    strArr = removeEmptyValues(strArr);
    let url = (strArr || []).join('/');
    if (url) router.push({ path: '/' + url });
  };

  return {
    fnCategoryClick
  };
}

// 分类点击通用逻辑 - 按 id
export function useNavItemClick() {
  const router = useRouter();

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

  const fnNavItemClick = (item: any) => {
    trackCategoryClick(item?.id || ''); // 埋点 - 大分类点击
    let id = item.id + '';
    id = fnArrDispose(item?.children, id);
    router.push({ path: '/product', query: { id: id, titleName: item?.label } });
  };

  return {
    fnNavItemClick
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
