import site from '@/config/site';
/**
 * 静态字典
 */

// 运输方式
export const fnGetDeliveryWay = () => {
  let wayArr = [] as any;
  // city国家站点
  if (site.id == 1) {
    wayArr = [
      {
        lable: 'DDU',
        value: 3,
        port: '',
        money: 'Freeship',
        info: '',
        shipping: '0'
      }
    ];
  } else {
    wayArr = [
      {
        lable: 'EXW',
        value: 0,
        port: 'Add:Zhangjiagang',
        money: 'Freeship',
        info: '',
        shipping: ''
      },
      {
        lable: 'FOB',
        value: 1,
        port: 'Port:Shanghai/Guangzhou',
        money: '300USD',
        info: '',
        shipping: ''
      },
      {
        lable: 'CIF',
        value: 2,
        port: '',
        money: 'Negotiable',
        info: 'Shipping cost will added within 12hours',
        shipping: 'Negotiable'
      },
      {
        lable: 'DDU',
        value: 3,
        port: '',
        money: 'Negotiable',
        info: 'Shipping cost will added within 12hours',
        shipping: 'Negotiable'
      }
    ];
  }
  return wayArr || [];
};

// price-all-box 总体价格 - pageFlag: 页面标识
export const fnGetPriceAll = (pageFlag: any = '') => {
  let obj;
  if (pageFlag == 'cart') {
    // 购物车
    obj = {
      titleStr: 'Order summary',
      listArr: [
        {
          lable: 'Retail Price',
          extraClass: '',
          extraMoneyClass: 'gray',
          showKey: 'totalMoney',
          sign: '',
          specialFlag: ''
        },
        // {
        //   lable: 'Subtotal',
        //   extraClass: '',
        //   extraMoneyClass: '',
        //   showKey: 'subtotalMoney',
        //   sign: '',
        //   specialFlag: ''
        // },
        // {
        //   lable: 'Shipping',
        //   extraClass: '',
        //   extraMoneyClass: '',
        //   showKey: 'shippingMoney',
        //   sign: '',
        //   specialFlag: 'shipping'
        // },
        {
          lable: 'Discount',
          extraClass: '',
          extraMoneyClass: 'tangerine',
          showKey: 'discountMoney',
          sign: '-',
          specialFlag: ''
        },
        {
          lable: 'Parts Price',
          extraClass: '',
          extraMoneyClass: '',
          showKey: 'totalSelectionPrice',
          sign: '',
          specialFlag: ''
        },
        {
          lable: 'Grand Total',
          extraClass: 'price-all-item-all',
          extraMoneyClass: '',
          showKey: 'resultMoney',
          sign: '',
          specialFlag: 'grandTotal'
        }
      ]
    };
  } else if (pageFlag == 'pointexchangeFlag') {
    obj = {
      titleStr: 'Order summary',
      shippingRemarkTit: 'Shipping', // 当grandTotal时运费备注标题
      listArr: [
        {
          lable: 'Retail Price',
          extraClass: '',
          extraMoneyClass: 'gray',
          showKey: 'totalMoney',
          sign: '',
          specialFlag: '' // 特殊标识 - 用于运费不确定情况
        },
        {
          lable: 'Subtotal',
          extraClass: '',
          extraMoneyClass: '',
          showKey: 'subtotalMoney',
          sign: '',
          specialFlag: ''
        },
        {
          lable: 'Shipping',
          extraClass: '',
          extraMoneyClass: '',
          showKey: 'shippingMoney',
          sign: '',
          specialFlag: 'shipping'
        },
        {
          lable: 'Discount',
          extraClass: '',
          extraMoneyClass: 'tangerine',
          showKey: 'discountMoney',
          sign: '-',
          specialFlag: ''
        },
        {
          lable: 'Parts Price',
          extraClass: '',
          extraMoneyClass: '',
          showKey: 'totalSelectionPrice',
          sign: '',
          specialFlag: ''
        },
        {
          lable: 'Points',
          extraClass: '',
          extraMoneyClass: '',
          showKey: 'points',
          sign: '',
          specialFlag: '',
          pointsFlag: true
        },
        {
          lable: 'Grand Total',
          extraClass: 'price-all-item-all',
          extraMoneyClass: '',
          showKey: 'pointsPrice',
          sign: '',
          specialFlag: 'grandTotal'
        }
      ]
    };
  } else {
    obj = {
      titleStr: 'Order summary',
      shippingRemarkTit: 'Shipping', // 当grandTotal时运费备注标题
      listArr: [
        {
          lable: 'Retail Price',
          extraClass: '',
          extraMoneyClass: 'gray',
          showKey: 'totalMoney',
          sign: '',
          specialFlag: '' // 特殊标识 - 用于运费不确定情况
        },
        {
          lable: 'Subtotal',
          extraClass: '',
          extraMoneyClass: '',
          showKey: 'subtotalMoney',
          sign: '',
          specialFlag: ''
        },
        {
          lable: 'Shipping',
          extraClass: '',
          extraMoneyClass: '',
          showKey: 'shippingMoney',
          sign: '',
          specialFlag: 'shipping'
        },
        {
          lable: 'Discount',
          extraClass: '',
          extraMoneyClass: 'tangerine',
          showKey: 'discountMoney',
          sign: '-',
          specialFlag: ''
        },
        {
          lable: 'Parts Price',
          extraClass: '',
          extraMoneyClass: '',
          showKey: 'totalSelectionPrice',
          sign: '',
          specialFlag: ''
        },
        {
          lable: 'Grand Total',
          extraClass: 'price-all-item-all',
          extraMoneyClass: '',
          showKey: 'resultMoney',
          sign: '',
          specialFlag: 'grandTotal'
        }
      ]
    };
  }
  return obj || {};
};
export const fnGetMoneyObj = () => {
  return {
    totalMoney: 0, // 原价
    subtotalMoney: 0, // 杂费
    shippingMoney: 0, // 运费
    discountMoney: 0, // 优惠金额
    totalSelectionPrice: 0, // 配件总价格
    resultMoney: 0, // 实际价格
    deliveryWayObj: {}
  };
};

// 支付方式
import paypalImg from '@/assets/images/wrap/img/payment_icon_paypal@2x.png';
import payttImg from '@/assets/images/wrap/img/payment_icon_tt@2x.png';
import paylcImg from '@/assets/images/wrap/img/payment_icon_lc@2x.png';
import paycardImg from '@/assets/images/wrap/img/payment_icon_credicard@2x.png';
import payfinImg from '@/assets/images/wrap/img/payment_icon_financing@2x.png';
import ziyuanImg from '@/assets/images/wrap/img/ziyuan.png';
export const fnGetPayObj = () => {
  let payObj = {} as any;
  // city国家站点
  if (site.id == 1) {
    payObj = {
      defaultVal: 7,
      listArr: [
        // 本地币
        {
          lable: 'Local Currency(Mexico Pesos)',
          subTit: '',
          info: '',
          infoList: [],
          imgSrc: ziyuanImg,
          value: 7,
          showFlag: 0,
          bigClass: false
        },
        {
          lable: 'Credit card',
          subTit: '',
          info: '',
          infoList: [],
          imgSrc: paycardImg,
          value: 9,
          showFlag: 0,
          bigClass: false,
          infoHtml:
            'Supports credit card payment. Transaction fees and credit limits are determined by your card‑issuing bank. Please check your available limit before paying.'
        },
        {
          lable: 'T/T 50% Prepaid, 50% Paid before Shipment(USD Dollars)',
          subTit: '',
          info: 'BANK INFORMATION<br />Bank Name: Agricultural Bank of China, Suzhou Branch<br />Address: 17-18/F, 21 Shishan Road, Suzhou, China<br />Account No.: 10525814040047938<br />SWIFT Bic: ABOCCNBJ103<br />Beneficiary: Jiangsu Medwish.com Network Technology Co., Ltd <br />',
          infoList: [],
          imgSrc: payttImg,
          value: 0,
          showFlag: 0,
          bigClass: false
        },
        {
          lable: 'T/T Full Payment(USD Dollars)',
          subTit: '',
          info: 'BANK INFORMATION<br />Bank Name: Agricultural Bank of China, Suzhou Branch<br />Address: 17-18/F, 21 Shishan Road, Suzhou, China<br />Account No.: 10525814040047938<br />SWIFT Bic: ABOCCNBJ103<br />Beneficiary: Jiangsu Medwish.com Network Technology Co., Ltd <br />',
          infoList: [],
          imgSrc: payttImg,
          value: 1,
          showFlag: 0,
          bigClass: false
        }
      ]
    };
  } else {
    payObj = {
      defaultVal: 7,
      listArr: [
        // 本地币
        {
          lable: 'Local Currency',
          subTit: '',
          info: '',
          infoList: [],
          imgSrc: ziyuanImg,
          value: 7,
          showFlag: 0,
          bigClass: false
        },
        {
          lable: 'Credit card',
          subTit: '',
          info: '',
          infoList: [],
          imgSrc: paycardImg,
          value: 9,
          showFlag: 0,
          bigClass: false,
          infoHtml:
            'Supports credit card payment. Transaction fees and credit limits are determined by your card‑issuing bank. Please check your available limit before paying.'
        },
        {
          lable: 'payPal',
          subTit: '',
          info: '',
          infoList: [],
          imgSrc: paypalImg,
          value: 3,
          showFlag: 0,
          bigClass: false
        },
        {
          lable: 'T/T 50% Prepaid, 50% Paid before Shipment',
          subTit: '',
          info: 'BANK INFORMATION<br />Bank Name: Agricultural Bank of China, Suzhou Branch<br />Address: 17-18/F, 21 Shishan Road, Suzhou, China<br />Account No.: 10525814040047938<br />SWIFT Bic: ABOCCNBJ103<br />Beneficiary: Jiangsu Medwish.com Network Technology Co., Ltd <br />',
          infoList: [],
          imgSrc: payttImg,
          value: 0,
          showFlag: 0,
          bigClass: false
        },
        {
          lable: 'T/T Full Payment',
          subTit: '',
          info: 'BANK INFORMATION<br />Bank Name: Agricultural Bank of China, Suzhou Branch<br />Address: 17-18/F, 21 Shishan Road, Suzhou, China<br />Account No.: 10525814040047938<br />SWIFT Bic: ABOCCNBJ103<br />Beneficiary: Jiangsu Medwish.com Network Technology Co., Ltd <br />',
          infoList: [],
          imgSrc: payttImg,
          value: 1,
          showFlag: 0,
          bigClass: false
        },
        {
          lable: 'L/C Full Payment',
          subTit: '',
          info: '',
          infoList: [],
          imgSrc: paylcImg,
          value: 2,
          showFlag: 0,
          bigClass: false
        },
        {
          lable: 'Credit card (Pay with payPal account)',
          subTit: '',
          info: '',
          infoList: [],
          imgSrc: paycardImg,
          value: 6,
          showFlag: 0,
          bigClass: false
        },
        // {
        //   lable: 'Credit card',
        //   subTit: '',
        //   info: '',
        //   infoList: [],
        //   imgSrc: paycardImg,
        //   value: 8,
        //   showFlag: 0,
        //   bigClass: false,
        //   infoHtml:
        //     'Supporting Region: <br />The United States, The United Kingdom, Japan, Australia, Hong Kong (China), Austria, Belgium, Bulgaria, Croatia Cyprus, Czech Republic, Denmark (excluding Faroe Islands and Greenland), Estonia,Finland, France, Germany, Greece, Hungary, Iceland, Ireland, Italy, Latvia, Liechtenstein, Lithuania, Luxembourg, Malta, Netherlands, Norway, Poland, Portugal, Romania, Slovakia, Slovenia, Spain, Sweden'
        // },
        {
          lable: 'Financing Service',
          subTit: 'Apply With Your Financial Report',
          info: '',
          infoList: [
            {
              lable: 'T/T',
              value: 0
            },
            {
              lable: 'L/C',
              value: 1
            }
          ],
          imgSrc: payfinImg,
          value: 5,
          showFlag: 5000000,
          bigClass: true
        }
      ]
    };
  }
  return payObj || {};
};

// 外链跳转 - 唯一
// const instance = getCurrentInstance() as ComponentInternalInstance;
// const proxy = instance.proxy as any;
// proxy?.comLinkOutObj[0]?.dictValue
export const fnGetLinkOutObj = () => {
  return [
    {
      dictLabel: 'whatsapp-1',
      dictValue: 'https://wa.me/+8613073336659'
    },
    {
      dictLabel: 'whatsapp-2', // 已抛弃 - 没用
      // dictValue: 'https://api.whatsapp.com/send/?phone=13073336659&text&type=phone_number&app_absent=0',
      dictValue: 'https://wa.me/+8613073336659'
    },
    {
      dictLabel: 'facebook',
      // dictValue: 'https://www.facebook.com/HospitalTurnkeyProject',
      dictValue: 'https://www.facebook.com/globalb2bmedical/'
    },
    {
      dictLabel: 'instagram',
      // dictValue: 'https://www.instagram.com/accounts/login/'
      dictValue: 'https://www.instagram.com/medwishchina/'
    },
    {
      dictLabel: 'x',
      // dictValue: 'https://x.com/i/flow/login',
      dictValue: 'https://x.com/Medwish_com'
    },
    {
      dictLabel: 'linkedin',
      // dictValue: 'https://cn.linkedin.com/company/gbmmmd',
      dictValue: 'https://www.linkedin.com/company/medwishchina/'
    },
    {
      dictLabel: 'youtube',
      // dictValue: 'https://www.youtube.com/channel/UCpO6KFh2cMienbUfigNFHGA',
      dictValue: 'https://www.youtube.com/@medwishchina'
    }
  ];
};

// 评价内容
export const fnGetEvaluateList = () => {
  return [
    'Fast delivery and the medical device works exactly as expected. Very satisfied with this purchase!',
    'The device is super easy to use, even for someone who’s not tech-savvy.',
    'Excellent customer service! They answered all my questions about the device clearly and promptly.',
    'The device is well-made and feels durable, worth every penny I spent.',
    'My order arrived well-packaged and ahead of the estimated date. No damage at all.',
    'Super convenient!',
    'The setup process was quick and simple—didn’t need to spend hours figuring it out.',
    'The device’s display is clear and easy to read, which is a big plus for daily checks.',
    'Very happy with how quiet the device is—no loud noises when it’s in use.',
    'It has helped me keep track of my health data effectively. Will recommend to family!',
    'Smooth checkout process and detailed product info—knew exactly what I was buying.',
    'The device comes with clear instructions, making it easy to get started right away.',
    'Fast shipping even during a busy season, and the device was in perfect condition.',
    'It’s comfortable to use for long periods, no discomfort at all.',
    'The customer support team helped me troubleshoot a small issue quickly—great service!',
    'It’s easy to clean after use, which is important for keeping things hygienic.',
    'It’s compact and doesn’t take up much space, perfect for small storage areas at home.',
    'The device’s build quality is top-notch, feels sturdy and long-lasting.',
    'It provides consistent results, so I can trust the data it gives me.',
    'The order was tracked easily through the platform—I always knew where my package was.',
    'The device is designed thoughtfully, with user-friendly buttons and controls.',
    'It’s helped me manage my health better by providing quick, reliable feedback.',
    'The packaging was secure, ensuring the device didn’t get damaged during shipping.',
    'The device works with standard accessories, so I don’t have to buy special parts.',
    'The platform offered a fair price for such a high-quality medical device.',
    'It’s easy to assemble—no extra tools needed, just follow the simple steps.',
    'The device’s functions are exactly what I needed, no unnecessary extra features.',
    'The customer team followed up after delivery to check if the device worked well—nice touch!',
    'It’s compatible with different power outlets, so I can use it in different places.',
    'The device’s design is sleek and modern, fits well with my home decor.',
    'It’s simple enough for my elderly family members to use on their own.',
    'The shipping was discreet, which I appreciate for personal health devices.',
    'The device’s manual is easy to understand, with clear diagrams and steps.',
    'It’s durable enough for daily use—no signs of wear even after months of use.',
    'The platform’s return policy was clear, which gave me confidence to buy.',
    'It provides detailed data reports, helping me share info with my healthcare provider easily.',
    'The device is quiet and unobtrusive, so it doesn’t disturb others when in use.',
    'The device’s sensors are sensitive and accurate, capturing data correctly every time.',
    'The customer service team was patient when I asked multiple questions.',
    'It’s lightweight but still feels solid—easy to carry without feeling flimsy.',
    'The device’s interface is intuitive, no need to read the manual over and over.',
    'It’s helped me stay on top of my health goals with regular, reliable checks.',
    'The order arrived with all the necessary accessories—nothing was missing.',
    'The device works well in different environments, not just at home.',
    'The platform made ordering the device simple, and tracking was hassle-free.',
    'Overall, a great medical device—accurate, easy to use, and delivered quickly. Highly recommend!'
  ];
};

// 公共字段
export const commonTitObj = {
  common: {
    confirmText: 'Confirm',
    cancelText: 'Cancel',
    closeText: 'Close',
    saveText: 'Save',
    successOperationText: 'operate successfully',
    failOperationText: 'operation failure',
    nolistText: 'Go Shopping',
    // 表单验证提示
    inputHint: 'please enter',
    selectHint: 'please choose',
    passwordHint: 'Two different passwords',
    formSuccessHint: 'successfully submitted',
    // 上传文件提示
    fileAstrictHint: 'Only one image can be uploaded at a time', // 单次只能上传一张图片
    fileSizeAstrictHint: 'The file size exceeds the limit', // 文件大小超出限制
    fileCountAstrictHint: 'The number of files has exceeded the limit', // 文件个数超出限制
    fileFormatAstrictHint: 'Upload pictures only', // 只能上传图片
    fileSuccessTextHint: 'upload successful',
    fileFailTextHint: 'Upload failed, please upload again',
    //分页
    pageLoosingText: 'Refresh',
    pageFinishedText: 'END',
    pageLoadingText: 'Loading...',
    pageErrorText: 'Fail',
    // 未登录或登录过期或退出登录判断
    logoutTitleText: 'Logout',
    logoutContText: 'Are you sure you want to log out?', // 退出登录
    logoutConfirmText: 'Yes,Logout',
    logoutCancelText: 'Cancel Logout'
  },
  // 首页
  indexMoreText: 'More',
  //
  quotationText: 'Get Quotation'
};
