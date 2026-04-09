export default {
  // 英语
  // 路由国际化
  route: {
    dashboard: 'Dashboard',
    document: 'Document'
  },
  // 导航栏国际化
  navbar: {
    full: 'Full Screen',
    language: 'Language',
    dashboard: 'Dashboard',
    document: 'Document',
    message: 'Message',
    layoutSize: 'Layout Size',
    selectTenant: 'Select Tenant',
    layoutSetting: 'Layout Setting',
    personalCenter: 'Personal Center',
    logout: 'Logout'
  },
  // 公共
  common: {
    pcStr: 'coming soon',
    // 表单验证
    inputHint: 'please enter',
    selectHint: 'please choose',
    passwordHint: 'Two different passwords',
    passwordLengthHint: 'The value contains 5 to 20 characters',
    formSuccessHint: 'successfully submitted',
    // vant
    pickerConfirmBtnText: 'Confirm',
    pickerCancelBtnText: 'Cancel',
    dialogConfirmBtnText: 'Confirm',
    dialogCancelBtnText: 'Cancel',
    actionCancelBtnText: 'Close',
    // 上传文件提示
    fileAstrictHint: 'Only one image can be uploaded at a time', // 单次只能上传一张图片
    fileSizeAstrictHint: 'The file size exceeds the limit', // 文件大小超出限制
    fileCountAstrictHint: 'The number of files has exceeded the limit', // 文件个数超出限制
    fileFormatAstrictHint: 'Upload pictures only', // 只能上传图片
    fileSuccessTextHint: 'upload successful',
    fileFailTextHint: 'Upload failed, please upload again',
    // 操作提示
    successOperation: 'operate successfully',
    failOperation: 'operation failure',
    //分页提示
    pageLoosingText: 'Refresh',
    pageFinishedText: 'END',
    pageLoadingText: 'Loading...',
    pageErrorText: 'Fail',
    // footer
    homeText: 'Home',
    cartText: 'Cart',
    orderText: 'Order',
    meText: 'Me',
    // 登录判断
    loginJudgeHint: 'No login status. Whether to log in',
    loginConfirmBtnText: 'login',
    loginCancelBtnText: 'cancel',
    // 未登录或登录过期或退出登录判断
    logoutTitleText: 'Logout',
    logoutDateBeforeHint: 'Hi',
    logoutDateHint: 'Are you sure you want to log out from <span>Medwish.com?</span>', // 登录过期
    logoutHint: 'Are you sure you want to log out?', // 退出登录
    logoutDateConfirmBtnText: 'Log in',
    logoutConfirmBtnText: 'Yes,Logout',
    logoutCancelBtnText: 'Cancel Logout',
    // 没有list
    nolistText: 'Go Shopping',
    // 价格标题
    totalFooterStr: 'Total',
    saveFooterStr: 'Save',
    // 按钮
    checkOutStr: 'Check Out',
    submitStr: 'Submit',
    saveStr: 'Save',
    cancelStr: 'Cancel',
    confirmStr: 'Confirm',
    //
    viewCartStr: 'View Cart',
    viewOrderStr: 'view Order',
    homeStr: 'Home',
    contactUsStr: 'Contact Us',
    loginStr: 'Login',
    registerStr: 'Register',
    changePasswordStr: 'Change Password',
    quotationStr: 'Get Quotation',
    sendMessageStr: 'Send Message',
    bankReceiptStr: 'Bank Receipt',
    payNowStr: 'Pay Now',
    applyAfterSaleStr: 'apply after-sale',
    confirmDeliveryStr: 'Confirm Delivery',
    rebuyStr: 'Rebuy',
    customerServiceStr: 'Customer Service',
    downloadStr: 'Download',
    // Login To View The Price
    loginToViewThePriceStr: 'Log in and add to cart'
  },
  orderCom: {
    // price-all-box - 整体价格
    retailPriceStr: 'Retail Price',
    subtotalStr: 'Subtotal',
    shippingStr: 'Shipping',
    discountStr: 'Discount',
    partsPriceStr: 'Parts Price',
    grandTotalStr: 'Grand Total',
    //
    orderIdStr: 'Order.No',
    orderPiStr: 'PI.No',
    afterSaleIdStr: 'After-sale.No',
    orderTotalStr: 'Total',
    createTimeStr: 'Delivery Time',
    orderStatusStr: 'Status',
    //
    productListTitStr: 'Order Detail',
    shippingTitStr: 'Shipping Term',
    paymentTitStr: 'Payment Methods',
    materialFlowStr: 'Tracking Number',
    bankInfoStr: 'Bank Information',
    bankReceiptStr: 'Bank Receipt'
  },
  // 登录页面
  login: {
    titleStr: 'Login',
    introduceStr: 'Welcome to MedWish.com. Login/sign in now.',
    usernameForm: 'Your e-mail',
    usernameStr: 'email',
    passwordForm: 'Enter your password',
    passwordStr: 'password',
    rememberForm: 'Remember me',
    saveBtn: 'Login',
    forgotStr: 'Forgot Password?',
    registerStr: 'register',
    dividerStr: 'Or Login with',
    loginSuccessHint: 'Login successful',
    loginThirdpartySuccessHint: 'You have successfully logged in'
  },
  // 忘记密码页面
  forgot: {
    titleStr: 'Password Manager',
    emailForm: 'Email',
    passwordForm: 'New Password',
    passwordTwoForm: 'Confirm New Password',
    codeForm: 'Code',
    codeStr: 'send code',
    saveBtn: 'Change Password',
    emailHint: 'Please fill in email',
    codeSuccessHint: 'Successfully sent',
    passwordSuccessHint: 'Password modified successfully'
  },
  // 注册页面
  register: {
    titleStr: 'Create account!',
    introduceStr: 'Register to get started.',
    loginIntroduceStr: 'Already have an account?',
    goLoginStr: 'Log in',
    firstNameForm: 'First Name',
    lastNameForm: 'Last Name',
    nationForm: 'Nation',
    phoneForm: 'Phone',
    emailForm: 'Email',
    passwordForm: 'Password',
    passwordTwoForm: 'Confirm Password',
    identityTypeForm: 'Identity Type',
    referrerForm: 'Recommender',
    rulesLeftForm: 'By registering, you are agreeing with our',
    rulesOneForm: 'Terms of Use',
    rulesTwoForm: 'Privacy Policy',
    rulesAndForm: 'and',
    saveBtn: 'register',
    rulesHint: 'Please check the following Term of use and Pricacy Policy',
    registeSuccessrHint: 'You have now successfully registered account to log in'
  },
  // 首页
  index: {
    // 三大方式
    typeLeftText: 'AR Showroom',
    typeCentreText: 'Financial Service',
    typeRightText: 'Live',
    typeCityText: 'City Partner',
    // 活动
    activityMoreText: 'More',
    // 产品
    productTitleText: 'Products Recommendation',
    // 注册提醒
    registerShowText: 'REGISTER AND GET 5% OFF',
    registerText: 'REGISTER'
  },
  // 搜索
  search: {
    searchStr: 'Search...',
    searchHistoryText: 'Search Discovery',
    trendText: 'Trending Search',
    searchBtnText: 'search',
    searchBtnStr: 'seek'
  },
  // 产品+产品详情
  product: {
    // 产品列表
    titleStr: 'Clinical Trial & LAB',
    // 产品详情
    setStr: 'set',
    saveStr: 'You save',
    soldStr: 'sold',
    tipStr1: '18-36 Months Warranty',
    tipStr2: 'Full-Time Online Service',
    tipStr3: 'Wholesale Prices For Hospital',
    infoTitleStr: 'PARAMETERS',
    detailTitleStr: 'DESCRIPTION',
    wishlistStr: 'Wishlist',
    cartFooterStr: 'Add To Cart',
    checkFooterStr: 'check out',
    recommendText: 'Related Products'
  },
  // 产品quotation
  quotation: {
    titleStr: 'Get Quotation',
    infoStr: 'Not satisfied with the unit price? Get a free quote on <br />bulk quantities within 8 hours.',
    nameForm: 'Name',
    emailForm: 'Email',
    nationForm: 'Nation',
    phoneForm: 'Phone No.(+Country Code)',
    companyNameForm: 'Company/Hospital Name',
    productNameForm: 'Product',
    messageForm: 'Message',
    saveBtn: 'Get Quotation'
  },
  // 购物车
  cart: {
    titleNavStr: 'Shopping Cart',
    titeleStr: 'Your cart',
    allFooterStr: 'All',
    checkFooterStr: 'check out',
    delStr: 'Delete',
    delWarnStr: 'Please select the product you want to delete',
    delPopupStr: 'Are you sure you want to delete?'
  },
  // 订单结算页面
  settlement: {
    titleNavStr: 'Checkout',
    titleStr: 'Order Confirmation',
    // 运输
    transportStr: 'Shipping Term',
    seaStr: 'Sea Freight — $500.00',
    seaDateStr: '(15-35 days)',
    airStr: 'Air Freight — $1,000.00',
    airDateStr: '(5-10 Days)',
    landStr: 'Free ship',
    landDateStr: '(15-35 Days)',
    // 支付
    payStr: 'Payment shippings',
    ttOneTitleStr: 'T/T 50% Prepaid, 50% Paid before Shipment',
    ttOneInfoStr:
      'BANK INFORMATION<br />Bank Name: BANK OF NINGBO<br />Address: NO.129 WANGDUN ROAD, SUZHOU INDUSTRIAL PARK, JIANGSU PROVINCE CHINA <br />Account No.:75122025000038610<br />SWIFT Bic:BKNBCN2NSUZ<br />Beneficiary:Jiangsu Medwish.com Network Technology Co., Ltd<br />',
    ttTwoTitleStr: 'T/T Full Payment',
    ttTwoInfoStr:
      'BANK INFORMATION<br />Bank Name: Agricultural Bank of China, Suzhou Branch<br />Address: 17-18/F, 21 Shishan Road, Suzhou, China<br />Account No.: 10525814040047938<br />SWIFT Bic: ABOCCNBJ103<br />Beneficiary: Jiangsu Medwish.com Network Technology Co., Ltd <br />',
    lcTitleStr: 'L/C Full Payment',
    payPalTitleStr: 'payPal',
    serviceTitleStr: 'Financing Service',
    serviceInfoStr: 'Apply With Your Financial Report',
    // 订单内容
    orderListStr: 'Order List',
    checkFooterStr: 'check out',
    addressHint: 'Please enter the address',
    orderNoHint: 'This order does not exist'
  },
  // 地址编辑
  addressEdit: {
    titleNavStr: 'Shipping Address',
    firstNameForm: 'First Name',
    lastNameForm: 'Last Name',
    nationForm: 'Nation',
    phoneForm: 'Phone',
    addressForm1: 'Address Line 1',
    addressForm2: 'Address Line 2',
    provinceForm: 'State/Province',
    cityForm: 'City',
    portForm: 'Port',
    postalcodeForm: 'Post/Zip Code',
    saveBtn: 'Save',
    addSuccessrHint: 'Address added successfully',
    editSuccessrHint: 'Address modification successful'
  },
  // 订单结算确认页面
  orderConfirm: {
    titleNavStr: 'Order Confirmation',
    idStr: 'order.no',
    timeStr: 'order time',
    totalStr: 'Grand Total',
    customerStr: 'customer',
    statusStr: 'status',
    payStr: 'payment',
    orderListStr: 'Order List',
    downloadBtn: 'Download Quotation',
    payBtn: 'Pay Now',
    afterBtn: 'apply after-sale',
    customerServiceBtn: 'Customer Service',
    payHint: 'Do you want to make the payment now',
    payTypeHint: 'Please pay offline'
  },
  // 支付结果页面
  payRes: {
    titleNavStr: 'Payment',
    successStr: 'Payment Successful!',
    successInfoStr: 'Thank you for your purchase.',
    failStr: 'Payment failed!',
    failInfoStr: 'Please try again.',
    orderBtn: 'View Order',
    homeBtn: 'HOME'
  },
  // 订单列表页面
  orderList: {
    titleNavStr: 'My Orders',
    payBtn: 'Pay Now',
    // 订单状态 - 下拉框
    allOrdersStr: 'All orders',
    unpaidStr: 'Unpaid',
    completedStr: 'Completed',
    processingStr: 'Processing',
    shippedStr: 'Shipped',
    failStr: 'unfinished'
  },
  // setting
  setting: {
    titleNavStr: 'Settings',
    aboutMedWishStr: 'About MedWish.com',
    contactUsStr: 'Contact Us',
    returnAndRefundPolicyStr: 'Return and Refund Policy',
    privacyPolicyStr: 'Privacy Policy',
    transactionRulesStr: 'Transaction Rules',
    certificationsStr: 'Certifications',
    shippingPolicyStr: 'Shipping Policy',
    termsConditionsStr: 'Terms & Conditions',
    financingServiceStr: 'Financing Service',
    cityPartnerStr: 'City partner',
    signOutStr: 'sign out'
  },
  // 个人中心
  my: {
    noLoginStr: 'Login/Register',
    myInfoStr: 'Set up my account information',
    orderTitleStr: 'My Orders',
    allStr: 'View All',
    servicesStr: 'More Services',
    supportStr: 'Support',
    transactionRulesStr: 'Transaction Rules',
    aboutMedwishStr: 'About medwish.com',
    contactUsStr: 'Contact us',
    productStr: 'Recommended products',
    wishlistStr: 'Wishlist'
  },
  // 个人信息
  myInfo: {
    titleNavStr: 'Profile',
    profileStr: 'Your profile',
    transportationStr: 'Shopping Address',
    passwordStr: 'Password Manager'
  },
  // 修改个人信息
  myEdit: {
    titleNavStr: 'Your Profile',
    firstNameForm: 'First Name',
    lastNameForm: 'Last Name',
    companyNameForm: 'Company Name',
    jobTitleForm: 'Job Title',
    genderForm: "That's how you like to be called",
    birthdayForm: 'Birthday',
    emailForm: 'Email',
    phoneForm: 'Phone',
    saveBtn: 'Save',
    editSuccessrHint: 'Edited successfully',
    // 性别状态 - 下拉框
    manStr: 'gentleman',
    womanStr: 'lady',
    unknownStr: 'unknown'
  },
  // 所有静态页面
  static: {
    // 标题
    aboutMedWishStr: 'About MedWish.com',
    contactUsStr: 'Contact Us',
    returnAndRefundPolicyStr: 'Return and Refund Policy',
    privacyPolicyStr: 'Privacy Policy',
    transactionRulesStr: 'Transaction Rules',
    certificationsStr: 'Certifications',
    shippingPolicyStr: 'Shipping Policy',
    termsConditionsStr: 'Terms & Conditions',
    financingServiceStr: 'Financing Service'
  },
  // 联系我们表单
  contactUs: {
    firstNameForm: 'First Name',
    lastNameForm: 'Last Name',
    jobTitleForm: 'Job title',
    emailForm: 'Email',
    nationStr: 'Nation',
    phoneForm: 'Phone',
    companyNameForm: 'Company Name',
    messageForm: 'Message',
    saveBtn: 'Send Message'
  },
  // 金融表单
  financingService: {
    firstNameForm: 'First Name',
    lastNameForm: 'Last Name',
    emailForm: 'Email',
    nationStr: 'Country',
    phoneForm: 'Telephone',
    whatsappForm: 'Whatsapp',
    companyNameForm: 'Company Name',
    addressForm: 'Company Address',
    areYouForm: 'Are you?',
    whatKindOfProductAreYouInterestedInForm: 'What kind of product are you interested in?',
    whatAboutYourCompanyRevenueForm: 'What about your company revenue?',
    doYouImportFromChinaBeforeForm: 'Do you import from China Before?',
    whichServiceDoYouApplyForm: 'Which Service Do You Apply?',
    howMuchDoYouApplyForm: 'How Much Do You Apply? ($50,000-$1,000,000)',
    creditPeriodForm: 'Credit Period',
    saveBtn: 'Save'
  },
  // 错误页面
  noInternet: {
    titleStr: 'Oops, No Internet Found!',
    infoStr: 'There is a connection error. Please check your <br />connection and try again'
  }
};
