import vue from '@vitejs/plugin-vue';
import createUnoCss from './unocss';
import createAutoImport from './auto-import';
import createComponents from './components';
import createIcons from './icons';
import createSvgIconsPlugin from './svg-icon';
import createCompression from './compression';
import createSetupExtend from './setup-extend';
import path from 'path';

// import viteImagemin from 'vite-plugin-imagemin';

export default (viteEnv: any, isBuild = false): [] => {
  const vitePlusgins: any = [];
  vitePlusgins.push(
    vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) => tag === 'pwa-install'
        }
      }
    })
  );
  // vitePlusgins.push(
  //   viteImagemin({
  //     gifsicle: {
  //       optimizationLevel: 7,
  //       interlaced: false
  //     },
  //     optipng: {
  //       optimizationLevel: 7
  //     },
  //     mozjpeg: {
  //       quality: 20
  //     },
  //     pngquant: {
  //       quality: [0.8, 0.9],
  //       speed: 4
  //     },
  //     svgo: {
  //       plugins: [
  //         {
  //           name: 'removeViewBox'
  //         },
  //         {
  //           name: 'removeEmptyAttrs',
  //           active: false
  //         }
  //       ]
  //     }
  //   })
  // );
  vitePlusgins.push(createUnoCss());
  vitePlusgins.push(createAutoImport(path));
  vitePlusgins.push(createComponents(path));
  vitePlusgins.push(createCompression(viteEnv));
  vitePlusgins.push(createIcons());
  vitePlusgins.push(createSvgIconsPlugin(path, isBuild));
  vitePlusgins.push(createSetupExtend());
  return vitePlusgins;
};
