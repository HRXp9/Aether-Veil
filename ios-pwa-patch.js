// iOS PWA v3: stronger audio unlock + gesture guards
(() => {
  let unlocked = false;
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
        if (ctx.state === 'running') unlocked = true;
      }
    } catch (_) {}
  };
  window.__aetherUnlockAudio = unlock;
  ['pointerdown', 'touchstart', 'touchend', 'click', 'keydown'].forEach((ev) => {
    document.addEventListener(ev, unlock, { passive: true });
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') setTimeout(unlock, 120);
  });
  document.addEventListener('touchmove', (e) => {
    if (!e.target.closest('.scroll-ok, select, input, textarea, #joystick-zone, .joystick-zone')) {
      e.preventDefault();
    }
  }, { passive: false });
  document.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });
  document.addEventListener('gesturechange', (e) => e.preventDefault(), { passive: false });
})();
