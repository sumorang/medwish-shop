import { getNavAllTree, getExchangerate } from '@/api/shop/common';
import { removeEmptyValues } from '@/utils/index';
import site from '@/config/site';

export const useAppStore = defineStore(
  'app',
  () => {
    const sidebarStatus = ref('1' as any);
    const sidebar = reactive({
      opened: sidebarStatus.value ? !!+sidebarStatus.value : true,
      withoutAnimation: false,
      hide: false
    });
    const device = ref<string>('desktop');
    const size = ref('default' as any);
    const timeObj = ref({} as any);

    // 视宽
    const winW = ref(1920 as number);
    const navTreeList = ref([] as any);
    const navTreeObj = ref({} as any); // 以name为key
    const navTreeObjId = ref({} as any); // 以id为key
    const navAloneId = ref(0 as any);
    const navAloneTwoList = ref([] as any);
    const navImgObj = ref({} as any);
    const filePicSearchObj = ref({} as any); // 以图搜图文件
    const productSortObj = ref({} as any);
    const productQueryParams = ref({ id: '', pageNum: 1, pageSize: 12 } as any);
    const fileResultList = ref([] as any); // list匹配结果
    // pc端
    const navLiItemHover = ref({} as object);
    // 移动端
    const searchHistory = ref([] as any); // 搜索历史
    const firstUrl = ref('/index' as any); // 用于登录返回
    const firstUrlObj = ref({} as any); // 用于登录返回 - 对象形式
    const requestFlag = ref('' as any); // 订单已结算不存在bug
    const registerShow = ref(true as boolean); // 注册提醒

    // 货币 - 货币切换 - 墨西哥站(site.id==1)默认墨西哥比索，主站默认美元
    const currency = ref((site.id == 1 ? 'MXN' : 'USD') as any); // MXN 墨西哥比索 / USD 美元
    // 货币 - 汇率（相对美元，先写死，后期由后端接口获取）
    const currencyRateObj = ref({
      USD: 1,
      MXN: 20
    } as any);
    // 需要拉取汇率的目标币种（相对美元 baseCurrency: USD）
    const currencyTargetList = ref(['MXN'] as any);

    const changeCurrency = (val: string): void => {
      currency.value = val || (site.id == 1 ? 'MXN' : 'USD');
    };
    const changeCurrencyRateObj = (val: any): void => {
      currencyRateObj.value = { ...currencyRateObj.value, ...(val || {}) };
    };
    // 拉取汇率 - 遍历目标币种，写回 currencyRateObj
    const fnGetExchangeRate = async (): Promise<void> => {
      const list = currencyTargetList.value || [];
      for (const target of list) {
        try {
          const res: any = await getExchangerate({ baseCurrency: 'USD', targetCurrency: target });
          const rate = res?.data?.exchangeRate;
          if (rate) {
            currencyRateObj.value[target] = rate;
          }
        } catch (e) {
          // 拉取失败保留兜底值
        }
      }
    };

    const toggleSideBar = (withoutAnimation: boolean) => {
      if (sidebar.hide) {
        return false;
      }

      sidebar.opened = !sidebar.opened;
      sidebar.withoutAnimation = withoutAnimation;
      if (sidebar.opened) {
        sidebarStatus.value = '1';
      } else {
        sidebarStatus.value = '0';
      }
    };

    const closeSideBar = ({ withoutAnimation }: any): void => {
      sidebarStatus.value = '0';
      sidebar.opened = false;
      sidebar.withoutAnimation = withoutAnimation;
    };
    const toggleDevice = (d: string): void => {
      device.value = d;
    };
    const setSize = (s: string): void => {
      size.value = s;
    };
    const setTimeObj = (num: any, page: any) => {
      timeObj.value = {
        num: num || 0,
        page: page || ''
      };
    };
    const toggleSideBarHide = (status: boolean): void => {
      sidebar.hide = status;
    };

    const changeWinW = (val: number): void => {
      winW.value = val || 1920;
    };
    const getNavTreeList = async () => {
      await getNavAllTree().then((res) => {
        navTreeList.value = res?.data || [];
        fnArrDisposeTree(navTreeList.value);
        if (!navAloneId.value || navAloneId.value == 0) {
          changeNavAloneTwoList(navTreeList.value || []);
          changeNavAloneId(0);
        }
      });
    };
    const fnArrDisposeTree = (arr: any, crumbs: any = []) => {
      if (arr && arr.length > 0) {
        arr.forEach((item) => {
          let crumbsArr = [...(crumbs || []), ...[item?.id]];
          //
          if (item?.id)
            navTreeObjId.value[item?.id] = {
              ...item,
              crumbsArr: crumbsArr
            };
          if (item?.label)
            navTreeObj.value[fnGetLable(item?.label)] = {
              ...item,
              crumbsArr: crumbsArr
            };
          if (item?.children && item?.children?.length > 0) {
            fnArrDisposeTree(item?.children, crumbsArr);
          }
        });
      }
    };
    const fnGetLable = (str: any) => {
      let resStr = '';
      if (str) {
        str = str.split(' ');
        str = removeEmptyValues(str);
        str = str.join('-');
        str = str.split('&');
        str = str.join('and');
        str = str.split('/');
        str = removeEmptyValues(str);
        str = str.join('-');
        resStr = str.toLowerCase();
      }
      return resStr;
    };
    const changeNavAloneId = (val: number): void => {
      navAloneId.value = val || 0;
    };
    const changeNavAloneTwoList = (val: any): void => {
      navAloneTwoList.value = val || [];
    };
    const changeNavImgObj = (val: any): void => {
      navImgObj.value = val || {};
    };
    const changeFilePicSearchObj = (val: any): void => {
      filePicSearchObj.value = val || {};
    };
    const changeProductSortObj = (val: any): void => {
      productSortObj.value = val || {};
    };
    const changeProductQueryParams = (val: any): void => {
      productQueryParams.value = val || {
        id: '',
        pageNum: 1,
        pageSize: 12
      };
    };
    const changeFileResultList = (val: any): void => {
      fileResultList.value = val || [];
    };
    const changeNavLiItemHover = (val: any): void => {
      navLiItemHover.value = val || {};
    };
    const changeSearchHistory = (val: any, delFlag: Boolean = false): void => {
      if (delFlag) {
        searchHistory.value.splice(val, 1);
      } else {
        if (val) {
          searchHistory.value.push(val);
        } else {
          searchHistory.value = [];
        }
      }
    };
    const changeFirstUrl = (val: string, obj: any = {}): void => {
      firstUrl.value = val || '/index';
      firstUrlObj.value = obj || {};
    };
    const changeRequestFlag = (val: string): void => {
      requestFlag.value = val || '';
    };
    const changeRegisterShow = (val: any): void => {
      registerShow.value = val || false;
    };

    return {
      device,
      sidebar,
      winW,
      navTreeList,
      navTreeObj,
      navTreeObjId,
      navAloneId,
      navAloneTwoList,
      navImgObj,
      filePicSearchObj,
      productSortObj,
      productQueryParams,
      fileResultList,
      navLiItemHover,
      searchHistory,
      firstUrl,
      firstUrlObj,
      requestFlag,
      registerShow,
      currency,
      currencyRateObj,
      currencyTargetList,
      changeCurrency,
      changeCurrencyRateObj,
      fnGetExchangeRate,
      size,
      timeObj,
      changeWinW,
      getNavTreeList,
      changeNavAloneId,
      changeNavAloneTwoList,
      changeNavImgObj,
      changeFilePicSearchObj,
      changeProductSortObj,
      changeProductQueryParams,
      changeFileResultList,
      changeNavLiItemHover,
      changeSearchHistory,
      changeFirstUrl,
      changeRequestFlag,
      changeRegisterShow,
      toggleSideBar,
      closeSideBar,
      toggleDevice,
      setSize,
      setTimeObj,
      toggleSideBarHide
    };
  },
  {
    persist: {
      key: 'app'
    }
  }
);

export default useAppStore;
