import { string } from 'vue-types';

/**
 * 注册
 */
export type RegisterForm = {
  tenantId: string;
  firstName: string;
  lastName: string;
  companyName: string;
  nation: string;
  nationStr: string;
  countryPhonenumber: string;
  countryPhonenumberStr: string;
  phonenumber: string;
  email: string;
  password: string;
  confirmPassword?: string;
  identityType: string;
  identityTypeStr: string;
  recommender?: string;
  code?: string;
  uuid?: string;
  userType?: string;
  // 留言
  companyPosition?: string;
  organizationName?: string;
  message?: string;
};

/**
 * 登录请求
 */
export interface LoginData {
  tenantId?: string;
  username?: string;
  password?: string;
  rememberMe?: boolean;
  socialCode?: string;
  socialState?: string;
  source?: string;
  code?: string;
  uuid?: string;
  authId?: string;
  clientId: string;
  grantType: string;
}

/**
 * 登录响应
 */
export interface LoginResult {
  access_token: string;
}

/**
 * 验证码返回
 */
export interface VerifyCodeResult {
  captchaEnabled: boolean;
  uuid?: string;
  img?: string;
}

/**
 * 租户
 */
export interface TenantVO {
  companyName: string;
  domain: any;
  tenantId: string;
}

export interface TenantInfo {
  tenantEnabled: boolean;
  voList: TenantVO[];
}

/**
 * 全球国旗下拉框
 */
export interface FlagIconInfo {
  countryDomainName: string;
  countryEnglishName: string;
  countryId: number;
  countryName: string;
  countryPhoneNumber: string;
}

/**
 * 评分
 */
export interface scoreTypeObj {
  name: string;
  text: string;
  time: string;
}

/**
 * 用户信息
 */
export interface UserInfo {
  user: any;
  roles: string[];
  permissions: string[];
}
