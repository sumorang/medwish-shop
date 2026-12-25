import UnoCss from 'unocss/vite';
import { presetUno, presetAttributify, presetIcons } from 'unocss';

export default () => {
  return UnoCss({
    presets: [presetUno(), presetAttributify(), presetIcons()],
    theme: {
      colors: {
        primary: '#165DFF',
        secondary: '#36D399',
        accent: '#FF6B35',
        neutral: {
          100: '#F9FAFB',
          200: '#F3F4F6',
          300: '#E5E7EB',
          400: '#D1D5DB',
          500: '#9CA3AF',
          600: '#6B7280',
          700: '#4B5563',
          800: '#1F2937',
          900: '#111827'
        }
      },
      fontFamily: {
        inter: ['Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        card: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        hover: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
      }
    },
    shortcuts: {
      'panel-title':
        'pb-[5px] font-sans leading-[1.1] font-medium text-base text-[#6379bb] border-b border-b-solid border-[var(--el-border-color-light)] mb-5 mt-0',
      'section-spacing': 'mb-12',
      'sub-section-spacing': 'mb-8',
      'scale-hover': 'hover:scale-105 transition-all duration-300',
      'transition-custom': '[transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]',
      'text-shadow': '[text-shadow:0_2px_4px_rgba(0,0,0,0.1)]',
      'content-auto': '[content-visibility:auto]',
      'rounded-button': 'rounded-md'
    },
    hmrTopLevelAwait: false // unocss默认是true，低版本浏览器是不支持的，启动后会报错
  });
};
