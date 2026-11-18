import { UserConfig, ConfigEnv, loadEnv, defineConfig } from 'vite';

import createPlugins from './vite/plugins';
// @ts-ignore
import { terser } from 'terser';

import path from 'path';
const timestamp = new Date().getTime(); // 浏览器缓存
export default defineConfig(({ mode, command }: ConfigEnv): UserConfig => {
  const cwd = process.cwd();

  // 支持 mode: "development" | "development.mx" | "production" | "production.mx"
  //   development       → 仅加载 .env.development（主站）
  //   development.mx    → 叠加 .env.development + .env.site.mx
  const [baseMode, siteCode] = mode.split('.');
  const env = loadEnv(baseMode, cwd);
  if (siteCode) {
    const siteEnv = loadEnv(`site.${siteCode}`, cwd);
    Object.assign(env, siteEnv);
    console.log(`\n[SITE]  正在打包/开发 ${siteCode} 站点 (SITE_ID=${env.VITE_SITE_ID})\n`);
  }

  return {
    // 部署生产环境和开发环境下的URL。
    // 默认情况下，vite 会假设你的应用是被部署在一个域名的根路径上
    // 例如 https://www.ruoyi.vip/。如果应用被部署在一个子路径上，你就需要用这个选项指定这个子路径。例如，如果你的应用被部署在 https://www.ruoyi.vip/admin/，则设置 baseUrl 为 /admin/。
    base: env.VITE_APP_CONTEXT_PATH,
    resolve: {
      alias: {
        '~': path.resolve(__dirname, './'),
        '@': path.resolve(__dirname, './src'),
        '@khmyznikov/pwa-install/bundle': path.resolve(__dirname, 'node_modules/@khmyznikov/pwa-install/dist/pwa-install.bundle.js')
      },
      extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue']
    },
    // https://cn.vitejs.dev/config/#resolve-extensions
    plugins: createPlugins(env, command === 'build'),
    // 将合并后的站点环境变量（.env.site.*）注入 import.meta.env
    // 注意：Vite 只按 mode 自动加载 .env / .env.<mode>，站点覆盖文件需要手动 define 注入
    // 否则运行时 import.meta.env.VITE_APP_CONTEXT_PATH 等仍是主站的值，导致 /mx 路由被误命中跳转线上站
    define: Object.fromEntries(
      Object.entries(env)
        .filter(([key]) => key.startsWith('VITE_'))
        .map(([key, val]) => [`import.meta.env.${key}`, JSON.stringify(val)])
    ),
    build: {
      target: 'esnext',
      sourcemap: false, // 设置为false，便不会出现源码，
      // minify: true, // 启用高级压缩
      minify: 'terser',
      // brotliSize: true, // 分析压缩效果
      assetsInlineLimit: 8192, // 小于 8KB 的图片会被转换成 base64 编码的 Data URI 格式
      // chunkSizeWarningLimit: 1000, // 单个模块文件大小限制1000KB
      terserOptions: {
        compress: {
          drop_console: true,
          drop_debugger: true,
          pure_funcs: ['console.info']
        },
        format: {
          comments: false
        }
      },
      // 打包缓存问题
      rollupOptions: {
        output: {
          entryFileNames: `assets/js/[name]-[hash]-${timestamp}.js`,
          chunkFileNames: `assets/js/[name]-[hash]-${timestamp}.js`,
          assetFileNames: `assets/[name]-[hash]-${timestamp}.[ext]`,
          manualChunks(id) {
            //静态资源分拆打包
            if (id.includes('node_modules')) {
              return id.toString().split('node_modules/')[1].split('/')[0].toString();
            }
          }
        }
      }
    },
    server: {
      host: '0.0.0.0',
      port: Number(env.VITE_APP_PORT),
      open: true,
      proxy: {
        [env.VITE_APP_BASE_API]: {
          // target: 'http://192.168.29.206:8080',
          target: 'http://43.130.53.83:8080',
          // target: 'http://47.251.4.125:8080',
          changeOrigin: true,
          ws: true,
          rewrite: (path) => path.replace(new RegExp('^' + env.VITE_APP_BASE_API), '')
        }
      }
    },
    // shop\src\assets\styles
    css: {
      preprocessorOptions: {
        scss: {
          javascriptEnabled: true,
          additionalData: '@import "./src/assets/styles/variate.scss";'
        }
      },
      postcss: {
        plugins: [
          {
            postcssPlugin: 'internal:charset-removal',
            AtRule: {
              charset: (atRule) => {
                if (atRule.name === 'charset') {
                  atRule.remove();
                }
              }
            }
          }
        ]
      }
    },
    // 预编译
    optimizeDeps: {
      include: [
        'vue',
        'vue-router',
        'pinia',
        'axios',
        '@vueuse/core',
        'path-to-regexp',
        'echarts',
        '@wangeditor/editor',
        '@wangeditor/editor-for-vue',
        '@vueup/vue-quill',
        '@iconify/iconify',

        'element-plus/es/components/form/style/css',
        'element-plus/es/components/form-item/style/css',
        'element-plus/es/components/button/style/css',
        'element-plus/es/components/input/style/css',
        'element-plus/es/components/input-number/style/css',
        'element-plus/es/components/switch/style/css',
        'element-plus/es/components/upload/style/css',
        'element-plus/es/components/menu/style/css',
        'element-plus/es/components/col/style/css',
        'element-plus/es/components/icon/style/css',
        'element-plus/es/components/row/style/css',
        'element-plus/es/components/tag/style/css',
        'element-plus/es/components/dialog/style/css',
        'element-plus/es/components/loading/style/css',
        'element-plus/es/components/radio/style/css',
        'element-plus/es/components/radio-group/style/css',
        'element-plus/es/components/popover/style/css',
        'element-plus/es/components/scrollbar/style/css',
        'element-plus/es/components/tooltip/style/css',
        'element-plus/es/components/dropdown/style/css',
        'element-plus/es/components/dropdown-menu/style/css',
        'element-plus/es/components/dropdown-item/style/css',
        'element-plus/es/components/sub-menu/style/css',
        'element-plus/es/components/menu-item/style/css',
        'element-plus/es/components/divider/style/css',
        'element-plus/es/components/card/style/css',
        'element-plus/es/components/link/style/css',
        'element-plus/es/components/breadcrumb/style/css',
        'element-plus/es/components/breadcrumb-item/style/css',
        'element-plus/es/components/table/style/css',
        'element-plus/es/components/tree-select/style/css',
        'element-plus/es/components/table-column/style/css',
        'element-plus/es/components/select/style/css',
        'element-plus/es/components/option/style/css',
        'element-plus/es/components/pagination/style/css',
        'element-plus/es/components/tree/style/css',
        'element-plus/es/components/alert/style/css',
        'element-plus/es/components/checkbox/style/css',
        'element-plus/es/components/date-picker/style/css',
        'element-plus/es/components/transfer/style/css',
        'element-plus/es/components/tabs/style/css',
        'element-plus/es/components/image/style/css',
        'element-plus/es/components/tab-pane/style/css'
      ]
    }
  };
});
