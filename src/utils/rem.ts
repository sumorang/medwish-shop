export const comWinW = 750;

const initFontSizePc = () => {
  const docEl = document.documentElement;
  const resizeEvt = 'orientationchange' in window ? 'orientationchange' : 'resize';
  const recalc = () => {
    const clientWidth = docEl.clientWidth;
    if (!clientWidth) return;
    if (clientWidth > comWinW) {
      docEl.style.fontSize = clientWidth / 19.2 + 'px';
    } else {
      docEl.style.fontSize = clientWidth / 7.5 + 'px';
    }
  };
  recalc();
  if (!document.addEventListener) return;
  window.addEventListener(resizeEvt, recalc, false);
  document.addEventListener('DOMContentLoaded', recalc, false);
};

export default initFontSizePc;
