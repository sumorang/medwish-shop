import request from '@/utils/request';
import site from '@/config/site';

// seo - 产品 - 多语言1
export function getSeoProduct(id) {
  return request({
    url: `/shop/pm/product/seo/${id}`,
    headers: {
      isToken: false
    },
    method: 'get'
  });
}

// 公共导航树 - 多语言1
export function getNavAllTree(data: any = {}) {
  return request({
    url: '/shop/pm/productType/ProductTypeTree',
    headers: {
      isToken: false
    },
    method: 'get',
    params: data
  });
}

// 分类 - url
export function getNavUrl(data: any = {}) {
  return request({
    url: '/shop/pm/productType/getInfoByLangCode',
    headers: {
      isToken: false
    },
    method: 'post',
    data
  });
}

// 详情 - 产品 - url
export function getNavUrlDetail(data: any = {}) {
  return request({
    url: '/shop/pm/product/getDetailByModel',
    headers: {
      isToken: false,
      haveToken: true
    },
    method: 'get',
    params: {
      ...(data || {}),
      exNation: String(site.id) // city国家站点
    }
  });
}

// 详情 - 文章 - url
export function getNewsUrlDetail(data: any = {}) {
  return request({
    url: '/shop/pm/article/getDetailByModel',
    headers: {
      isToken: false,
      haveToken: true
    },
    method: 'get',
    params: {
      ...(data || {}),
      exNation: String(site.id) // city国家站点
    }
  });
}

// 根据产品分类编号获取详细信息 - 多语言1
export function getNavParentId(typeId) {
  return request({
    url: `/shop/pm/productType/${typeId}`,
    headers: {
      isToken: false
    },
    method: 'get'
  });
}

// 查询产品分类列表（根据父级id获取子集） - 多语言1
export function getNavSubsetList(typeId) {
  return request({
    url: `/shop/pm/productType/list/child/${typeId}`,
    headers: {
      isToken: false
    },
    method: 'get'
  });
}

// 订阅
export function subscriptionForm(data: any) {
  return request({
    url: '/shop/pm/subscribe',
    headers: {
      isToken: false
    },
    method: 'post',
    data
  });
}

// 提交留言
export function messageFormSub(data: any) {
  return request({
    url: '/shop/pm/contactUs',
    headers: {
      isToken: false
    },
    method: 'post',
    data
  });
}

// 金融
export function financingServicesFormSub(data: any) {
  return request({
    url: '/shop/pm/application',
    headers: {
      isToken: false
    },
    method: 'post',
    data
  });
}

// 医院提交表单 - 文章
export function hospitalFormSub(data: any) {
  return request({
    url: '/shop/pm/hospitalTp',
    headers: {
      isToken: false
    },
    method: 'post',
    data
  });
}

// 忘记密码 - 验证码获取
export function getForgotPasswordCode(data: any) {
  return request({
    url: '/resource/email/code',
    headers: {
      isToken: false
    },
    method: 'get',
    params: data
  });
}

// 忘记密码
export function forgotPassword(data: any) {
  return request({
    url: '/shop/pm/user/forgetPwd',
    headers: {
      isToken: false
    },
    method: 'get',
    params: data
  });
}

/* 个人信息 */
// 修改个人信息
export function editUserInfo(data: any) {
  return request({
    url: '/shop/pm/user/modifyInfo',
    method: 'post',
    data
  });
}

/* 文件上传 */
// 上传文件接口 - 公共
export function uploadFile(file) {
  let data = new FormData();
  data.append('file', file);
  return request({
    url: `/resource/oss/upload?modules=shop`,
    method: 'post',
    headers: {
      'Content-Type': 'multipart/form-data'
    },
    data: data
  });
}

// list匹配
export function uploadFileList(file) {
  let data = new FormData();
  data.append('file', file);
  return request({
    url: `/shop/pm/product/inquiryItem`,
    method: 'post',
    headers: {
      'Content-Type': 'multipart/form-data'
    },
    data: data
  });
}

// list匹配 - 加入购物车
export function changeShoppingCartListPP(data) {
  return request({
    url: `/shop/pm/cartItem/changeItemPl`,
    method: 'post',
    data: data
  });
}

/* 首页 */
// bannar轮播和广告位 -  type  类型，1：banner; 2: advertisement
export function getBannerListIndex(data: any) {
  return request({
    url: '/shop/pm/banner/list',
    headers: {
      isToken: false
    },
    method: 'get',
    params: {
      ...(data || {}),
      exNation: String(site.id) // city国家站点
    }
  });
}

// 活动轮播 - 多语言
export function getActivityListIndex(data) {
  return request({
    url: '/shop/pm/activity/list',
    headers: {
      isToken: false
    },
    method: 'get',
    params: {
      ...(data || {}),
      exNation: String(site.id) // city国家站点
    }
  });
}

// 获取活动商品列表 - 多语言
export function getProductListIndex(data) {
  return request({
    url: '/shop/pm/activity/list/productList',
    headers: {
      isToken: false,
      haveToken: true
    },
    method: 'get',
    params: {
      ...(data || {}),
      exNation: String(site.id) // city国家站点
    }
  });
}

// 获取solution列表
export function getSolutionListIndex(data) {
  return request({
    url: '/shop/pm/hospitalSolution/list',
    headers: {
      isToken: false
    },
    method: 'post',
    data
  });
}
export function getSolutionListIndex1(data) {
  return request({
    url: '/shop/pm/solution/list',
    headers: {
      isToken: false
    },
    method: 'post',
    data
  });
}

// 获取solution详情
export function getSolutionDetail(solutionId) {
  return request({
    url: `/shop/pm/hospitalSolution/${solutionId}`,
    headers: {
      isToken: false
    },
    method: 'get'
  });
}
export function getSolutionDetail1(solutionId) {
  return request({
    url: `/shop/pm/solution/${solutionId}`,
    headers: {
      isToken: false
    },
    method: 'get'
  });
}

/* 商品 */
// 提交quotation
export function quotationSubmit(data) {
  return request({
    url: '/shop/pm/quotation',
    headers: {
      isToken: false
    },
    method: 'post',
    data
  });
}

// 商品列表 - 多语言1
export function getProductList(data) {
  return request({
    url: '/shop/pm/product/list', // 产品列表接口地址
    headers: {
      isToken: false,
      haveToken: true
    },
    method: 'post', // 使用POST方法
    data: {
      ...(data || {}), // 合并传入的参数
      exNation: String(site.id) // city国家站点
    }
  });
}

// 商品列表 - 以图搜图
export function getProductListPicSearch(file) {
  let data = new FormData();
  data.append('file', file);
  return request({
    url: '/shop/pm/imgSearch/search',
    method: 'post',
    headers: {
      isToken: false,
      'Content-Type': 'multipart/form-data'
    },
    data: data
  });
}

// 商品列表 - solution - 多语言1
export function getProductListSolution(data) {
  return request({
    url: '/shop/pm/hospitalSolution/category/products',
    headers: {
      isToken: false,
      haveToken: true
    },
    method: 'post',
    data: {
      ...(data || {}),
      exNation: String(site.id) // city国家站点
    }
  });
}
export function getProductListSolution1(data) {
  return request({
    url: '/shop/pm/product/listByTypeId',
    headers: {
      isToken: false,
      haveToken: true
    },
    method: 'post',
    data: {
      ...(data || {}),
      exNation: String(site.id) // city国家站点
    }
  });
}

// 搜索页推荐商品 - 多语言1
export function getSearchProductList(data) {
  return request({
    url: '/shop/pm/product/recommend/list',
    headers: {
      isToken: false,
      haveToken: true
    },
    method: 'get',
    params: data
  });
}

// 商品详情 - 多语言1
export function getProductDetail(id) {
  return request({
    // url: `/shop/pm/product/${id}`,
    url: `/shop/pm/product/getDetail`,
    headers: {
      isToken: false,
      haveToken: true
    },
    method: 'get',
    params: {
      id: id,
      exNation: String(site.id) // city国家站点
    }
  });
}

// 推荐商品列表 - 新 - 用于新版商品详情
export function getProductDetailListNew(data) {
  return request({
    url: '/shop/pm/hospitalSolution/product/recommendations',
    headers: {
      isToken: false
    },
    method: 'post',
    data: {
      ...(data || {}),
      exNation: String(site.id) // city国家站点
    }
  });
}

// 推荐商品列表 - 多语言1
export function getProductDetailList(data) {
  return request({
    url: '/shop/pm/product/keyWordsProductList',
    headers: {
      isToken: false
    },
    method: 'post',
    data: {
      ...(data || {}),
      exNation: String(site.id) // city国家站点
    }
  });
}

// 商品详情价格获取
export function getProductPrice(data) {
  return request({
    url: `/shop/pm/cartItem/countPrice`,
    method: 'post',
    data: {
      ...(data || {}),
      exNation: String(site.id) // city国家站点
    }
  });
}

/* 购物车 */
// 购物车数量
export function getShoppingCartCount() {
  return request({
    url: `/shop/pm/cartItem/cartCount`,
    method: 'get',
    params: {
      exNation: String(site.id) // city国家站点
    }
  });
}

// 获取购物车列表
export function getShoppingCartList() {
  return request({
    url: `/shop/pm/cartItem/info`,
    method: 'get',
    params: {
      exNation: String(site.id) // city国家站点
    }
  });
}

// 添加/修改购物车
export function changeShoppingCart(data) {
  return request({
    url: `/shop/pm/cartItem/changeItem`,
    method: 'post',
    data: {
      ...(data || {}),
      exNation: String(site.id) // city国家站点
    }
  });
}

// 勾选购物车
export function checkShoppingCart(data) {
  return request({
    url: `/shop/pm/cartItem/checkItems`,
    method: 'post',
    data
  });
}

// 删除购物车
export function deleteShoppingCart(ids: any, data: any = {}) {
  return request({
    url: `/shop/pm/cartItem/${ids}`,
    method: 'delete',
    data
  });
}

// 生成分享链接
export function getShoppingCartShareLink(data: any = {}) {
  return request({
    url: `/shop/pm/cartItem/cartShare`,
    method: 'get',
    params: {
      ...(data || {}),
      exNation: String(site.id) // city国家站点
    }
  });
}

// 分享链接详情
export function getShoppingCartShareLinkDetail(data: any = {}) {
  return request({
    url: `/shop/pm/cartItem/getCartShare`,
    method: 'get',
    params: {
      ...(data || {}),
      exNation: String(site.id) // city国家站点
    }
  });
}

// 分享链接加入购物车
export function getShoppingCartShareLinkAdd(data: any = {}) {
  return request({
    url: `/shop/pm/cartItem/joinCartShare`,
    method: 'post',
    data
  });
}

/* 订单 */
// 订单数量
export function getOrderCount() {
  return request({
    url: `/shop/pm/myOrder/order_count`,
    method: 'get',
    params: {
      exNation: String(site.id) // city国家站点
    }
  });
}

// 订单结算获取订单信息
export function getOrderInfo(data) {
  return request({
    url: `/shop/pm/order/confirm`,
    method: 'post',
    data: {
      ...(data || {}),
      exNation: String(site.id) // city国家站点
    }
  });
}

// 订单结算
export function getOrderInfoSubmit(data) {
  return request({
    url: `/shop/pm/order/submit`,
    method: 'post',
    data
  });
}

// 订单支付信息
export function getOrderInfoPay(data) {
  return request({
    url: `/shop/pm/order/order_pay_info`,
    method: 'get',
    params: data
  });
}

export function getOrderInfoPayCreditCard(merchantTransactionId, data: any = {}) {
  return request({
    url: `/shop/pay/lianlian/query/${merchantTransactionId}`,
    method: 'get',
    params: data
  });
}

// 查询物流信息 - 新 - 海运
export function getTrackOceanInfo(data) {
  return request({
    url: `/scm/kdniao/seafreight/query`,
    method: 'post',
    data
  });
}

// 查询物流信息 - 新 - 空运
export function getTrackAirInfo(data) {
  return request({
    url: `/scm/kdniao/airfreight/query`,
    method: 'post',
    data
  });
}

// 查询销售订单物流列表 - 旧
export function listsalesorderMaterialFlow(data: any) {
  return request({
    url: '/crm/orderDvy/list',
    method: 'post',
    data
  });
}

// 订单列表
export function getOrderList(data) {
  return request({
    url: `/shop/pm/myOrder/orderPage`,
    method: 'get',
    params: {
      ...(data || {}),
      exNation: String(site.id) // city国家站点
    }
  });
}

// 订单支付
export function orderPay(data) {
  return request({
    url: `/shop/pay/order`,
    method: 'post',
    data
  });
}

export function orderPayCreditCard(data) {
  return request({
    url: `/shop/pay/lianlian/order`,
    method: 'post',
    data
  });
}

// 下载报价单
export function orderDownload(data) {
  return request({
    url: `/shop/pm/myOrder/export`,
    method: 'get',
    responseType: 'blob',
    params: data
  });
}

// 上传水单
export function uploadReceipt(data) {
  return request({
    url: `/shop/pm/order/uploadReceipt`,
    method: 'post',
    data
  });
}

// 确认收货
export function confirmDelivery(orderId) {
  return request({
    url: `/shop/pm/myOrder/receipt/${orderId}`,
    method: 'put'
  });
}

/* 售后 */
// 获取售后数量
export function getAfterSaleCount() {
  return request({
    url: `/shop/pm/sale/count`,
    method: 'get'
  });
}

// 售后list
export function getAfterSaleList(data) {
  return request({
    url: `/shop/pm/sale/list`,
    method: 'post',
    data
  });
}

// 新增售后
export function afterSaleAdd(data) {
  return request({
    url: `/shop/pm/sale`,
    method: 'post',
    data
  });
}

// 修改售后
export function afterSaledit(data) {
  return request({
    url: `/shop/pm/sale`,
    method: 'put',
    data
  });
}

// 售后详情
export function afterSaleDetail(id) {
  return request({
    url: `/shop/pm/sale/${id}`,
    method: 'get'
  });
}

// 上传水单 - 售后
export function uploadReceiptAftersale(data) {
  return request({
    url: `/shop/pm/sale/uploadReceipt`,
    method: 'post',
    data
  });
}

/* 地址 */
// 添加/修改用户收货地址
export function editAddress(data) {
  return request({
    url: `/shop/pm/address/save`,
    method: 'post',
    data
  });
}

// 获取默认地址
export function getDefaultAddress() {
  return request({
    url: `/shop/pm/address/getDefaultInfoById`,
    method: 'get'
  });
}

/* 收藏 */
// 收藏数量 - 多语言
export function getCollectFlagProductCount() {
  return request({
    url: `/shop/pm/collection/count`,
    method: 'get',
    params: {
      exNation: String(site.id) // city国家站点
    }
  });
}

// 个人中心收藏商品 - 多语言
export function getCollectFlagProductList(data) {
  return request({
    // url: '/shop/pm/collection/page',
    url: '/shop/pm/collection/prods',
    method: 'get',
    params: {
      ...(data || {}),
      exNation: String(site.id) // city国家站点
    }
  });
}

// 根据ID获取商品是否收藏 - 多语言
export function getCollectProductInfo(data) {
  return request({
    url: '/shop/pm/collection/isCollection',
    method: 'get',
    params: data
  });
}

// 添加/取消收藏 - 多语言
export function changeCollectProduct(data) {
  return request({
    url: '/shop/pm/collection/addOrCancel',
    method: 'post',
    data: {
      ...(data || {}),
      exNation: String(site.id) // city国家站点
    }
  });
}

/* 文章 */
// 文章分类列表
export function getCategorynewsList(data: any = {}) {
  return request({
    url: '/shop/pm/articleCategory/listTree',
    headers: {
      isToken: false
    },
    method: 'get',
    params: data
  });
}

// 文章列表
export function getNewsList(data) {
  return request({
    url: '/shop/pm/article/list',
    headers: {
      isToken: false
    },
    method: 'post',
    data
  });
}

// 文章详情
export function getNewsDetail(articleId) {
  return request({
    url: `/shop/pm/article/${articleId}`,
    headers: {
      isToken: false
    },
    method: 'get'
  });
}

/* 优惠券 */
// 优惠券列表
export function getCouponList(data: any) {
  return request({
    url: `/shop/pm/user/getCoupon`,
    method: 'get',
    params: data
  });
}

// 登录获取用户券信息
export function getCouponExist(data: any = {}) {
  return request({
    url: `/shop/pm/user/getCouponExist`,
    method: 'get',
    params: data
  });
}

/* 积分 */
// 积分明细 - 列表
export function getPointsdetailsList(data: any = {}) {
  return request({
    url: '/shop/pm/pointsRecord/list',
    method: 'post',
    data
  });
}

// 积分明细 - 详情 - 没用
export function getPointsdetailsDetails(id: any) {
  return request({
    url: `/shop/pm/pointsRecord/${id}`,
    method: 'get'
  });
}

// 积分明细 - 新增 - 没用
export function getPointsdetailsAdd(data: any) {
  return request({
    url: `/shop/pm/pointsRecord`,
    method: 'get',
    data
  });
}

// 反馈问题
export function suggestionsFormSub(data: any) {
  return request({
    url: '/shop/pm/suggestions',
    method: 'post',
    data
  });
}

// 积分签到
export function checkInNow(data: any = {}) {
  return request({
    url: '/shop/signIn',
    method: 'post',
    data
  });
}

// 获取个人积分信息
export function getUserPoints() {
  return request({
    url: '/shop/pm/pointsRecord/getAvaliblePoints',
    method: 'get'
  });
}

// 获取个人签到信息
export function getUserSignin() {
  return request({
    url: '/shop/signIn/isSignInToday',
    method: 'get'
  });
}

// 获取个人上次签到时间
export function getUserSigninLastTime() {
  return request({
    url: '/shop/signIn/getLastTime',
    method: 'get'
  });
}

// 获取个人总签到次数
export function getUserSigninCount() {
  return request({
    url: '/shop/signIn/getTotalCount',
    method: 'get'
  });
}

// 获取会员等级
export function getMembershipLevel() {
  return request({
    url: '/shop/pm/pointsRecord/getUserMember',
    method: 'get'
  });
}

// 本月获得的积分
export function getPointsMonth() {
  return request({
    url: '/shop/pm/pointsRecord/getPointsThisMoth',
    method: 'get'
  });
}

// 即将过期的积分（一个月后过期）
export function getPointsExpired() {
  return request({
    url: '/shop/pm/pointsRecord/getPointsExpire',
    method: 'get'
  });
}

// 本月提现次数
export function getWithdrawCount() {
  return request({
    url: '/shop/pm/withdrawalRecord/countThisMoth',
    method: 'get'
  });
}

/* 银行账户 */
// 查询银行账户列表
export function listbankInfoList(data: any) {
  return request({
    url: '/shop/pm/bank/list',
    method: 'post',
    data
  });
}

// 银行账户详情
export function listbankInfoListDetail(id: any) {
  return request({
    url: `/shop/pm/bank/${id}`,
    method: 'get'
  });
}

// 银行账户新增
export function listbankInfoListAdd(data: any = {}) {
  return request({
    url: '/shop/pm/bank',
    method: 'post',
    data
  });
}

// 银行账户修改
export function listbankInfoListEdit(data: any) {
  return request({
    url: '/shop/pm/bank',
    method: 'put',
    data
  });
}

// 银行账户刪除
export function listbankInfoListDelete(ids: any) {
  return request({
    url: `/shop/pm/bank/${ids}`,
    method: 'delete'
  });
}

/* 提现记录 */
// 查询提现记录列表
export function listwithdrawalRecord(data: any) {
  return request({
    url: '/shop/pm/withdrawalRecord/list',
    method: 'post',
    data
  });
}

// 提现记录详情
export function listwithdrawalRecordDetail(id: any) {
  return request({
    url: `/shop/pm/withdrawalRecord/${id}`,
    method: 'get'
  });
}

// 提现记录新增
export function listwithdrawalRecordAdd(data: any = {}) {
  return request({
    url: '/shop/pm/withdrawalRecord',
    method: 'post',
    data
  });
}

/* 邀请记录 */
// 查询邀请记录列表
export function listinvitationRecord(data: any) {
  return request({
    url: '/shop/pm/user/inviterHistory',
    method: 'post',
    data
  });
}

/* city国家站点 */
// 专属站点
export function getAddr() {
  return request({
    url: '/auth/getAddr',
    headers: {
      isToken: false
    },
    method: 'get'
  });
}

// 查询汇率信息
export function getExchangerate(data: any = {}) {
  return request({
    url: '/shop/pm/rates/getLatest',
    method: 'get',
    params: data
  });
}

/* 工程师 */

// 订单列表
export function getCpshOrderList(data: any = {}) {
  return request({
    url: `/shop/pm/cpsh/order/list`,
    method: 'post',
    data: {
      ...data,
      isSystem: '1'
    }
  });
}

// 订单修改
export function getCpshOrderEdit(data: any = {}) {
  return request({
    url: `/shop/pm/cpsh/order`,
    method: 'put',
    data
  });
}

// 询价单新增
export function listenquiryAdd(data: any = {}) {
  return request({
    url: '/scm/inquiryOrder',
    method: 'post',
    data
  });
}

// 口袋列表
export function listpocket(data: any = {}) {
  return request({
    url: `/shop/pm/cartItem/pocket/list`,
    method: 'get',
    params: data
  });
}

// 口袋新增
export function listpocketAdd(data: any = {}) {
  return request({
    url: '/shop/pm/cartItem/pocket/create',
    method: 'post',
    data
  });
}

// 口袋切换默认
export function listpocketDefault(data: any = {}) {
  return request({
    url: '/shop/pm/cartItem/pocket/switch',
    method: 'get',
    params: data
  });
}

// 口袋删除
export function listpocketDel(pocketId: any = {}) {
  return request({
    url: `/shop/pm/cartItem/pocket/${pocketId}`,
    method: 'delete'
  });
}

// 口袋 - 再来一单
export function listpocketRebuy(data: any = {}) {
  return request({
    url: `/shop/pm/myOrder/orderAgain`,
    method: 'get',
    params: data
  });
}

// 品牌列表
export function listbrand(data: any = {}) {
  return request({
    url: `/shop/pm/brand/list`,
    method: 'post',
    data: {
      ...(data || {}),
      exNation: String(site.id) // city国家站点
    }
  });
}

// 品牌详情
export function listcooperativebrandDetail(id: any) {
  return request({
    url: `/shop/pm/brand/${id}`,
    method: 'get'
  });
}
// 品牌标签 - 自有
export function listbrandTag(data: any = {}) {
  return request({
    url: `/shop/pm/sign/signList`,
    method: 'post',
    data
  });
}

// 外部品牌科室列表
export function listbrandOutClassify(data: any = {}) {
  return request({
    url: `/shop/pm/brand/listArea`, // 品牌区域列表接口
    method: 'get',
    params: data // 查询参数
  });
}

// 领取年卡
export function getNianka(data: any = {}) {
  return request({
    url: `/shop/pm/user/levelUpByYearCard`,
    method: 'get'
  });
}
