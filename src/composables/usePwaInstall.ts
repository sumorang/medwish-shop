import { onBeforeUnmount, onMounted, ref } from 'vue';
import { bindDeferredPwaPrompt, canShowPwaInstall, getPwaInstallElement, isAndroidDevice, triggerPwaInstall } from '@/utils/pwaInstall';

const PWA_INSTALL_EVENTS = ['pwa-install-available-event', 'pwa-install-success-event', 'pwa-user-choice-result-event'] as const;

export function usePwaInstall() {
  const canInstall = ref(false);
  let retryTimer: number | undefined;
  let fallbackTimer: number | undefined;
  let boundElement: ReturnType<typeof getPwaInstallElement> | null = null;

  const refresh = () => {
    canInstall.value = canShowPwaInstall(getPwaInstallElement());
  };

  const install = () => {
    triggerPwaInstall();
  };

  const bindElementEvents = (el: NonNullable<ReturnType<typeof getPwaInstallElement>>) => {
    if (boundElement === el) return;
    boundElement?.removeEventListener('pwa-install-available-event', refresh);
    boundElement = el;
    PWA_INSTALL_EVENTS.forEach((eventName) => {
      el.addEventListener(eventName, refresh);
    });
  };

  onMounted(() => {
    const setup = () => {
      const el = getPwaInstallElement();
      if (el) {
        bindDeferredPwaPrompt();
        bindElementEvents(el);
      }
      refresh();
    };

    setup();
    [300, 1000].forEach((delay) => window.setTimeout(setup, delay));

    // Android 超时兜底：5 秒后仍未收到事件，显示按钮用于手动安装指引
    if (isAndroidDevice()) {
      fallbackTimer = window.setTimeout(() => {
        const el = getPwaInstallElement();
        if (el && !el.isInstallAvailable) {
          canInstall.value = true;
        }
      }, 5000);
    }
  });

  onBeforeUnmount(() => {
    if (retryTimer) window.clearTimeout(retryTimer);
    if (fallbackTimer) window.clearTimeout(fallbackTimer);
    if (boundElement) {
      PWA_INSTALL_EVENTS.forEach((eventName) => {
        boundElement?.removeEventListener(eventName, refresh);
      });
    }
  });

  return {
    canInstall,
    install,
    refresh
  };
}
