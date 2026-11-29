(function () {
  const overlay = document.getElementById('portrait-lock-overlay');
  const forceBtn = document.getElementById('btn-force-landscape');
  const dismissBtn = document.getElementById('btn-dismiss-rotate');
  let userDismissed = false;

  const isMobileOrTablet = () => {
    const ua = navigator.userAgent || '';
    const uaDataMobile = navigator.userAgentData && navigator.userAgentData.mobile;
    const touchCapable = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Tablet/i.test(ua);
    const ipadDesktopMode = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
    return Boolean(uaDataMobile || mobileRegex || ipadDesktopMode || (touchCapable && Math.min(window.screen.width, window.screen.height) <= 1024));
  };

  const isPortraitNow = () => {
    if (window.screen && window.screen.orientation && typeof window.screen.orientation.type === 'string') {
      return window.screen.orientation.type.startsWith('portrait');
    }
    return window.innerHeight > window.innerWidth;
  };

  const requestLandscapeOrientation = async () => {
    try {
      const docEl = document.documentElement;
      if (docEl.requestFullscreen && !document.fullscreenElement) {
        await docEl.requestFullscreen().catch(() => {});
      }
      if (screen.orientation && typeof screen.orientation.lock === 'function') {
        await screen.orientation.lock('landscape').catch(() => {});
      }
    } catch (_) {}
  };

  const syncCanvases = () => {
    const isLandscape = window.innerWidth >= window.innerHeight;
    const isCompact = Math.min(window.innerWidth, window.innerHeight) <= 768;

    document.documentElement.dataset.orientation = isLandscape ? 'landscape' : 'portrait';
    document.documentElement.dataset.compactViewport = isCompact ? 'true' : 'false';

    ['kart-preview-canvas', 'game-canvas-container'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const canvas = el.querySelector('canvas');
      if (!canvas) return;
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        canvas.style.width = rect.width + 'px';
        canvas.style.height = rect.height + 'px';
      }
    });
  };

  const syncViewportAndOrientation = () => {
    const touch = isMobileOrTablet();
    document.body.classList.toggle('is-touch-device', touch);

    if (touch && isPortraitNow()) {
      requestLandscapeOrientation();
      if (!userDismissed && overlay) {
        overlay.classList.add('active');
      }
    } else {
      if (!isPortraitNow()) {
        userDismissed = false;
      }
      if (overlay) {
        overlay.classList.remove('active');
      }
    }

    syncCanvases();
    window.dispatchEvent(new Event('resize'));
  };

  if (forceBtn) {
    forceBtn.addEventListener('click', async () => {
      await requestLandscapeOrientation();
      syncCanvases();
      if (!isPortraitNow() && overlay) {
        overlay.classList.remove('active');
      }
    });
  }

  if (dismissBtn) {
    dismissBtn.addEventListener('click', () => {
      userDismissed = true;
      if (overlay) {
        overlay.classList.remove('active');
      }
      syncCanvases();
    });
  }

  const emitKey = (key, code, keyCode, type) => {
    const opts = { key, code, keyCode, which: keyCode, bubbles: true, cancelable: true };
    window.dispatchEvent(new KeyboardEvent(type, opts));
    document.dispatchEvent(new KeyboardEvent(type, opts));
  };

  const touchBindings = [
    { id: 'touch-steer-left', key: 'ArrowLeft', code: 'ArrowLeft', keyCode: 37 },
    { id: 'touch-steer-right', key: 'ArrowRight', code: 'ArrowRight', keyCode: 39 },
    { id: 'touch-gas', key: 'ArrowUp', code: 'ArrowUp', keyCode: 38 },
    { id: 'touch-brake', key: 'ArrowDown', code: 'ArrowDown', keyCode: 40 },
    { id: 'touch-drift', key: 'Shift', code: 'ShiftLeft', keyCode: 16 },
    { id: 'touch-turbo', key: 'e', code: 'KeyE', keyCode: 69 },
    { id: 'touch-skill', key: ' ', code: 'Space', keyCode: 32 },
    { id: 'touch-revive', key: 'r', code: 'KeyR', keyCode: 82 }
  ];

  touchBindings.forEach(({ id, key, code, keyCode }) => {
    const el = document.getElementById(id);
    if (!el) return;

    const pressStart = (e) => {
      e.preventDefault();
      el.classList.add('pressed');
      emitKey(key, code, keyCode, 'keydown');
    };

    const pressEnd = (e) => {
      e.preventDefault();
      el.classList.remove('pressed');
      emitKey(key, code, keyCode, 'keyup');
    };

    el.addEventListener('pointerdown', pressStart, { passive: false });
    el.addEventListener('pointerup', pressEnd, { passive: false });
    el.addEventListener('pointercancel', pressEnd, { passive: false });
    el.addEventListener('pointerleave', pressEnd, { passive: false });
    el.addEventListener('touchstart', pressStart, { passive: false });
    el.addEventListener('touchend', pressEnd, { passive: false });
    el.addEventListener('touchcancel', pressEnd, { passive: false });
  });

  window.addEventListener('resize', syncViewportAndOrientation, { passive: true });
  window.addEventListener('orientationchange', () => {
    setTimeout(syncViewportAndOrientation, 120);
  }, { passive: true });

  if (window.screen && window.screen.orientation && typeof window.screen.orientation.addEventListener === 'function') {
    window.screen.orientation.addEventListener('change', () => {
      setTimeout(syncViewportAndOrientation, 120);
    });
  }

  document.addEventListener('DOMContentLoaded', syncViewportAndOrientation);
  syncViewportAndOrientation();
})();
