import { createApp } from 'vue';
import '@khmyznikov/pwa-install/bundle';
// global css
import 'uno.css';
import '@/assets/styles/index.scss';
import 'element-plus/theme-chalk/dark/css-vars.css';
import Vant from 'vant';
import { Lazyload } from 'vant';
import 'vant/lib/index.css';
// import Lazyload from 'vant/es/lazyload/index';

// App、router、store
import App from './App.vue';
import store from './store';
import router from './router';
import { useAppStore } from '@/store/modules/app';
const appStore = useAppStore(store);

// 自定义指令
import directive from './directive';

// 注册插件
import plugins from './plugins/index'; // plugins
import { download } from '@/utils/request';

// 预设动画
import animate from './animate';

// svg图标
import 'virtual:svg-icons-register';
import ElementIcons from '@/plugins/svgicon';

// flag-icon-css - 全球国旗
import 'flag-icon-css/css/flag-icons.css';

// permission control
import './permission';

import { useDict } from '@/utils/dict';
import { fnOpenRoute } from '@/utils/index';
import { fnGetLinkOutObj } from '@/api/dict';
import { getConfigKey, updateConfigByKey } from '@/api/system/config';
import { parseTime, addDateRange, handleTree, selectDictLabel, selectDictLabels } from '@/utils/ruoyi';

// 适配rem
import initFontSizePc from '@/utils/rem';
import { comWinW } from '@/utils/rem';
initFontSizePc();

// eventBus
import mitt from 'mitt';

// currency.js
import currency from 'currency.js';

// vConsole
// import vConsole from 'vconsole';
// const vconsole = new vConsole();

// vue-meta
import { createMetaManager } from 'vue-meta';

import { commonTitObj } from '@/api/dict';

const app = createApp(App);
// 全局方法挂载
app.config.globalProperties.useDict = useDict;
app.config.globalProperties.fnOpenRoute = fnOpenRoute;
app.config.globalProperties.comLinkOutObj = fnGetLinkOutObj();
app.config.globalProperties.getConfigKey = getConfigKey;
app.config.globalProperties.updateConfigByKey = updateConfigByKey;
app.config.globalProperties.download = download;
app.config.globalProperties.parseTime = parseTime;
app.config.globalProperties.handleTree = handleTree;
app.config.globalProperties.addDateRange = addDateRange;
app.config.globalProperties.selectDictLabel = selectDictLabel;
app.config.globalProperties.selectDictLabels = selectDictLabels;
app.config.globalProperties.animate = animate;
app.config.globalProperties.mittBus = mitt();
app.config.globalProperties.fnComCurrency = currency;
app.config.globalProperties.$currencySignObj = { USD: 'USD', MXN: 'Mex$' }; // 币种符号
app.config.globalProperties.fnGetCurrencySign = () => {
  return app.config.globalProperties.$currencySignObj?.[appStore.currency] || '$';
};
// 汇率换算 - 输入美元（分）值，按当前币种返回（分）
app.config.globalProperties.fnComExchange = (val: any) => {
  const rate = appStore.currencyRateObj?.[appStore.currency] || 1;
  return currency(val || 0).multiply(rate || 1);
};
// 货币格式化 - 默认两位小数、千分位
app.config.globalProperties.fnComCurrencyFormat = (val: any, opt: any = {}) => {
  return app.config.globalProperties.fnComExchange(val).format({
    symbol: app.config.globalProperties.fnGetCurrencySign(),
    precision: 2,
    ...opt
  });
};
// 价格展示（美元分 -> 当前币种元）
app.config.globalProperties.fnComPrice = (val: any) => {
  return app.config.globalProperties.fnComExchange(val).divide(100).format({
    symbol: app.config.globalProperties.fnGetCurrencySign()
  });
};
app.config.globalProperties.$commonTitObj = commonTitObj;
app.config.globalProperties.fnComThousandbitDivision = (val?: any) => {
  return new Intl.NumberFormat().format(val || 0);
};
// 全局变量
app.config.globalProperties.$winW = comWinW;

app.use(ElementIcons);
app.use(Vant);
app.use(Lazyload, {
  lazyComponent: true
});
app.use(router);
app.use(store);
app.use(plugins);
app.use(
  createMetaManager(false, {
    meta: { tag: 'meta', nameless: true }
  })
);
// 自定义指令
directive(app);

app.mount('#app');
