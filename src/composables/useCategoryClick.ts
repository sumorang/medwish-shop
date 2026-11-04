import { removeEmptyValues } from '@/utils/index';
import { trackCategoryClick } from '@/utils/track';

// 分类点击通用逻辑 - 按 langCode 拼接路径跳转
export function useCategoryClick() {
  const router = useRouter();

  // 分类点击(与 headWrap 中原 fnNavItemClickNew 行为一致)
  const fnCategoryClick = (arr: any = [], item: any) => {
    arr = removeEmptyValues(arr);
    let url = (arr || []).join('/');
    trackCategoryClick(item?.id || ''); // 埋点 - 大分类点击
    if (url) router.push({ path: '/' + url });
  };

  return {
    fnCategoryClick
  };
}

// 分类点击通用逻辑 - 旧 - 按id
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

  const fnNavItemClick = (item: any, crumbs: any) => {
    let id = item.id + '';
    id = fnArrDispose(item?.children, id);
    trackCategoryClick(item?.id || '', id || ''); // 埋点 - 大分类点击
    router.push({ path: '/product', query: { id: id, titleName: item?.label, crumbs: crumbs } });
  };

  return {
    fnNavItemClick
  };
}
