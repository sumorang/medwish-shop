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
  window.setTimeout(initPwaInstall, 500);
});
</script>
