/*
 * 文章列表页面跳转 - /product-detail或者product-pageResolver
 */

import { removeEmptyValues, fnGetSlug } from '@/utils/index';
import useAppStore from '@/store/modules/app';

// 文章列表跳转通用逻辑
export function useNewsListClick() {
  const router = useRouter();

  const fnNewsListClick = (item: any) => {
    if (item?.id == 3) {
      router.push('/hospital-projects-register');
    } else if (item?.id) {
      router.push({
        path: '/news',
        query: {
          id: item?.id,
          imgSrc: item?.pic || ''
        }
      });
    }
  };

  return {
    fnNewsListClick
  };
}
