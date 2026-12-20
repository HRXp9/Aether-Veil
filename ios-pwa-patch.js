// iOS PWA scoped gesture guards & Web Audio unlock for Aether Veil v46
(() => {
  const unlockAudio = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      window.__aetherAudioCtx = window.__aetherAudioCtx || new AudioCtx();
      const ctx = window.__aetherAudioCtx;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      // Play a 1-frame silent buffer to unlock iOS Safari / PWA media audio output
      const buf = ctx.createBuffer(1, 1, 22050);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.connect(ctx.destination);
      src.start(0);
    } catch (_) {}
  };

  ['pointerdown', 'touchstart', 'touchend', 'keydown'].forEach((ev) => {
    document.addEventListener(ev, unlockAudio, { passive: true });
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      unlockAudio();
    }
  });

  document.addEventListener('touchmove', (e) => {
    if (!e.target.closest('.scroll-ok, select, input, textarea')) {
      e.preventDefault();
    }
  }, { passive: false });

  document.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });
  document.addEventListener('gesturechange', (e) => e.preventDefault(), { passive: false });
})();
