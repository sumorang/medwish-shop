import { createWebHistory, createRouter, RouteOption } from 'vue-router';
import useAppStore from '@/store/modules/app';
import { comWinW } from '@/utils/rem';
import i18n from '@/lang/index';
import blogToObj from '@/api/blogTo.json';
const blogToData = JSON.parse(JSON.stringify(blogToObj));
import productListToObj from '@/api/productListTo.json';
const productListToData = JSON.parse(JSON.stringify(productListToObj));
import productToObj from '@/api/productTo.json';
const productToData = JSON.parse(JSON.stringify(productToObj));
/* Layout */
import Layout from '@/layout/index.vue';
import LayoutAll from '@/layout/indexAll.vue';
import LayoutShop from '@/layout/indexShop.vue';

/**
 * Note: 路由配置项
 *
 * hidden: true                     // 当设置 true 的时候该路由不会再侧边栏出现 如401，login等页面，或者如一些编辑页面/edit/1
 * alwaysShow: true                 // 当你一个路由下面的 children 声明的路由大于1个时，自动会变成嵌套的模式--如组件页面
 *                                  // 只有一个时，会将那个子路由当做根路由显示在侧边栏--如引导页面
 *                                  // 若你想不管路由下面的 children 声明的个数都显示你的根路由
 *                                  // 你可以设置 alwaysShow: true，这样它就会忽略之前定义的规则，一直显示根路由
 * redirect: noRedirect             // 当设置 noRedirect 的时候该路由在面包屑导航中不可被点击
 * name:'router-name'               // 设定路由的名字，一定要填写不然使用<keep-alive>时会出现各种问题
 * query: '{"id": 1, "name": "ry"}' // 访问路由的默认传递参数
 * roles: ['admin', 'common']       // 访问路由的角色权限
 * permissions: ['a:a:a', 'b:b:b']  // 访问路由的菜单权限
 * meta : {
    noCache: true                   // 如果设置为true，则不会被 <keep-alive> 缓存(默认 false)
    title: 'title'                  // 设置该路由在侧边栏和面包屑中展示的名字
    icon: 'svg-name'                // 设置该路由的图标，对应路径src/assets/icons/svg
    breadcrumb: false               // 如果设置为false，则不会在breadcrumb面包屑中显示
    activeMenu: '/system/user'      // 当路由设置了该属性，则会高亮相对应的侧边栏。
  }
 */

// 公共路由
export const constantRoutes: RouteOption[] = [
  {
    path: '',
    component: LayoutAll,
    redirect: '/index',
    hidden: true,
    children: [
      {
        path: '/mx',
        hidden: true,
        redirect: () => {
          window.location.href = 'https://www.medwish.com/mx/index';
        },
        component: () => import('@/views/mx.vue')
      },
      {
        path: '/redirect',
        component: Layout,
        hidden: true,
        children: [
          {
            path: '/redirect/:path(.*)',
            component: () => import('@/views/redirect/index.vue')
          }
        ]
      },
      {
        path: '/social-callback',
        hidden: true,
        component: () => import('@/layout/components/SocialCallback/index.vue')
      },
      {
        path: '/login',
        component: () => import('@/views/login.vue'),
        meta: {
          title: 'Login | Medwish.com',
          icon: 'dashboard'
        },
        hidden: true
      },
      {
        // 第三方登录结果 - 暂时没用
        path: '/login-other',
        component: () => import('@/views/loginOther.vue'),
        meta: {
          title: 'Login | Medwish.com',
          icon: 'dashboard'
        },
        hidden: true
      },
      {
        path: '/register',
        components: {
          default: () => import('@/views/register.vue'),
          // 公共弹框
          termsConditionsView: () => import('@/views/shop/static/termsConditions.vue'), // 规则
          privacyPolicyView: () => import('@/views/shop/static/privacyPolicy.vue') // 规则
        },
        meta: {
          title: 'Register | Medwish.com',
          icon: 'dashboard'
        },
        hidden: true,
        alias: ['/profiles-add']
      },
      // {
      //   path: '/signin',
      //   components: {
      //     default: () => import('@/views/signin.vue'),
      //     // 公共弹框
      //     termsConditionsView: () => import('@/views/shop/static/termsConditions.vue'), // 规则
      //     privacyPolicyView: () => import('@/views/shop/static/privacyPolicy.vue') // 规则
      //   },
      //   meta: {
      //     title: 'Register | Medwish.com',
      //     icon: 'dashboard'
      //   },
      //   hidden: true,
      //   alias: ['/profiles-add']
      // },
      {
        path: '/forgot',
        component: () => import('@/views/forgot.vue'),
        meta: {
          title: 'Change Pass | Medwish.com',
          icon: 'dashboard'
        },
        hidden: true
      },
      // 商城内容页面开始
      {
        path: '/',
        components: {
          default: LayoutShop,
          // 公共弹框
          termsConditionsView: () => import('@/views/shop/static/termsConditions.vue'), // 规则
          privacyPolicyView: () => import('@/views/shop/static/privacyPolicy.vue'), // 规则
          // 常用弹框
          subscriptionView: () => import('@/views/shop/pc/subscription.vue'), // 订阅 - pc
          quotationView: () => import('@/views/shop/adapt/product/quotation.vue'), // quotation
          registerView: () => import('@/views/register.vue'), // pc
          loginView: () => import('@/views/login.vue'), // pc
          forgotView: () => import('@/views/forgot.vue'), // pc
          addressEditView: () => import('@/views/shop/adapt/address/edit.vue'),
          afterSaleEditView: () => import('@/views/shop/adapt/afterSale/edit.vue'),
          bankInfoView: () => import('@/views/shop/adapt/bankInfo.vue'), // pc
          materialFlowView: () => import('@/views/shop/adapt/materialFlow.vue'), // pc
          payView: () => import('@/views/shop/adapt/afterSale/pay.vue'), // pay
          evaluationView: () => import('@/views/shop/adapt/afterSale/evaluation.vue'), // pay
          cartpacketView: () => import('@/views/shop/wrap/cart/packet.vue')
        },
        redirect: '/index',
        hidden: true,
        children: [
          {
            path: '/index',
            alias: ['/registration-promotion', '/registration-promotion/:path(.*)', '/returns'],
            component: () => import('@/views/index.vue'),
            name: 'Index',
            meta: {
              title: 'Home | MedWish.com: Global B2B Marketplace For Medical Equipments',
              icon: 'dashboard',
              // headWrap - 用于移动端头部是否显示信息 headWrapPerch - 占位  headWrapObj - 基于前面的参数对头部进行控制
              headWrap: true,
              headWrapObj: {
                headWrapPerch: false,
                homeFlag: true, // 首页标识
                backBtnShow: false, // 返回按钮显示判断
                navStairShow: true, // 一级导航分类显示判断
                wathsappBtnShow: true, // wathsapp按钮显示判断
                navBtnShow: true // 全局导航分类显示判断
              },
              // 气泡
              bubbleFlag: true
            }
          },
          // 2026.9 - 采购节活动
          {
            path: '/purchase',
            component: () => import('@/views/shop/adapt/purchase/index.vue'),
            name: 'purchase',
            meta: {
              title: 'Purchase | Medwish.com',
              icon: 'dashboard'
            }
          },
          {
            path: '/purchase-freeshipping',
            component: () => import('@/views/shop/adapt/purchase/freeshipping.vue'),
            name: 'purchaseFreeshipping',
            meta: {
              title: 'Purchase Free Shipping | Medwish.com',
              icon: 'dashboard'
            }
          },
          {
            path: '/purchase-bundledeals',
            component: () => import('@/views/shop/adapt/purchase/bundledeals.vue'),
            name: 'purchaseBundledeals',
            meta: {
              title: 'Purchase Bundle Deals | Medwish.com',
              icon: 'dashboard'
            }
          },
          {
            path: '/purchase-discount',
            component: () => import('@/views/shop/adapt/purchase/discount.vue'),
            name: 'purchaseDiscount',
            meta: {
              title: 'Purchase Discount | Medwish.com',
              icon: 'dashboard'
            }
          },
          {
            path: '/search',
            component: () => import('@/views/shop/wrap/searchView.vue'),
            name: 'search',
            meta: {
              title: 'Search | Medwish.com',
              icon: 'dashboard'
            }
          },
          {
            // 商品
            path: '/product-alias',
            alias: [
              '/shtxc-medical-dialysis-scale',
              '/shtxc-medical-dialysis-scale-en/',
              '/magnifying-glass',
              //
              '/fda-product',
              '/ce-product'
            ],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/medical-imaging',
            alias: ['/medical-imaging/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-medical-imaging',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/ward-nursing',
            alias: ['/ward-nursing/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-ward-nursing',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/or-room-and-apparatus',
            alias: ['/or-room-and-apparatus/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-or-room-and-apparatus',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/maternal-and-child-care',
            alias: ['/maternal-and-child-care/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-maternal-and-child-care',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/clinical-trial-and-lab',
            alias: ['/clinical-trial-and-lab/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-clinical-trial-and-lab',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/emergency-and-first-aid-care',
            alias: ['/emergency-and-first-aid-care/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-emergency-and-first-aid-care',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/vital-signs-monitoring-system',
            alias: ['/vital-signs-monitoring-system/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-vital-signs-monitoring-system',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/rehabilitation-therapy',
            alias: ['/rehabilitation-therapy/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-rehabilitation-therapy',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/sterilization-and-disinfection',
            alias: ['/sterilization-and-disinfection/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-sterilization-and-disinfection',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/ent-and-aesthetic-equipment',
            alias: ['/ent-and-aesthetic-equipment/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-ent-and-aesthetic-equipment',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/medical-consumables',
            alias: ['/medical-consumables/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-medical-consumables',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/hemodialysis',
            alias: ['/hemodialysis/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-hemodialysis',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/medical-teaching-model',
            alias: ['/medical-teaching-model/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-medical-teaching-model',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/operation-table',
            alias: ['/operation-table/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-operation-table',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/ophthalmic',
            alias: ['/ophthalmic/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-ophthalmic',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/rechargeable-otoscope',
            alias: ['/rechargeable-otoscope/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-rechargeable-otoscope',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/examination-table',
            alias: ['/examination-table/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-examination-table',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/fAQ',
            alias: ['/fAQ/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-fAQ',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/feeding-pump',
            alias: ['/feeding-pump/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-feeding-pump',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/head-bed-unit',
            alias: ['/head-bed-unit/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-head-bed-unit',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/obstetric-delivery-bed',
            alias: ['/obstetric-delivery-bed/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-obstetric-delivery-bed',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/air-sterilizer',
            alias: ['/air-sterilizer/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-air-sterilizer',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/beauty-bed',
            alias: ['/beauty-bed/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-beauty-bed',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/bed-head-unit',
            alias: ['/bed-head-unit/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-bed-head-unit',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/c',
            alias: ['/c/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-c',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/dialysis-chair',
            alias: ['/dialysis-chair/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-dialysis-chair',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/vital-signs-monitoring',
            alias: ['/vital-signs-monitoring/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product-alias-vital-signs-monitoring',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/product',
            redirect: (to) => {
              let timestamp = new Date().getTime();
              let idSingle = to?.query?.id?.split(',');
              // 如果json数据里面有则重定向，没有就不
              if (to?.query?.brandFlag) {
                return { path: '/product-alias', query: { ...to?.query, v: timestamp } };
              } else if (to?.query?.solutionFlag || to?.query?.searchVal || to?.query?.flag) {
                return { path: '/product-alias', query: { ...to?.query, v: timestamp } };
              } else if (productListToData && idSingle && idSingle.length > 0 && productListToData[idSingle[0]]) {
                return { path: productListToData[idSingle[0]], query: {} };
              } else {
                return { path: '/product-alias', query: { ...to?.query, v: timestamp } };
              }
            },
            component: () => import('@/views/shop/adapt/product/index.vue'),
            name: 'product',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: true,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/solution',
            alias: ['/hospital-solution', '/hospital-solution/:path(.*)', '/hospital-solution-stg-9', '/hospital-solution-stg-9a'],
            component: () => import('@/views/shop/adapt/solution.vue'),
            name: 'solution',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: false,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/product-solution',
            component: () => import('@/views/shop/wrap/product/solution.vue'),
            name: 'productSolution',
            meta: {
              title: 'Full Categories Of Hospital Solution | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: false,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/product-detail-alias',
            alias: ['/:path(.*)'],
            component: () => import('@/views/shop/adapt/product/detail.vue'),
            name: 'productDetail-alias',
            meta: {
              title: 'Product Detail | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: false,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              },
              scrollTop: true, // 回到顶部按钮样式
              bubbleFlag: true
            }
          },
          {
            path: '/product-detail',
            redirect: (to) => {
              let timestamp = new Date().getTime();
              // 如果json数据里面有则重定向，没有就不
              if (productToData && productToData[to?.query?.id]) {
                let queryObj = {} as any;
                if (to?.query?.pointexchangeFlag) queryObj.pointexchangeFlag = '1'; // 积分兑换
                return {
                  path: productToData[to?.query?.id],
                  query: { ...(queryObj || {}) }
                };
              } else {
                return { path: '/product-detail-alias', query: { ...to?.query, v: timestamp } };
              }
            },
            component: () => import('@/views/shop/adapt/product/detail.vue'),
            name: 'productDetail',
            meta: {
              title: 'Product Detail | Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: false,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              },
              scrollTop: true, // 回到顶部按钮样式
              bubbleFlag: true
            }
          },
          {
            // 购物车
            path: '/cart',
            component: () => import('@/views/shop/adapt/cart/index.vue'),
            name: 'cart',
            meta: {
              title: 'Shopping Cart | Medwish.com',
              icon: 'dashboard',
              crumbsTit: 'cart'
            }
          },
          {
            // 购物车分享 - 移动
            path: '/share',
            component: () => import('@/views/shop/wrap/cart/share.vue'),
            name: 'sharecart',
            meta: {
              title: 'Shopping Cart Share | Medwish.com',
              icon: 'dashboard'
            }
          },
          {
            // 分享 - 购物
            path: '/cartshare',
            component: () => import('@/views/shop/adapt/cart/shareLink.vue'),
            name: 'cartshare',
            meta: {
              title: 'Shopping Cart Share | Medwish.com',
              icon: 'dashboard'
            }
          },
          {
            // list匹配
            path: '/matching',
            component: () => import('@/views/shop/adapt/matching/index.vue'),
            name: 'matching',
            meta: {
              title: 'Medwish.com',
              icon: 'dashboard'
            }
          },
          {
            // brand
            path: '/brand',
            component: () => import('@/views/shop/adapt/brand/index.vue'),
            name: 'brand',
            meta: {
              title: 'Medwish.com',
              icon: 'dashboard'
            }
          },
          {
            // 个人中心
            path: '/my',
            component: () => import('@/views/shop/adapt/my/index.vue'),
            name: 'my',
            meta: { title: 'My Account | Medwish.com', icon: 'dashboard', crumbsTit: 'My Favourite', layoutBg: 'layout-grey' }
          },
          {
            path: '/my-info',
            component: () => import('@/views/shop/wrap/my/myInfo.vue'),
            name: 'myInfo',
            meta: { title: 'My Account | Medwish.com', icon: 'dashboard' }
          },
          {
            path: '/my-info-edit',
            component: () => import('@/views/shop/adapt/my/edit.vue'),
            name: 'myInfoEdit',
            meta: { title: 'My Account | Medwish.com', icon: 'dashboard', crumbsTit: 'Base Information', layoutBg: 'layout-grey' }
          },
          {
            // 订单
            path: '/order',
            component: () => import('@/views/shop/adapt/order/index.vue'),
            name: 'order',
            meta: { title: 'Order List | Medwish.com', icon: 'dashboard', crumbsTit: 'My Orders', layoutBg: 'layout-grey' }
          },
          {
            // 订单物流
            path: '/track',
            component: () => import('@/views/shop/adapt/track/index.vue'),
            name: 'track order',
            meta: { title: 'Track Order | Medwish.com', icon: 'dashboard', bgColor: '#f4f7f4' }
          },
          {
            path: '/settlement',
            component: () => import('@/views/shop/adapt/order/settlement.vue'),
            name: 'settlement',
            meta: { title: 'Checkout | Medwish.com', icon: 'dashboard' }
          },
          {
            path: '/confirm',
            component: () => import('@/views/shop/wrap/order/confirm.vue'),
            name: 'confirm',
            meta: { title: 'Order Details | Medwish.com', icon: 'dashboard' }
          },
          {
            path: '/pay',
            component: () => import('@/views/shop/wrap/order/payRes.vue'),
            name: 'payRes',
            meta: { title: 'Payment | Medwish.com', icon: 'dashboard' }
          },
          {
            // 地址 - 暂时没用
            path: '/address',
            component: () => import('@/views/shop/wrap/address/index.vue'),
            name: 'address',
            meta: { title: 'Edit Shipping Address | Medwish.com', icon: 'dashboard' }
          },
          {
            path: '/address-edit',
            component: () => import('@/views/shop/adapt/address/edit.vue'),
            name: 'addressEdit',
            meta: { title: 'Edit Shipping Address | Medwish.com', icon: 'dashboard', crumbsTit: 'Address Management', layoutBg: 'layout-grey' }
          },
          // 售后
          {
            path: '/after-sale',
            component: () => import('@/views/shop/adapt/afterSale/index.vue'),
            name: 'afterSale',
            meta: { title: 'Medwish.com', icon: 'dashboard', crumbsTit: 'After Sales', layoutBg: 'layout-grey' }
          },
          {
            path: '/after-sale-detail',
            component: () => import('@/views/shop/wrap/afterSale/detail.vue'),
            name: 'afterSaleDetail',
            meta: { title: 'Medwish.com', icon: 'dashboard' }
          },
          // set meal 套餐
          {
            path: '/set-meal',
            component: () => import('@/views/shop/adapt/setmeal/index.vue'),
            name: 'setmeal',
            meta: { title: 'Medwish.com', icon: 'dashboard' }
          },
          // 优惠券
          {
            path: '/coupon',
            component: () => import('@/views/shop/adapt/coupon/index.vue'),
            name: 'couponIndex',
            meta: { title: 'Medwish.com', icon: 'dashboard', crumbsTit: 'My Coupons', layoutBg: 'layout-grey' }
          },
          // 会员等级
          {
            path: '/grade',
            component: () => import('@/views/shop/adapt/grade/index.vue'),
            name: 'gradeIndex',
            meta: { title: 'Medwish.com', icon: 'dashboard', crumbsTit: 'Membership Level', layoutBg: 'layout-grey' }
          },
          {
            path: '/daily-check-in',
            component: () => import('@/views/shop/adapt/dailyCheckIn/index.vue'),
            name: 'dailyCheckInIndex',
            meta: { title: 'Medwish.com', icon: 'dashboard', crumbsTit: 'Daily Check-in', layoutBg: 'layout-grey' }
          },
          {
            path: '/withdraw-cash',
            component: () => import('@/views/shop/adapt/withdrawCash/index.vue'),
            name: 'withdrawCashIndex',
            meta: { title: 'Medwish.com', icon: 'dashboard', crumbsTit: 'Points Withdrawal', layoutBg: 'layout-grey' }
          },
          {
            path: '/withdraw-list',
            component: () => import('@/views/shop/wrap/withdrawCash/list.vue'),
            name: 'withdrawListIndex',
            meta: { title: 'Medwish.com', icon: 'dashboard' }
          },
          {
            path: '/faq-issue',
            component: () => import('@/views/shop/adapt/faq/index.vue'),
            name: 'faqissueIndex',
            meta: { title: 'Medwish.com', icon: 'dashboard', crumbsTit: 'FAQ', layoutBg: 'layout-grey' }
          },
          {
            path: '/suggestions',
            component: () => import('@/views/shop/adapt/suggestions/index.vue'),
            name: 'suggestionsIndex',
            meta: { title: 'Medwish.com', icon: 'dashboard', crumbsTit: 'Feedback & Suggestions', layoutBg: 'layout-grey' }
          },
          {
            path: '/pointexchange',
            component: () => import('@/views/shop/adapt/pointExchange/index.vue'),
            name: 'pointExchangeIndex',
            meta: { title: 'Medwish.com', icon: 'dashboard', crumbsTit: 'Points Exchange Center', layoutBg: 'layout-grey' }
          },
          {
            path: '/pointsdetails',
            component: () => import('@/views/shop/adapt/pointsDetails/index.vue'),
            name: 'pointsDetailsIndex',
            meta: { title: 'Medwish.com', icon: 'dashboard', crumbsTit: 'Points Details', layoutBg: 'layout-grey' }
          },
          {
            path: '/invite-for-rewards',
            component: () => import('@/views/shop/adapt/inviteForRewards/index.vue'),
            name: 'inviteForRewardsIndex',
            meta: { title: 'Medwish.com', icon: 'dashboard', crumbsTit: 'Invite For Rewards', layoutBg: 'layout-grey' }
          },
          // 文章
          {
            path: '/blog',
            component: () => import('@/views/shop/adapt/news/index.vue'),
            name: 'news-alias-blog',
            meta: {
              title: 'Medwish.com',
              icon: 'dashboard',
              crumbsTit: 'Classification',
              headWrapNavBarStr: 'news'
              // headWrapNavBarStr: i18n.global.t('forgot.titleStr')
            }
          },
          {
            path: '/blog/buying-guide',
            component: () => import('@/views/shop/adapt/news/index.vue'),
            name: 'news-alias-blog-buying-guide',
            meta: {
              title: 'Medwish.com',
              icon: 'dashboard',
              crumbsTit: 'Classification',
              headWrapNavBarStr: 'news'
              // headWrapNavBarStr: i18n.global.t('forgot.titleStr')
            }
          },
          {
            path: '/blog/hospital-projects',
            component: () => import('@/views/shop/adapt/news/index.vue'),
            name: 'news-alias-blog-hospital-projects',
            meta: {
              title: 'Medwish.com',
              icon: 'dashboard',
              crumbsTit: 'Classification',
              headWrapNavBarStr: 'news'
              // headWrapNavBarStr: i18n.global.t('forgot.titleStr')
            }
          },
          {
            path: '/blog/blog-news',
            component: () => import('@/views/shop/adapt/news/index.vue'),
            name: 'news-alias-blog-blog-news',
            meta: {
              title: 'Medwish.com',
              icon: 'dashboard',
              crumbsTit: 'Classification',
              headWrapNavBarStr: 'news'
              // headWrapNavBarStr: i18n.global.t('forgot.titleStr')
            }
          },
          {
            path: '/blog/blog-news-article',
            component: () => import('@/views/shop/adapt/news/index.vue'),
            name: 'news-alias-blog-blog-news-article',
            meta: {
              title: 'Medwish.com',
              icon: 'dashboard',
              crumbsTit: 'Classification',
              headWrapNavBarStr: 'news'
              // headWrapNavBarStr: i18n.global.t('forgot.titleStr')
            }
          },
          {
            path: '/blog/blog-news-video',
            component: () => import('@/views/shop/adapt/news/index.vue'),
            name: 'news-alias-blog-blog-news-video',
            meta: {
              title: 'Medwish.com',
              icon: 'dashboard',
              crumbsTit: 'Classification',
              headWrapNavBarStr: 'news'
              // headWrapNavBarStr: i18n.global.t('forgot.titleStr')
            }
          },
          {
            path: '/blog/medwish-curated-selection',
            component: () => import('@/views/shop/adapt/news/index.vue'),
            name: 'news-medwish-curated-selection',
            meta: {
              title: 'Medwish.com',
              icon: 'dashboard',
              crumbsTit: 'Classification',
              headWrapNavBarStr: 'news'
              // headWrapNavBarStr: i18n.global.t('forgot.titleStr')
            }
          },
          {
            path: '/news',
            redirect: (to) => {
              let timestamp = new Date().getTime();
              if (to?.query?.id == 1) {
                return { path: '/blog/buying-guide', query: {} };
              } else if (to?.query?.id == 2) {
                return { path: '/blog/hospital-projects', query: {} };
              } else if (to?.query?.id == 4) {
                return { path: '/blog/blog-news', query: {} };
              } else if (to?.query?.id == 41) {
                return { path: '/blog/blog-news-article', query: {} };
              } else if (to?.query?.id == 42) {
                return { path: '/blog/blog-news-video', query: {} };
              } else if (to?.query?.id == 5) {
                return { path: '/blog/medwish-curated-selection', query: {} };
              } else {
                return { path: '/blog', query: {} };
              }
            },
            component: () => import('@/views/shop/adapt/news/index.vue'),
            name: 'news',
            meta: {
              title: 'Medwish.com',
              icon: 'dashboard',
              crumbsTit: 'Classification',
              headWrapNavBarStr: 'news'
              // headWrapNavBarStr: i18n.global.t('forgot.titleStr')
            }
          },
          {
            path: '/blog-detail',
            alias: ['/blog/:path(.*)', '/blog/buying-guide/:path(.*)', '/blog/hospital-projects/:path(.*)', '/blog/blog-news/:path(.*)'],
            component: () => import('@/views/shop/adapt/news/detail.vue'),
            name: 'newsDetail-alias',
            meta: {
              title: 'Medwish.com',
              icon: 'dashboard',
              headWrapNavBarStr: 'news information'
            }
          },
          {
            path: '/news-detail',
            redirect: (to) => {
              let timestamp = new Date().getTime();
              // 如果json数据里面有则重定向，没有就不
              if (blogToObj && blogToObj[to?.query?.id]) {
                return { path: blogToObj[to?.query?.id], query: {} };
              } else {
                return { path: '/blog-detail', query: { ...to?.query, v: timestamp } };
              }
            },
            component: () => import('@/views/shop/adapt/news/detail.vue'),
            name: 'newsDetail',
            meta: {
              title: 'Medwish.com',
              icon: 'dashboard',
              headWrapNavBarStr: 'news information'
            }
          },
          {
            path: '/hospital-projects-register',
            alias: ['/blog/hospital-projects-register'],
            component: () => import('@/views/shop/static/hospitalProjectsRegister.vue'),
            name: 'hospitalProjectsRegister',
            meta: {
              title: 'Hospital Project Specialist | Medwish.com',
              icon: 'dashboard',
              headWrapNavBarStr: 'Hospital Projects Register'
            }
          },
          {
            path: '/hospital-projects-register-form',
            component: () => import('@/views/shop/static/hospitalProjectsRegisterForm.vue'),
            name: 'hospitalProjectsRegisterForm',
            meta: {
              title: 'Hospital Project Specialist | Medwish.com',
              icon: 'dashboard',
              headWrapNavBarStr: 'Hospital Projects Register'
            }
          },
          {
            // 设置 - 静态页面
            path: '/settings',
            component: () => import('@/views/shop/wrap/setOther/index.vue'),
            name: 'setOther',
            meta: { title: 'Settings | Medwish.com', icon: 'dashboard' }
          },
          {
            // 会员规则
            path: '/level-rules',
            component: () => import('@/views/shop/static/levelRules.vue'),
            name: 'levelRules',
            meta: { title: 'Medwish.com', icon: 'dashboard' }
          },
          {
            // 金融 - 需要登录
            path: '/financing-services',
            component: () => import('@/views/shop/static/financingServices.vue'),
            name: 'financingServices',
            meta: { title: 'Financing Services | Medwish.com', icon: 'dashboard' }
          },
          {
            path: '/financing-services-form',
            alias: ['/financing-application'],
            component: () => import('@/views/shop/static/financingServicesForm.vue'),
            name: 'financingServicesForm',
            meta: { title: 'Financing Services Form | Medwish.com', icon: 'dashboard' }
          },
          {
            // 城市合作伙伴
            path: '/city-partner',
            component: () => import('@/views/shop/static/cityPartner.vue'),
            name: 'cityPartner',
            meta: { title: 'City Partner | Medwish.com', icon: 'dashboard' }
          },
          {
            // 平台介绍
            path: '/about-medwish',
            component: () => import('@/views/shop/static/about.vue'),
            name: 'aboutMedwish',
            meta: { title: 'About Medwish.com | Medwish.com', icon: 'dashboard' }
          },
          {
            // 关于我们
            path: '/contact-us',
            component: () => import('@/views/shop/static/contactUs.vue'),
            name: 'contactUs',
            meta: { title: 'Contact Us | Medwish.com', icon: 'dashboard' }
          },
          {
            // 退货及退款政策
            path: '/return-and-refund-policy',
            component: () => import('@/views/shop/static/returnAndRefundPolicy.vue'),
            name: 'ReturnAndRefundPolicy',
            meta: { title: 'Return And Refund Policy | Medwish.com', icon: 'dashboard' }
          },
          {
            // 隐私政策
            path: '/privacy-policy',
            component: () => import('@/views/shop/static/privacyPolicy.vue'),
            name: 'privacyPolicy',
            meta: { title: 'Privacy Policy | Medwish.com', icon: 'dashboard' }
          },
          {
            // 交易规则
            path: '/transaction-rules',
            component: () => import('@/views/shop/static/transactionRules.vue'),
            name: 'transactionRules',
            meta: { title: 'Transaction Rules | Medwish.com', icon: 'dashboard' }
          },
          {
            // Certifications认证
            path: '/certifications',
            component: () => import('@/views/shop/static/certifications.vue'),
            name: 'certifications',
            meta: { title: 'Certifications | Medwish.com', icon: 'dashboard' }
          },
          {
            // 运输政策
            path: '/shipping-policy',
            component: () => import('@/views/shop/static/shippingPolicy.vue'),
            name: 'shippingPolicy',
            meta: { title: 'Shipping Policy | Medwish.com', icon: 'dashboard' }
          },
          {
            // 条款与条件
            path: '/terms-and-conditions',
            component: () => import('@/views/shop/static/termsConditions.vue'),
            name: 'termsConditions',
            meta: { title: 'Terms And Conditions | Medwish.com', icon: 'dashboard' }
          },
          {
            // 知识产权保护政策
            path: '/pntellectual-property-policy',
            component: () => import('@/views/shop/static/pntellectualPropertyPolicy.vue'),
            name: 'pntellectualPropertyPolicy',
            meta: {
              title: 'Intellectual Property Policy | Medwish.com',
              icon: 'dashboard',
              headWrapNavBarStr: 'Pntellectual Property Policy'
            }
          },
          {
            // 物流条款协议
            path: '/logistics-terms',
            component: () => import('@/views/shop/static/logisticsTerms.vue'),
            name: 'logisticsTerms',
            meta: {
              title: 'Logistics Terms | Medwish.com',
              icon: 'dashboard',
              headWrapNavBarStr: 'Logistics Terms'
            }
          },
          {
            path: '/:pathMatch(.*)*',
            component: () => import('@/views/error/noInternet.vue'),
            hidden: true,
            meta: {
              title: 'Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: false,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          },
          {
            path: '/401',
            component: () => import('@/views/error/noInternet.vue'),
            hidden: true,
            meta: {
              title: 'Medwish.com',
              icon: 'dashboard',
              headWrap: true,
              headWrapObj: {
                headWrapPerch: false,
                backBtnShow: true,
                navStairShow: true,
                wathsappBtnShow: false,
                navBtnShow: false
              }
            }
          }
        ]
      },
      {
        // ar
        path: '/ar',
        component: () => import('@/views/shop/wrap/ar.vue'),
        name: 'ar',
        meta: { title: 'AR | Medwish.com', icon: 'dashboard' }
      },
      {
        path: '/start',
        component: () => import('@/views/start.vue'),
        name: 'start',
        meta: { title: 'Medwish.com', icon: 'dashboard' }
      }
      // 商城页面结束
    ] as any
  }
];

// 动态路由，基于用户权限动态去加载
export const dynamicRoutes: RouteOption[] = [
  // {
  //   path: '/system/user-auth',
  //   component: Layout,
  //   hidden: true,
  //   permissions: ['system:user:edit'],
  //   children: [
  //     {
  //       path: 'role/:userId(\\d+)',
  //       component: () => import('@/views/system/user/authRole.vue'),
  //       name: 'AuthRole',
  //       meta: { title: '分配角色', activeMenu: '/system/user', icon: '' }
  //     }
  //   ]
  // },
  // {
  //   path: '/system/role-auth',
  //   component: Layout,
  //   hidden: true,
  //   permissions: ['system:role:edit'],
  //   children: [
  //     {
  //       path: 'user/:roleId(\\d+)',
  //       component: () => import('@/views/system/role/authUser.vue'),
  //       name: 'AuthUser',
  //       meta: { title: '分配用户', activeMenu: '/system/role', icon: '' }
  //     }
  //   ]
  // },
  // {
  //   path: '/system/dict-data',
  //   component: Layout,
  //   hidden: true,
  //   permissions: ['system:dict:list'],
  //   children: [
  //     {
  //       path: 'index/:dictId(\\d+)',
  //       component: () => import('@/views/system/dict/data.vue'),
  //       name: 'Data',
  //       meta: { title: '字典数据', activeMenu: '/system/dict', icon: '' }
  //     }
  //   ]
  // },
  // {
  //   path: '/system/oss-config',
  //   component: Layout,
  //   hidden: true,
  //   permissions: ['system:ossConfig:list'],
  //   children: [
  //     {
  //       path: 'index',
  //       component: () => import('@/views/system/oss/config.vue'),
  //       name: 'OssConfig',
  //       meta: { title: '配置管理', activeMenu: '/system/oss', icon: '' }
  //     }
  //   ]
  // },
  // {
  //   path: '/tool/gen-edit',
  //   component: Layout,
  //   hidden: true,
  //   permissions: ['tool:gen:edit'],
  //   children: [
  //     {
  //       path: 'index/:tableId(\\d+)',
  //       component: () => import('@/views/tool/gen/editTable.vue'),
  //       name: 'GenEdit',
  //       meta: { title: '修改生成配置', activeMenu: '/tool/gen', icon: '' }
  //     }
  //   ]
  // }
];

/**
 * 创建路由
 */
const router = createRouter({
  history: createWebHistory(import.meta.env.VITE_APP_CONTEXT_PATH),
  routes: constantRoutes,
  // 刷新时，滚动条位置还原 - 移动端排除
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition && useAppStore().winW > comWinW) {
      return savedPosition;
    } else {
      return { top: 0 };
    }
  }
});

export default router;
