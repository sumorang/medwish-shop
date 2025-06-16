import request from '@/utils/request';
import { AxiosPromise } from 'axios';

// 获取全球国旗下拉框数据
export function getFlagIconData() {
  return request({
    url: '/resource/country/list',
    headers: {
      isToken: false
    },
    method: 'get'
  });
}
