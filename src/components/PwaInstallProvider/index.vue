<template>
  <pwa-install id="app-pwa-install" manifest-url="/manifest.json" manual-apple manual-chrome />
</template>

<script setup lang="ts">
import { nextTick, onMounted } from 'vue';
import { bindDeferredPwaPrompt, getPwaInstallElement } from '@/utils/pwaInstall';

onMounted(async () => {
  await nextTick();

  const initPwaInstall = () => {
    const el = getPwaInstallElement() as any;
    if (el) {
      el.styles = { '--tint-color': '#008016' };
    }
    bindDeferredPwaPrompt();
  };

  initPwaInstall();
  [300, 1000].forEach((delay) => window.setTimeout(initPwaInstall, delay));
});
</script>
