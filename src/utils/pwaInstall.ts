import type { BeforeInstallPromptEvent, PwaInstallElement } from '@/types/pwa-install';

export const PWA_INSTALL_ELEMENT_ID = 'app-pwa-install';

export function isIosDevice(): boolean {
  const ua = navigator.userAgent;
  return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

export function isAndroidDevice(): boolean {
  return /android/i.test(navigator.userAgent);
}

export function isPwaStandalone(): boolean {
  return window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
}

export function getPwaInstallElement(): PwaInstallElement | null {
  return (
    (document.getElementById(PWA_INSTALL_ELEMENT_ID) as PwaInstallElement | null) ||
    (document.querySelector('pwa-install') as PwaInstallElement | null)
  );
}

export function getSavedPwaPrompt(): BeforeInstallPromptEvent | undefined {
  return window.deferredPromptEvent ?? window.__savedPwaPrompt;
}

export function bindDeferredPwaPrompt(): void {
  const el = getPwaInstallElement();
  const prompt = getSavedPwaPrompt();
  if (el && prompt) {
    el.externalPromptEvent = prompt;
  }
}

/** 同步库内平台标记，避免 iOS 因 serviceWorker 检测失败导致无响应 */
export function syncPwaInstallPlatform(el: PwaInstallElement): void {
  if (isIosDevice()) {
    el.isAppleMobilePlatform = true;
  }
  if (isAndroidDevice()) {
    el.isAndroid = true;
  }
}

export function canShowPwaInstall(el: PwaInstallElement | null): boolean {
  if (isPwaStandalone()) return false;

  // 不依赖组件初始化完成，移动端先展示按钮
  if (!el) {
    return isIosDevice() || isAndroidDevice();
  }

  if (el.isUnderStandaloneMode) return false;

  return el.isInstallAvailable || el.isAppleMobilePlatform || el.isAppleDesktopPlatform || el.isAndroid || isIosDevice() || isAndroidDevice();
}

export function hasNativePwaPrompt(): boolean {
  return !!getSavedPwaPrompt();
}

export function triggerPwaInstall(): void {
  const el = getPwaInstallElement();
  if (!el) return;

  syncPwaInstallPlatform(el);
  bindDeferredPwaPrompt();

  // iOS：弹出自定义对话框，展示「添加到主屏幕」指引
  if (isIosDevice()) {
    el.showDialog(true);
    el.install();
    return;
  }

  // Android + 已捕获 beforeinstallprompt：直接调起系统安装弹窗
  if (isAndroidDevice() && hasNativePwaPrompt()) {
    getSavedPwaPrompt()!.prompt();
    el.install();
    return;
  }

  // 无原生安装事件（HTTP、非 Chrome 等）：显示组件内安装说明
  el.showDialog(true);
  el.install();
}
