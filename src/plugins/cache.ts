import { fnLocalCacheSet, fnLocalCacheGet, fnLocalCacheRemove, fnSessionCacheSet, fnSessionCacheGet, fnSessionCacheRemove } from '@/store/index';

const sessionCache = {
  set(key: string, value: any) {
    if (key != null && value != null) {
      fnSessionCacheSet(key, value);
    }
  },
  get(key: string) {
    if (key == null) {
      return null;
    }
    return fnSessionCacheGet(key);
  },
  setJSON(key: string, jsonValue: any) {
    if (jsonValue != null) {
      this.set(key, JSON.stringify(jsonValue));
    }
  },
  getJSON(key: string) {
    const value = this.get(key);
    if (value != null) {
      return JSON.parse(value);
    }
  },
  remove(key: string) {
    fnSessionCacheRemove(key);
  }
};
const localCache = {
  set(key: string, value: any) {
    if (key != null && value != null) {
      fnLocalCacheSet(key, value);
    }
  },
  get(key: string) {
    if (key == null) {
      return null;
    }
    return fnLocalCacheGet(key);
  },
  setJSON(key: string, jsonValue: any) {
    if (jsonValue != null) {
      this.set(key, JSON.stringify(jsonValue));
    }
  },
  getJSON(key: string) {
    const value = this.get(key);
    if (value != null) {
      return JSON.parse(value);
    }
  },
  remove(key: string) {
    fnLocalCacheRemove(key);
  }
};

export default {
  /**
   * 会话级缓存
   */
  session: sessionCache,
  /**
   * 本地缓存
   */
  local: localCache
};
