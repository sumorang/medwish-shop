import { to } from 'await-to-js';
import defAva from '@/assets/images/avatar.png';
import store from '@/store';
import { getShoppingCartCount, getCollectFlagProductCount, getOrderCount, getAfterSaleCount, getNianka } from '@/api/shop/common';
import { getToken, removeToken, setToken } from '@/utils/auth';
import { login as loginApi, logout as logoutApi, getInfo as getUserInfo } from '@/api/login';
import {
  getCouponExist,
  getUserPoints,
  getUserSignin,
  getUserSigninLastTime,
  getUserSigninCount,
  getMembershipLevel,
  getPointsMonth,
  getPointsExpired,
  getWithdrawCount
} from '@/api/shop/common';
import { LoginData } from '@/api/types';
import lihuaPng from '@/assets/images/lihua.png';
import niankaPng from '@/assets/images/nianka.png';
import { Dialog } from 'vant';
import router from '@/router';
import moment from 'moment';

export const useUserStore = defineStore(
  'user',
  () => {
    const token = ref(getToken() as any);
    const name = ref('');
    const nickname = ref('');
    const userId = ref<string | number>('');
    const avatar = ref('');
    const roles = ref<Array<string>>([]); // 用户角色编码集合 → 判断路由权限
    const permissions = ref<Array<string>>([]); // 用户权限编码集合 → 判断按钮权限
    const rolesFlag = ref('' as any); // cp标识、销售标识
    const userInfo = ref({} as any); // 所有用户信息
    const cartCount = ref(0 as any); // 购物车数量
    const collectCount = ref(0 as any); // 收藏数量
    const pointsCount = ref(0 as any); // 积分数量
    const signInFlag = ref(false as any); // 是否签到今日
    const signInLastTime = ref('' as any); // 上次签到时间
    const signInCount = ref(0 as any); // 累计签到次数
    const levelObj = ref({} as any); // 会员等级信息
    const pointsGainMonth = ref(0 as any); // 本月获得积分
    const pointsExpired = ref(0 as any); // 本月过期积分
    const withdrawCount = ref(0 as any); // 本月提现次数
    const orderAllCount = ref(0 as any); // 订单数量
    const afterSaleCount = ref(0 as any); // 售后数量

    /**
     * 登录
     * @param userInfo
     * @returns
     */
    const login = async (userInfo: LoginData): Promise<void> => {
      const [err, res] = await to(loginApi(userInfo));
      if (res) {
        const data = res.data as any;
        setToken(data.access_token);
        token.value = data.access_token;
        return Promise.resolve();
      }
      return Promise.reject(err);
    };

    const loginBefore = async () => {
      // 年卡信息弹框
      const handleGetCoupon = () => {
        if (token.value) {
          if (userInfo.value?.yearCard == 'Y') {
            Dialog.close();
            router.push({ path: '/grade' });
          } else {
            getNianka().then((res) => {
              Dialog.close();
              router.push({ path: '/grade' });
            });
          }
        } else {
          Dialog.close();
          router.push({ path: '/profiles-add' });
        }
      };
      // @ts-ignore
      window.handleGetCoupon = handleGetCoupon;
      //
      Dialog.alert({
        className: 'com-empty-dialog btn-show nianka-box',
        title: 'coupon',
        message: `<div class="com-coupon-dialog-box">
            <div class="nianka-img-box">
              <img src="${niankaPng}" />
            </div>
            <div class="nianka-btn" onclick="handleGetCoupon()">Get It Now</div>
          </div>`,
        // confirmButtonText: 'Get It Now',
        // cancelButtonText: 'cancel',
        overlayClass: 'nianka-box-modal',
        showConfirmButton: false,
        showCancelButton: false,
        closeOnClickOverlay: true,
        allowHtml: true
      });
    };
    const loginAfter = async () => {
      // 优惠券信息弹框
      const resUser = await getCouponExist();
      if (resUser?.msg == '1' || resUser?.msg == '2') {
        let iconStr = 'Welcome aboard！' as any;
        let titStr = 'Surprise Discount <br />For Hospitals' as any;
        let contStr = 'Spend-and-Save Coupon' as any;
        if (resUser?.msg == '2') {
          // 中间商
          iconStr = 'Sign Up & Unlock';
          titStr = 'Supplier Discounts + <br />Financing!';
          contStr = 'Distributor Welcome Kit';
        }
        Dialog.alert({
          className: 'com-empty-dialog btn-show',
          title: 'coupon',
          message: `<div class="com-coupon-dialog-box">
          <div class="coupon-top">
            <img src="${lihuaPng}" />
            <div class="text-cont">
              <i class="icon-shop icon-shop-gift"></i>
              <p>${iconStr || ''}</p>
            </div>
          </div>
          <div class="coupon-bottom">
            <h3>${titStr || ''}</h3>
            <p>${contStr || ''}</p>
          </div>
        </div>`,
          confirmButtonText: 'Redeem Coupon',
          cancelButtonText: 'cancel',
          closeOnClickOverlay: true,
          allowHtml: true
        }).then(() => {
          router.push({ path: '/coupon' });
        });
      }
    };

    const loginFun = (str: any = '') => {
      token.value = str || '';
    };

    // 获取用户信息
    const getInfo = async (): Promise<void> => {
      const [err, res] = await to(getUserInfo());
      if (res) {
        // const data = res.data;
        // const user = data.user;
        const user = res.data || {};
        const profile = user.avatar == '' || user.avatar == null ? defAva : user.avatar;

        // if (data.roles && data.roles.length > 0) {
        //   // 验证返回的roles是否是一个非空数组
        //   roles.value = data.roles;
        //   permissions.value = data.permissions;
        // } else {
        //   roles.value = ['ROLE_DEFAULT'];
        // }
        name.value = user.userName;
        nickname.value = user.nickName;
        avatar.value = profile;
        userId.value = user.userId;
        userInfo.value = user || {};
        if (res?.data?.characteristic == '2') {
          rolesFlag.value = 'sales';
        } else if (res?.data?.characteristic == '3') {
          rolesFlag.value = 'cp';
        } else {
          rolesFlag.value = '';
        }
        return Promise.resolve();
      }
      return Promise.reject(err);
    };

    // 获取购物车数量
    const fnCartCount = async () => {
      await getShoppingCartCount().then((res) => {
        cartCount.value = res?.data?.totalCount || 0;
      });
    };

    // 获取收藏商品数量
    const fnCollectCount = async () => {
      await getCollectFlagProductCount().then((res) => {
        collectCount.value = res?.data || 0;
      });
    };

    // 获取积分数量
    const fnPointsCount = async () => {
      await getUserPoints().then((res) => {
        pointsCount.value = res?.data || 0;
      });
    };

    // 获取今天是否签到
    const fnSignInFlag = async () => {
      await getUserSignin().then((res) => {
        signInFlag.value = res?.data || false;
      });
    };

    // 获取上次签到时间
    const fnSignInLastTime = async () => {
      await getUserSigninLastTime().then((res) => {
        signInLastTime.value = res?.data || '';
      });
    };

    // 获取累计签到次数
    const fnSignInCount = async () => {
      await getUserSigninCount().then((res) => {
        signInCount.value = res?.data || '';
      });
    };

    // 获取会员等级信息
    const fnLevelObj = async () => {
      await getMembershipLevel().then((res) => {
        levelObj.value = {
          ...(res?.data || {}),
          startTime: res?.data?.endTime ? moment(res?.data?.endTime).subtract(1, 'year').format('YYYY-MM-DD') : ''
        };
      });
    };

    // 本月获得积分
    const fnPointsGainMonth = async () => {
      await getPointsMonth().then((res) => {
        pointsGainMonth.value = res?.data || 0;
      });
    };

    // 本月过期积分
    const fnPointsExpired = async () => {
      await getPointsExpired().then((res) => {
        pointsExpired.value = res?.data || 0;
      });
    };

    // 提现次数
    const fnWithdrawCount = async () => {
      await getWithdrawCount().then((res) => {
        withdrawCount.value = res?.data || 0;
      });
    };

    // 获取订单数量
    const fnOrderAllCount = async () => {
      await getOrderCount().then((res) => {
        orderAllCount.value = res?.data?.allCount || 0;
      });
    };

    const fnAfterSaleCount = async () => {
      await getAfterSaleCount().then((res) => {
        afterSaleCount.value = res?.data || 0;
      });
    };

    // 注销
    const logout = async (): Promise<void> => {
      token.value = '';
      removeToken();
      roles.value = [];
      permissions.value = [];
      name.value = '';
      nickname.value = '';
      userId.value = '';
      avatar.value = '';
      userInfo.value = {};
      cartCount.value = 0;
      collectCount.value = 0;
      orderAllCount.value = 0;
      afterSaleCount.value = 0;
      await logoutApi();
    };

    const setAvatar = (value: string) => {
      avatar.value = value;
    };

    return {
      userId,
      token,
      nickname,
      avatar,
      roles,
      permissions,
      rolesFlag,
      userInfo,
      cartCount,
      collectCount,
      pointsCount,
      signInFlag,
      signInLastTime,
      signInCount,
      levelObj,
      pointsGainMonth,
      pointsExpired,
      withdrawCount,
      orderAllCount,
      afterSaleCount,
      login,
      loginBefore,
      loginAfter,
      loginFun,
      getInfo,
      fnCartCount,
      fnCollectCount,
      fnPointsCount,
      fnSignInFlag,
      fnSignInLastTime,
      fnSignInCount,
      fnLevelObj,
      fnPointsGainMonth,
      fnPointsExpired,
      fnWithdrawCount,
      fnOrderAllCount,
      fnAfterSaleCount,
      logout,
      setAvatar
    };
  },
  {
    persist: {
      key: 'user'
    }
  }
);

export default useUserStore;
// 非setup
export function useUserStoreHook() {
  return useUserStore(store);
}
