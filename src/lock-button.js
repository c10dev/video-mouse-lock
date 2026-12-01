// Shadow DOM lock button.
(function () {
  const VL = (globalThis.VideoLock = globalThis.VideoLock || {});

  const ICON_LOCK =
    '<svg viewBox="0 0 24 24" width="22" height="22" fill="#fff" aria-hidden="true"><path d="M18 8h-1V6a5 5 0 0 0-10 0v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zM9 6a3 3 0 0 1 6 0v2H9V6z"/></svg>';
  const ICON_UNLOCK =
    '<svg viewBox="0 0 24 24" width="22" height="22" fill="#fff" aria-hidden="true"><path d="M18 8h-1V6a5 5 0 0 0-9.9-1l1.96.4A3 3 0 0 1 15 6v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2z"/></svg>';

  VL.createLockButton = function createLockButton({ onToggle }) {
    const host = document.createElement('div');
    host.id = 'video-lock-host';
    host.style.cssText =
      'position:fixed;top:16px;right:16px;z-index:2147483647;cursor:auto!important;transition:opacity .2s';
    host.style.opacity = '0';
    host.style.pointerEvents = 'none';

    const root = host.attachShadow({ mode: 'open' });
    const style = document.createElement('style');
    style.textContent =
      'button{width:40px;height:40px;border:0;padding:0;border-radius:50%;background:rgba(0,0,0,.55);' +
      'cursor:pointer;display:flex;align-items:center;justify-content:center}';
    const btn = document.createElement('button');
    btn.type = 'button';
    root.append(style, btn);

    for (const type of ['pointerdown', 'mousedown', 'click', 'dblclick']) {
      btn.addEventListener(type, (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (type === 'click') onToggle();
      });
    }

    function setLocked(locked) {
      btn.innerHTML = locked ? ICON_LOCK : ICON_UNLOCK;
      btn.setAttribute('aria-pressed', String(!!locked));
      btn.setAttribute('aria-label', locked ? '잠금 해제' : '잠금');
    }
    setLocked(false);

    // Track pointer hover so the caller can keep the button visible.
    let hovered = false;
    host.addEventListener('pointerenter', () => {
      hovered = true;
    });
    host.addEventListener('pointerleave', () => {
      hovered = false;
    });

    return {
      host,
      setLocked,
      isHovered() {
        return hovered;
      },
      show(opacity) {
        host.style.opacity = String(opacity);
        host.style.pointerEvents = 'auto';
      },
      hide() {
        host.style.opacity = '0';
        host.style.pointerEvents = 'none';
      },
      destroy() {
        host.remove();
      },
    };
  };
})();
