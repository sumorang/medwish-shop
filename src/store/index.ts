import { createPersistedState } from 'pinia-plugin-persistedstate'; // 持久化
export const comKey = 'shop_'; // 公共key标识

const store = createPinia();
// 持久化
const piniaPersistedState = createPersistedState({
  key: (storeKey) => comKey + storeKey,
  storage: sessionStorage // localStorage
});
store.use(piniaPersistedState);

export default store;

// 公共浏览器缓存方法
export const fnLocalCacheSet = (key: any, value: any) => {
  if (!(localStorage && key)) {
    return;
  }
  localStorage.setItem(comKey + key, value);
};

export const fnLocalCacheGet = (key: any) => {
  if (!(localStorage && key)) {
    return null;
  }
  return localStorage.getItem(comKey + key);
};

export const fnLocalCacheRemove = (key: any) => {
  if (!(localStorage && key)) {
    return;
  }
  localStorage.removeItem(comKey + key);
};

export const fnSessionCacheSet = (key: any, value: any) => {
  if (!(sessionStorage && key)) {
    return;
  }
  sessionStorage.setItem(comKey + key, value);
};

export const fnSessionCacheGet = (key: any) => {
  if (!(sessionStorage && key)) {
    return null;
  }
  return sessionStorage.getItem(comKey + key);
};

export const fnSessionCacheRemove = (key: any) => {
  if (!(sessionStorage && key)) {
    return;
  }
  sessionStorage.removeItem(comKey + key);
};
