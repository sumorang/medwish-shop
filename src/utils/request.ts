import axios, { AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { useUserStore } from '@/store/modules/user';
import { useAppStore } from '@/store/modules/app';
import { getToken } from '@/utils/auth';
import { tansParams, blobValidate } from '@/utils/ruoyi';
import cache from '@/plugins/cache';
import { HttpStatus } from '@/enums/RespEnum';
import { errorCode } from '@/utils/errorCode';
import { LoadingInstance } from 'element-plus/es/components/loading/src/loading';
import FileSaver from 'file-saver';
import { getLanguage } from '@/lang';
import { encryptBase64, encryptWithAes, generateAesKey, decryptWithAes, decryptBase64 } from '@/utils/crypto';
import { encrypt, decrypt } from '@/utils/jsencrypt';
import { Dialog } from 'vant';
import i18n from '@/lang/index';

const encryptHeader = 'encrypt-key';
let downloadLoadingInstance: LoadingInstance;
// 是否显示重新登录
export const isRelogin = { show: false };
export const globalHeaders = () => {
  return {
    Authorization: '' + getToken(),
    clientid: import.meta.env.VITE_APP_CLIENT_ID
  };
};

axios.defaults.headers['Content-Type'] = 'application/json;charset=utf-8';
axios.defaults.headers['clientid'] = import.meta.env.VITE_APP_CLIENT_ID;
// 创建 axios 实例
const service = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API,
  timeout: 5000000
});

// 请求拦截器
const languageObj: any = {
  en_US: 'en',
  zh_CN: 'zh',
  sp_ES: 'es'
};
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 对应国际化资源文件后缀
    config.headers['Content-Language'] = getLanguage();
    // 多语言
    // config.headers['Db-Language'] = 'en'; // 默认是英语
    let dbLanguage = languageObj[getLanguage()];
    if (config?.params?.lang || config?.data?.lang) {
      // 特殊情况
      dbLanguage = languageObj[config?.params?.lang || config?.data?.lang];
    }
    if (config?.headers?.isLanguage) config.headers['Db-Language'] = dbLanguage;
    // config.params = {
    //   ...config.params,
    //   lang: config.headers['Db-Language'] || 'en'
    // };
    // config.data = {
    //   ...config.data,
    //   lang: config.headers['Db-Language'] || 'en'
    // };
    config?.params?.lang && delete config.params.lang;
    config?.data?.lang && delete config.data.lang;
    //

    const isToken = (config.headers || {}).isToken === false;
    const haveToken = (config.headers || {}).haveToken || false;
    // 是否需要防止数据重复提交
    const isRepeatSubmit = (config.headers || {}).repeatSubmit === false;
    // 是否需要加密
    const isEncrypt = (config.headers || {}).isEncrypt === 'false';
    if (getToken() && !isToken) {
      config.headers['Authorization'] = '' + getToken(); // 让每个请求携带自定义token 请根据实际情况自行修改
    } else if (getToken() && haveToken) {
      config.headers['Authorization'] = '' + getToken(); // 特殊：后端携带token - 商品接口
    }
    // get请求映射params参数
    if (config.method === 'get' && config.params) {
      let url = config.url + '?' + tansParams(config.params);
      url = url.slice(0, -1);
      config.params = {};
      config.url = url;
    }

    if (!isRepeatSubmit && (config.method === 'post' || config.method === 'put')) {
      const requestObj = {
        url: config.url,
        data: typeof config.data === 'object' ? JSON.stringify(config.data) : config.data,
        time: new Date().getTime()
      };
      const sessionObj = cache.session.getJSON('sessionObj');
      if (sessionObj === undefined || sessionObj === null || sessionObj === '') {
        cache.session.setJSON('sessionObj', requestObj);
      } else {
        const s_url = sessionObj.url; // 请求地址
        const s_data = sessionObj.data; // 请求数据
        const s_time = sessionObj.time; // 请求时间
        const interval = 500; // 间隔时间(ms)，小于此时间视为重复提交
        if (s_data === requestObj.data && requestObj.time - s_time < interval && s_url === requestObj.url) {
          // 中文提示 - 数据正在处理，请勿重复提交
          const message = 'Data is being processed, please do not submit it repeatedly';
          console.warn(`[${s_url}]: ` + message);
          // return Promise.reject(new Error(message));
        } else {
          cache.session.setJSON('sessionObj', requestObj);
        }
      }
    }
    // 当开启参数加密
    if (isEncrypt && (config.method === 'post' || config.method === 'put')) {
      // 生成一个 AES 密钥
      const aesKey = generateAesKey();
      config.headers[encryptHeader] = encrypt(encryptBase64(aesKey));
      config.data = typeof config.data === 'object' ? encryptWithAes(JSON.stringify(config.data), aesKey) : encryptWithAes(config.data, aesKey);
    }
    // FormData数据去请求头Content-Type
    if (config.data instanceof FormData) {
      delete config.headers['Content-Type'];
    }
    return config;
  },
  (error: any) => {
    console.log(error);
    return Promise.reject(error);
  }
);

// 响应拦截器
service.interceptors.response.use(
  (res: AxiosResponse) => {
    // 加密后的 AES 秘钥
    const keyStr = res.headers[encryptHeader];
    // 加密
    if (keyStr != null && keyStr != '') {
      const data = res.data;
      // 请求体 AES 解密
      const base64Str = decrypt(keyStr);
      // base64 解码 得到请求头的 AES 秘钥
      const aesKey = decryptBase64(base64Str.toString());
      // aesKey 解码 data
      const decryptData = decryptWithAes(data, aesKey);
      // 将结果 (得到的是 JSON 字符串) 转为 JSON
      res.data = JSON.parse(decryptData);
    }
    // 未设置状态码则默认成功状态
    const code = res.data.code || HttpStatus.SUCCESS;
    // 获取错误信息
    const msg = errorCode[code] || res.data.msg || errorCode['default'];
    // 二进制数据则直接返回
    if (res.request.responseType === 'blob' || res.request.responseType === 'arraybuffer') {
      return res.data;
    }
    if (code === 401) {
      // prettier-ignore
      if (!isRelogin.show) {
        isRelogin.show = true;
        //
        Dialog.confirm({
          className: 'com-logout-dialog overdue',
          title: i18n.global.t('common.logoutTitleText'),
          message: `<div>${ i18n.global.t('common.logoutDateBeforeHint') },${ useUserStore()?.userInfo?.userName }!</div><div>${ i18n.global.t('common.logoutDateHint') }</div>`,
          allowHtml: true,
          confirmButtonText: i18n.global.t('common.logoutDateConfirmBtnText'),
          cancelButtonText: i18n.global.t('common.logoutCancelBtnText'),
        }).then(() => {
          isRelogin.show = false;
          useUserStore().logout().then(() => {
            // location.href = import.meta.env.VITE_APP_CONTEXT_PATH + 'index';
            location.href = import.meta.env.VITE_APP_CONTEXT_PATH + 'login';
          });
        }).catch(() => {
          isRelogin.show = false;
        });
        // 中文提示 - 登录状态已过期，您可以继续留在该页面，或者重新登录
        // ElMessageBox.confirm('The login status has expired, you can stay on the page or log in again', 'system prompt', {
        //   confirmButtonText: 'log in again',
        //   cancelButtonText: 'cancel',
        //   type: 'warning'
        // }).then(() => {
        //   isRelogin.show = false;
        //   useUserStore().logout().then(() => {
        //     // location.href = import.meta.env.VITE_APP_CONTEXT_PATH + 'index';
        //     location.href = import.meta.env.VITE_APP_CONTEXT_PATH + 'login';
        //   });
        // }).catch(() => {
        //   isRelogin.show = false;
        // });
      }
      // 中文提示 - 无效的会话，或者会话已过期，请重新登录。
      return Promise.reject('Invalid session, or the session has expired, please log in again');
    } else if (code === HttpStatus.SERVER_ERROR) {
      console.log(msg);
      useAppStore().changeRequestFlag(res?.data?.data?.operationFlag || '');
      // 统一报错
      let magStr = msg && msg.length < 255 ? msg : 'operation failure';
      ElMessage({ message: magStr || 'network error,please try again later', type: 'error' });
      // ElMessage({ message: 'network error,please try again later', type: 'warning' });
      return Promise.reject(new Error(msg));
    } else if (code === HttpStatus.WARN) {
      // 统一报错
      let magStr = msg && msg.length < 255 ? msg : 'operation failure';
      // ElMessage({ message: magStr || 'network error,please try again later', type: 'warning' });
      // ElMessage({ message: 'network error,please try again later', type: 'warning' });
      return Promise.reject(new Error(msg));
    } else if (code !== HttpStatus.SUCCESS) {
      // ElNotification.error({ title: msg });
      return Promise.reject('error');
    } else {
      return Promise.resolve(res.data);
    }
  },
  (error: any) => {
    let { message } = error;
    if (message == 'Network Error') {
      // 中文提示 - 后端接口连接异常
      message = 'The back-end interface is improperly connected.';
    } else if (message.includes('timeout')) {
      // 中文提示 - 系统接口请求超时
      message = 'The system interface request timed out';
    } else if (message.includes('Request failed with status code')) {
      // 中文提示 - 系统接口 + 异常
      message = 'system interface' + message.substr(message.length - 3) + 'abnormal';
    }
    // 统一报错
    let magStr = message && message.length < 255 ? message : 'operation failure';
    // ElMessage({ message: magStr || 'network error,please try again later', type: 'error', duration: 5 * 1000 });
    // ElMessage({ message: 'network error,please try again later', type: 'error', duration: 5 * 1000 });
    return Promise.reject(error);
  }
);
// 通用下载方法
export function download(url: string, params: any, fileName: string) {
  //  中文提示 - 正在下载数据，请稍候
  downloadLoadingInstance = ElLoading.service({ text: 'Please wait while downloading data', background: 'rgba(0, 0, 0, 0.7)' });
  // prettier-ignore
  return service.post(url, params, {
      transformRequest: [
        (params: any) => {
          return tansParams(params);
        }
      ],
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      responseType: 'blob'
    }).then(async (resp: any) => {
      const isLogin = blobValidate(resp);
      if (isLogin) {
        const blob = new Blob([resp]);
        FileSaver.saveAs(blob, fileName);
      } else {
        const resText = await resp.data.text();
        const rspObj = JSON.parse(resText);
        const errMsg = errorCode[rspObj.code] || rspObj.msg || errorCode['default'];
        // ElMessage.error(errMsg);
      }
      downloadLoadingInstance.close();
    }).catch((r: any) => {
      console.error(r);
      //  中文提示 - 下载文件出现错误，请联系管理员！
      // ElMessage.error('Error downloading file, please contact administrator!');
      downloadLoadingInstance.close();
    });
}
// 导出 axios 实例
export default service;
