/*
 * 文章列表页面跳转 - /product-detail或者product-pageResolver
 */

import { removeEmptyValues, fnGetSlug } from '@/utils/index';
import useAppStore from '@/store/modules/app';

// 文章列表跳转通用逻辑
export function useNewsListClick() {
  const router = useRouter();

  // 按 langCode 拼接路径跳转 - name:news-pageResolver
  const fnLangCodeUrl = (item: any) => {
    let url = fnGetSlug(item?.langCode);
    // 跳转
    if (url) router.push({ path: '/blog/' + url });
  };
  // 按 id 拼接路径跳转 - 第一个为主id - name:news
  const fnIdUrl = (item: any) => {
    if (item?.id == 3) {
      router.push('/blog/hospital-projects-register');
    } else if (item?.id) {
      router.push({
        path: '/blog',
        query: {
          id: item?.id,
          imgSrc: item?.pic || ''
        }
      });
    }
  };

  const fnNewsListClick = (item: any) => {
    if (item?.id) {
      // 判断langCode或id
      if (item?.langCode) {
        fnLangCodeUrl(item);
      } else {
        fnIdUrl(item);
      }
    }
  };

  return {
    fnNewsListClick
  };
}
