// iOS PWA v5: multi-touch safe audio unlock + gesture guards
(() => {
  const unlock = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        const ctx = window.__aetherAudioCtx || new AudioCtx();
        window.__aetherAudioCtx = ctx;
        if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
          ctx.resume().catch(() => {});
        }
        const buf = ctx.createBuffer(1, 1, 22050);
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.connect(ctx.destination);
        src.start(0);
      }
    } catch (_) {}
  };
  window.__aetherUnlockAudio = unlock;
  ['touchstart', 'pointerdown', 'keydown'].forEach((ev) => {
    document.addEventListener(ev, unlock, { passive: true });
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') setTimeout(unlock, 120);
  });
  document.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });
  document.addEventListener('gesturechange', (e) => e.preventDefault(), { passive: false });
})();
