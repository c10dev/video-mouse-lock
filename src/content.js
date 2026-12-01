// Entry point: fullscreen detection, lock state, shortcut, click blocking.
(function () {
  const VL = globalThis.VideoLock;
  const adapter = VL.findAdapter(location.host);
  if (!adapter) return;

  const style = document.createElement('style');
  style.id = 'video-lock-style';
  style.textContent = VL.buildHideCss(adapter);
  document.head.appendChild(style);

  let locked = false;
  let settings = Object.assign({}, VL.DEFAULT_SETTINGS);
  let button = null;
  let root = null;
  // One timer per purpose.
  let hideTimer = null;
  // Watches for the site rebuilding the player while fullscreen.
  let observer = null;

  VL.settings.get().then((s) => {
    settings = s;
  });
  VL.settings.onChange((s) => {
    settings = s;
  });

  function scheduleHide(ms) {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      hideTimer = null;
      if (!button) return;
      // Keep the button while the pointer rests on it.
      if (button.isHovered()) scheduleHide(ms);
      else button.hide();
    }, ms);
  }

  // Set the hide timer only when none is pending.
  function scheduleHideOnce(ms) {
    if (hideTimer === null) scheduleHide(ms);
  }

  function flash(opacity, ms) {
    if (!button) return;
    button.show(opacity);
    scheduleHide(ms);
  }

  function applyLock() {
    if (!root) return;
    if (locked) root.dataset.vlock = 'on';
    else delete root.dataset.vlock;
  }

  // Re-find the player root after the site rebuilds it, then reapply the lock.
  function ensureRoot() {
    if (!root || !root.isConnected) {
      root = document.querySelector(adapter.rootSelector);
      if (button) applyLock();
    }
  }

  function toggle() {
    if (!button) return;
    locked = !locked;
    ensureRoot();
    applyLock();
    button.setLocked(locked);
    if (locked) {
      scheduleHide(1500);
    } else {
      flash(0.9, 2500);
    }
  }

  function teardown() {
    clearTimeout(hideTimer);
    hideTimer = null;
    if (root) delete root.dataset.vlock;
    if (button) button.destroy();
    button = null;
    if (observer) observer.disconnect();
    observer = null;
  }

  document.addEventListener('fullscreenchange', () => {
    const fsEl = document.fullscreenElement;
    if (!fsEl) {
      teardown();
      if (settings.autoUnlockOnExit) locked = false;
      return;
    }
    root = document.querySelector(adapter.rootSelector);
    if (!root || !fsEl.contains(root)) return;
    if (button) button.destroy();
    button = VL.createLockButton({ onToggle: toggle });
    fsEl.appendChild(button.host);
    if (observer) observer.disconnect();
    observer = new MutationObserver(() => {
      if (button && root && !root.isConnected) ensureRoot();
    });
    observer.observe(fsEl, { childList: true, subtree: true });
    button.setLocked(locked);
    applyLock();
    flash(0.9, 2500);
  });

  document.addEventListener(
    'mousemove',
    (e) => {
      if (!button) return;
      ensureRoot();
      if (!locked) {
        flash(0.9, 2500);
      } else if (VL.inHotZone(e.clientX, e.clientY, window.innerWidth)) {
        button.show(0.6);
        scheduleHide(1500);
      } else {
        scheduleHideOnce(1500);
      }
    },
    { capture: true, passive: true }
  );

  window.addEventListener(
    'keydown',
    (e) => {
      if (!button || !VL.isShortcut(e) || VL.isEditableTarget(e.target)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (e.repeat) return;
      toggle();
    },
    true
  );

  function blockClick(e) {
    ensureRoot();
    if (!(locked && settings.blockClicks && root && root.dataset.vlock === 'on')) return;
    if (!root.contains(e.target)) return;
    if (VL.isExemptTarget(e.target, adapter)) return;
    if (button && e.composedPath().includes(button.host)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
  }
  for (const type of ['click', 'dblclick', 'mousedown', 'pointerdown']) {
    window.addEventListener(type, blockClick, true);
  }
})();
