const test = require('node:test');
const assert = require('node:assert');
const core = require('../../src/core.js');

test('findAdapter matches exact hosts', () => {
  assert.strictEqual(core.findAdapter('www.youtube.com').id, 'youtube');
  assert.strictEqual(core.findAdapter('chzzk.naver.com').id, 'chzzk');
  assert.strictEqual(core.findAdapter('youtube.com'), null);
  assert.strictEqual(core.findAdapter('evil.www.youtube.com'), null);
  assert.strictEqual(core.findAdapter(''), null);
});

test('buildHideCss covers every selector without display:none', () => {
  for (const a of core.ADAPTERS) {
    const css = core.buildHideCss(a);
    for (const s of a.hideSelectors) {
      assert.ok(css.includes(`[data-vlock="on"] ${s},[data-vlock="on"] ${s} *{opacity:0!important;pointer-events:none!important;transition:none!important}`));
    }
    assert.ok(!css.includes('display:none'));
    assert.ok(!css.includes('cursor'));
  }
});

test('isExemptTarget matches through closest()', () => {
  const chzzk = core.findAdapter('chzzk.naver.com');
  let seen = null;
  const hit = { closest: (sel) => { seen = sel; return {}; } };
  const miss = { closest: () => null };
  assert.strictEqual(core.isExemptTarget(hit, chzzk), true);
  assert.strictEqual(seen, chzzk.exemptSelectors.join(','));
  assert.strictEqual(core.isExemptTarget(miss, chzzk), false);
  assert.strictEqual(core.isExemptTarget({}, chzzk), false);
  assert.strictEqual(core.isExemptTarget(null, chzzk), false);
  assert.strictEqual(core.isExemptTarget(hit, { exemptSelectors: [] }), false);
});

test('hide lists exclude ad UI', () => {
  const chzzk = core.findAdapter('chzzk.naver.com');
  assert.ok(!chzzk.hideSelectors.some((s) => s.includes('ad-click-through')));
});

test('isShortcut needs Alt+L only', () => {
  const base = { code: 'KeyL', altKey: true, ctrlKey: false, metaKey: false, shiftKey: false };
  assert.strictEqual(core.isShortcut(base), true);
  assert.strictEqual(core.isShortcut({ ...base, altKey: false }), false);
  assert.strictEqual(core.isShortcut({ ...base, ctrlKey: true }), false);
  assert.strictEqual(core.isShortcut({ ...base, metaKey: true }), false);
  assert.strictEqual(core.isShortcut({ ...base, shiftKey: true }), false);
  assert.strictEqual(core.isShortcut({ ...base, code: 'KeyK' }), false);
});

test('inHotZone checks the top-right corner', () => {
  assert.strictEqual(core.inHotZone(1900, 10, 1920), true);
  assert.strictEqual(core.inHotZone(1840, 80, 1920), true);
  assert.strictEqual(core.inHotZone(1839, 10, 1920), false);
  assert.strictEqual(core.inHotZone(1900, 81, 1920), false);
  assert.strictEqual(core.inHotZone(90, 10, 100, 20), true);
});

test('isEditableTarget detects editable elements', () => {
  assert.strictEqual(core.isEditableTarget(null), false);
  assert.strictEqual(core.isEditableTarget({ tagName: 'INPUT' }), true);
  assert.strictEqual(core.isEditableTarget({ tagName: 'TEXTAREA' }), true);
  assert.strictEqual(core.isEditableTarget({ tagName: 'SELECT' }), true);
  assert.strictEqual(core.isEditableTarget({ tagName: 'DIV', isContentEditable: true }), true);
  assert.strictEqual(core.isEditableTarget({ tagName: 'DIV' }), false);
  assert.strictEqual(core.isEditableTarget({}), false);
});

test('DEFAULT_SETTINGS values', () => {
  assert.deepStrictEqual(core.DEFAULT_SETTINGS, { autoUnlockOnExit: true, blockClicks: false });
});
