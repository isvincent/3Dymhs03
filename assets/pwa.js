(() => {
  'use strict';

  const installButton = document.getElementById('installApp');
  const installHelp = document.getElementById('installHelp');
  const installStatus = document.getElementById('installStatus');
  const applyUpdate = document.getElementById('applyUpdate');
  let requestInstall = null;
  let waitingWorker = null;
  let reloading = false;
  let message = '離線內容準備中。';

  function status(text) {
    message = text;
    installStatus.textContent = text;
  }

  function installed() {
    return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  }

  function offerUpdate(worker) {
    if (!worker) return;
    waitingWorker = worker;
    applyUpdate.hidden = false;
    installButton.classList.add('update-ready');
    status('校園圖誌已有新版。');
  }

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    requestInstall = event;
  });

  window.addEventListener('appinstalled', () => {
    requestInstall = null;
    status('已安裝校園圖誌。');
  });

  installButton.addEventListener('click', async () => {
    if (requestInstall && !waitingWorker) {
      const prompt = requestInstall;
      requestInstall = null;
      try {
        await prompt.prompt();
        if ((await prompt.userChoice).outcome === 'accepted') return;
      } catch {
        // Fall back to the platform's browser instructions.
      }
    }
    status(waitingWorker ? '校園圖誌已有新版。' : installed() ? '已安裝校園圖誌。' : message);
    installHelp.showModal();
  });

  document.getElementById('installClose').addEventListener('click', () => installHelp.close());
  applyUpdate.addEventListener('click', () => {
    if (!waitingWorker) return;
    reloading = true;
    applyUpdate.disabled = true;
    status('新版載入中。');
    waitingWorker.postMessage({ type: 'ACTIVATE_CAMPUS_UPDATE' });
  });

  const eligible = 'serviceWorker' in navigator && window.isSecureContext && location.protocol !== 'file:';
  if (!eligible) {
    status('從本機檔案開啟時可直接瀏覽。透過 HTTPS 網站或 localhost 開啟，即可使用安裝與離線快取功能。');
    return;
  }

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloading) location.reload();
  });

  status(message);
  navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' }).then(registration => {
    if (navigator.serviceWorker.controller) offerUpdate(registration.waiting);
    registration.addEventListener('updatefound', () => {
      const worker = registration.installing;
      worker?.addEventListener('statechange', () => {
        if (worker.state === 'installed' && navigator.serviceWorker.controller) offerUpdate(worker);
        if (worker.state === 'redundant' && !navigator.serviceWorker.controller) {
          status('離線功能暫時無法啟用，可重新整理後再試。');
        }
      });
    });
    return navigator.serviceWorker.ready;
  }).then(() => {
    if (!waitingWorker) status(installed() ? '已安裝校園圖誌。' : '離線內容已就緒。');
  }).catch(() => status('離線功能暫時無法啟用，可重新整理後再試。'));
})();
