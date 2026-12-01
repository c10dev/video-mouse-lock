// chrome.storage.sync wrapper.
(function () {
  const VL = (globalThis.VideoLock = globalThis.VideoLock || {});
  const defaults = () => Object.assign({}, VL.DEFAULT_SETTINGS);

  VL.settings = {
    get() {
      return new Promise((resolve) => {
        try {
          chrome.storage.sync.get(defaults(), (items) => {
            resolve(Object.assign(defaults(), items || {}));
          });
        } catch (err) {
          resolve(defaults());
        }
      });
    },
    set(partial) {
      return new Promise((resolve) => {
        try {
          chrome.storage.sync.set(partial, () => resolve());
        } catch (err) {
          resolve();
        }
      });
    },
    onChange(cb) {
      try {
        chrome.storage.onChanged.addListener((changes, area) => {
          if (area !== 'sync') return;
          VL.settings.get().then(cb);
        });
      } catch (err) {
        // Storage is not available. Ignore.
      }
    },
  };
})();
