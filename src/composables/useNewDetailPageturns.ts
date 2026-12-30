/*
 * 文章详情页面跳转 - /blog-detail或者newsPageResolver
 */
import { fnGetSlug } from '@/utils/index';

// 文章详情跳转通用逻辑
export function useNewsDetailClick() {
  const router = useRouter();

  // 按 langCode 拼接路径跳转 - name:newsPageResolver
  const fnLangCodeUrl = (item: any, blank: any = false) => {
    let url = fnGetSlug(item?.langCode);
    // 跳转
    if (url) {
      let routeObj = {
        path: '/blog/' + url
      } as any;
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
  // 按 id 拼接路径跳转 - 第一个为主id - name:newsBlogDetail
  const fnIdUrl = (item: any, blank: any = false) => {
    let routeObj = {
      path: '/news-detail',
      query: {
        id: item?.articleId || item?.id
      }
    } as any;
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

  const fnNewsDetailClick = (item: any, blank: any = false) => {
    if (item?.webUrl) {
      return window.open(item?.webUrl, '_blank');
    }
    // 以上判断是否有外部链接，有则直接跳转外部链接
    if (item?.articleId || item?.id) {
      // 判断langCode或id
      if (item?.langCode) {
        fnLangCodeUrl(item, blank);
      } else {
        fnIdUrl(item, blank);
      }
    }
  };

  return {
    fnNewsDetailClick
  };
}
