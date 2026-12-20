// iOS PWA scoped gesture guards for Aether Veil v46
(() => {
  document.addEventListener('touchmove', (e) => {
    if (!e.target.closest('.scroll-ok, select, input, textarea')) {
      e.preventDefault();
    }
  }, { passive: false });

  document.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });
  document.addEventListener('gesturechange', (e) => e.preventDefault(), { passive: false });
})();
