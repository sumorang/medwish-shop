import i18n from '@/lang/index';
/**
 * 静态字典
 */

// 运输方式
export const fnGetDeliveryWay = () => {
  return [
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
          lable: i18n.global.t('orderCom.retailPriceStr'),
          extraClass: '',
          extraMoneyClass: 'gray',
          showKey: 'totalMoney',
          sign: '',
          specialFlag: ''
        },
        // {
        //   lable: i18n.global.t('orderCom.subtotalStr'),
        //   extraClass: '',
        //   extraMoneyClass: '',
        //   showKey: 'subtotalMoney',
        //   sign: '',
        //   specialFlag: ''
        // },
        // {
        //   lable: i18n.global.t('orderCom.shippingStr'),
        //   extraClass: '',
        //   extraMoneyClass: '',
        //   showKey: 'shippingMoney',
        //   sign: '',
        //   specialFlag: 'shipping'
        // },
        {
          lable: i18n.global.t('orderCom.discountStr'),
          extraClass: '',
          extraMoneyClass: 'tangerine',
          showKey: 'discountMoney',
          sign: '-',
          specialFlag: ''
        },
        {
          lable: i18n.global.t('orderCom.partsPriceStr'),
          extraClass: '',
          extraMoneyClass: '',
          showKey: 'totalSelectionPrice',
          sign: '',
          specialFlag: ''
        },
        {
          lable: i18n.global.t('orderCom.grandTotalStr'),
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
      shippingRemarkTit: i18n.global.t('orderCom.shippingStr'), // 当grandTotal时运费备注标题
      listArr: [
        {
          lable: i18n.global.t('orderCom.retailPriceStr'),
          extraClass: '',
          extraMoneyClass: 'gray',
          showKey: 'totalMoney',
          sign: '',
          specialFlag: '' // 特殊标识 - 用于运费不确定情况
        },
        {
          lable: i18n.global.t('orderCom.subtotalStr'),
          extraClass: '',
          extraMoneyClass: '',
          showKey: 'subtotalMoney',
          sign: '',
          specialFlag: ''
        },
        {
          lable: i18n.global.t('orderCom.shippingStr'),
          extraClass: '',
          extraMoneyClass: '',
          showKey: 'shippingMoney',
          sign: '',
          specialFlag: 'shipping'
        },
        {
          lable: i18n.global.t('orderCom.discountStr'),
          extraClass: '',
          extraMoneyClass: 'tangerine',
          showKey: 'discountMoney',
          sign: '-',
          specialFlag: ''
        },
        {
          lable: i18n.global.t('orderCom.partsPriceStr'),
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
          lable: i18n.global.t('orderCom.grandTotalStr'),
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
      shippingRemarkTit: i18n.global.t('orderCom.shippingStr'), // 当grandTotal时运费备注标题
      listArr: [
        {
          lable: i18n.global.t('orderCom.retailPriceStr'),
          extraClass: '',
          extraMoneyClass: 'gray',
          showKey: 'totalMoney',
          sign: '',
          specialFlag: '' // 特殊标识 - 用于运费不确定情况
        },
        {
          lable: i18n.global.t('orderCom.subtotalStr'),
          extraClass: '',
          extraMoneyClass: '',
          showKey: 'subtotalMoney',
          sign: '',
          specialFlag: ''
        },
        {
          lable: i18n.global.t('orderCom.shippingStr'),
          extraClass: '',
          extraMoneyClass: '',
          showKey: 'shippingMoney',
          sign: '',
          specialFlag: 'shipping'
        },
        {
          lable: i18n.global.t('orderCom.discountStr'),
          extraClass: '',
          extraMoneyClass: 'tangerine',
          showKey: 'discountMoney',
          sign: '-',
          specialFlag: ''
        },
        {
          lable: i18n.global.t('orderCom.partsPriceStr'),
          extraClass: '',
          extraMoneyClass: '',
          showKey: 'totalSelectionPrice',
          sign: '',
          specialFlag: ''
        },
        {
          lable: i18n.global.t('orderCom.grandTotalStr'),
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
  return {
    defaultVal: 3,
    listArr: [
      {
        lable: i18n.global.t('settlement.payPalTitleStr'),
        subTit: '',
        info: '',
        infoList: [],
        imgSrc: paypalImg,
        value: 3,
        showFlag: 0,
        bigClass: false
      },
      {
        lable: i18n.global.t('settlement.ttOneTitleStr'),
        subTit: '',
        info: i18n.global.t('settlement.ttTwoInfoStr'),
        infoList: [],
        imgSrc: payttImg,
        value: 0,
        showFlag: 0,
        bigClass: false
      },
      {
        lable: i18n.global.t('settlement.ttTwoTitleStr'),
        subTit: '',
        info: i18n.global.t('settlement.ttTwoInfoStr'),
        infoList: [],
        imgSrc: payttImg,
        value: 1,
        showFlag: 0,
        bigClass: false
      },
      {
        lable: i18n.global.t('settlement.lcTitleStr'),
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
        value: 8,
        showFlag: 0,
        bigClass: false,
        infoHtml:
          'Supporting Region: <br />The United States, The United Kingdom, Japan, Australia, Hong Kong (China), Austria, Belgium, Bulgaria, Croatia Cyprus, Czech Republic, Denmark (excluding Faroe Islands and Greenland), Estonia,Finland, France, Germany, Greece, Hungary, Iceland, Ireland, Italy, Latvia, Liechtenstein, Lithuania, Luxembourg, Malta, Netherlands, Norway, Poland, Portugal, Romania, Slovakia, Slovenia, Spain, Sweden'
      },
      {
        lable: i18n.global.t('settlement.serviceTitleStr'),
        subTit: i18n.global.t('settlement.serviceInfoStr'),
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
      dictLabel: 'whatsapp-2',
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
