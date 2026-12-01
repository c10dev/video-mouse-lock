// Bind the two checkboxes to stored settings.
(function () {
  const VL = globalThis.VideoLock;
  const keys = ['autoUnlockOnExit', 'blockClicks'];
  VL.settings.get().then((s) => {
    for (const k of keys) {
      const el = document.getElementById(k);
      el.checked = !!s[k];
      el.addEventListener('change', () => VL.settings.set({ [k]: el.checked }));
    }
  });
})();
