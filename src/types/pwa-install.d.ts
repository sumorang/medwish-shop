export interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  prompt(): Promise<void>;
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export interface PwaInstallElement extends HTMLElement {
  install: () => void;
  hideDialog: () => void;
  showDialog: (forced?: boolean) => void;
  getInstalledRelatedApps: () => Promise<Array<{ id: string; platform: string; url: string }>>;
  isInstallAvailable: boolean;
  isUnderStandaloneMode: boolean;
  isAppleMobilePlatform: boolean;
  isAppleDesktopPlatform: boolean;
  isAndroid: boolean;
  externalPromptEvent: BeforeInstallPromptEvent | null;
}

declare global {
  interface Window {
    deferredPromptEvent?: BeforeInstallPromptEvent;
    __savedPwaPrompt?: BeforeInstallPromptEvent;
  }
}

export {};
