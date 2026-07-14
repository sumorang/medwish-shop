import { onBeforeUnmount, onMounted, ref } from 'vue';
import {
  bindDeferredPwaPrompt,
  canShowPwaInstall,
  getPwaInstallElement,
  triggerPwaInstall
} from '@/utils/pwaInstall';

const PWA_INSTALL_EVENTS = [
  'pwa-install-available-event',
  'pwa-install-success-event',
  'pwa-user-choice-result-event'
] as const;

export function usePwaInstall() {
  const canInstall = ref(false);
  let retryTimer: number | undefined;
  let pollTimer: number | undefined;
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
    refresh();

    const setup = () => {
      const el = getPwaInstallElement();
      if (el) {
        bindDeferredPwaPrompt();
        bindElementEvents(el);
      }
      refresh();
    };

    setup();
    [300, 800, 1500, 3000].forEach((delay) => window.setTimeout(setup, delay));
    pollTimer = window.setInterval(refresh, 2000);
  });

  onBeforeUnmount(() => {
    if (retryTimer) window.clearTimeout(retryTimer);
    if (pollTimer) window.clearInterval(pollTimer);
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
