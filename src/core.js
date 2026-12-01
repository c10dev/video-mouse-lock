// Pure helpers. Loads in a content script and in Node.
const ADAPTERS = [
  {
    id: 'youtube',
    hosts: ['www.youtube.com'],
    rootSelector: '.html5-video-player',
    hideSelectors: ['.ytp-chrome-top', '.ytp-chrome-bottom', '.ytp-gradient-top', '.ytp-gradient-bottom', '.ytp-fullscreen-grid', '.ytp-overlays-container'],
    exemptSelectors: ['.video-ads', '.ytp-ad-module', '.ytp-ad-player-overlay', '.ytp-ad-player-overlay-layout', '[class*="ytp-ad-skip"]'],
  },
  {
    id: 'chzzk',
    hosts: ['chzzk.naver.com'],
    rootSelector: '.pzp.pzp-pc',
    hideSelectors: ['.player_header', '.pzp-pc__bottom', '.pzp-pc__bottom-shadow', '.pzp-pc__seeking-preview'],
    exemptSelectors: ['.pzp-ad-click-through-button', '.webplayer-internal-core-ad-ui', '.advertisement_guide'],
  },
];

const DEFAULT_SETTINGS = { autoUnlockOnExit: true, blockClicks: false };

// Exact host match against adapter.hosts.
function findAdapter(host) {
  return ADAPTERS.find((a) => a.hosts.includes(host)) || null;
}

// Hide with opacity and pointer-events only. Never display:none. Keep the cursor visible.
function buildHideCss(adapter) {
  const rules = adapter.hideSelectors.map(
    (s) => `[data-vlock="on"] ${s},[data-vlock="on"] ${s} *{opacity:0!important;pointer-events:none!important;transition:none!important}`
  );
  return rules.join('\n');
}

function isShortcut(e) {
  return e.code === 'KeyL' && !!e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey;
}

function inHotZone(x, y, width, zone = 80) {
  return x >= width - zone && y <= zone;
}

function isEditableTarget(t) {
  if (!t) return false;
  const tag = typeof t.tagName === 'string' ? t.tagName.toUpperCase() : '';
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || !!t.isContentEditable;
}

// True when target sits inside the adapter's ad UI.
function isExemptTarget(target, adapter) {
  const list = (adapter && adapter.exemptSelectors) || [];
  if (!list.length || !target || typeof target.closest !== 'function') return false;
  return target.closest(list.join(',')) !== null;
}

const api = { ADAPTERS, findAdapter, buildHideCss, isShortcut, inHotZone, isEditableTarget, isExemptTarget, DEFAULT_SETTINGS };
if (typeof module !== 'undefined' && module.exports) module.exports = api;
globalThis.VideoLock = Object.assign(globalThis.VideoLock || {}, api);
