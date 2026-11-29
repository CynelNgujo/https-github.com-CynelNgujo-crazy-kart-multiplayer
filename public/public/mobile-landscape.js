(function () {
  "use strict";

  const state = {
    steer: 0,       // -1 (left) to +1 (right)
    throttle: 0,    // -1 (forward/gas) to +1 (back/brake)
    gas: false,
    brake: false,
    drift: false,
    turbo: false,
    skillTriggered: false,
    reviveTriggered: false,
    forceLandscape: false,
    dismissedRotate: false
  };

  window.mobileControls = state;

  function detectTouchOrTablet() {
    const hasTouch =
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia("(hover: none) and (pointer: coarse)").matches ||
      window.innerWidth <= 1024;

    document.body.classList.toggle("is-touch-device", Boolean(hasTouch));
  }

  function updateOrientationOverlay() {
    const overlay = document.getElementById("portrait-lock-overlay");
    if (!overlay) return;

    const isPortrait = window.innerHeight > window.innerWidth;
    const isSmallScreen = Math.min(window.innerWidth, window.innerHeight) <= 768;
    const shouldShow =
      isPortrait &&
      isSmallScreen &&
      !state.forceLandscape &&
      !state.dismissedRotate;

    overlay.classList.toggle("active", shouldShow);
  }

  function dispatchKey(code, key, down) {
    const eventType = down ? "keydown" : "keyup";
    const ev = new KeyboardEvent(eventType, {
      code,
      key,
      bubbles: true,
      cancelable: true
    });
    window.dispatchEvent(ev);
    document.dispatchEvent(ev);
  }

  function bindHoldButton(elementId, code, key, onChange) {
    const btn = document.getElementById(elementId);
    if (!btn) return;

    let active = false;

    const press = (e) => {
      if (e) e.preventDefault();
      if (active) return;
      active = true;
      btn.classList.add("pressed");
      if (onChange) onChange(true);
      dispatchKey(code, key, true);
    };

    const release = (e) => {
      if (e) e.preventDefault();
      if (!active) return;
      active = false;
      btn.classList.remove("pressed");
      if (onChange) onChange(false);
      dispatchKey(code, key, false);
    };

    btn.addEventListener("pointerdown", press);
    btn.addEventListener("pointerup", release);
    btn.addEventListener("pointercancel", release);
    btn.addEventListener("pointerleave", release);
    btn.addEventListener("touchstart", press, { passive: false });
    btn.addEventListener("touchend", release, { passive: false });
    btn.addEventListener("touchcancel", release, { passive: false });
  }

  function bindTapButton(elementId, code, key, onTap) {
    const btn = document.getElementById(elementId);
    if (!btn) return;

    const trigger = (e) => {
      if (e) e.preventDefault();
      btn.classList.add("pressed");
      if (onTap) onTap();
      dispatchKey(code, key, true);
      setTimeout(() => {
        btn.classList.remove("pressed");
        dispatchKey(code, key, false);
      }, 90);
    };

    btn.addEventListener("pointerdown", trigger);
    btn.addEventListener("touchstart", trigger, { passive: false });
  }

  function initJoystick() {
    const zone = document.getElementById("touch-joystick-zone");
    const base = document.getElementById("touch-joystick-base");
    const thumb = document.getElementById("touch-joystick-thumb");
    if (!zone || !base || !thumb) return;

    const maxRadius = 34;
    let pointerId = null;
    let centerX = 0;
    let centerY = 0;
    let leftHeld = false;
    let rightHeld = false;
    let upHeld = false;
    let downHeld = false;

    function syncJoystickKeys(nx, ny) {
      const deadzone = 0.25;
      const wantLeft = nx < -deadzone;
      const wantRight = nx > deadzone;
      const wantUp = ny < -deadzone;
      const wantDown = ny > deadzone;

      if (wantLeft !== leftHeld) {
        leftHeld = wantLeft;
        dispatchKey("ArrowLeft", "ArrowLeft", wantLeft);
      }
      if (wantRight !== rightHeld) {
        rightHeld = wantRight;
        dispatchKey("ArrowRight", "ArrowRight", wantRight);
      }
      if (wantUp !== upHeld) {
        upHeld = wantUp;
        dispatchKey("ArrowUp", "ArrowUp", wantUp);
      }
      if (wantDown !== downHeld) {
        downHeld = wantDown;
        dispatchKey("ArrowDown", "ArrowDown", wantDown);
      }
    }

    function resetJoystick() {
      pointerId = null;
      state.steer = 0;
      state.throttle = 0;
      thumb.style.transform = "translate(0px, 0px)";
      syncJoystickKeys(0, 0);
    }

    function moveThumb(clientX, clientY) {
      let dx = clientX - centerX;
      let dy = clientY - centerY;
      const dist = Math.hypot(dx, dy);

      if (dist > maxRadius) {
        dx = (dx / dist) * maxRadius;
        dy = (dy / dist) * maxRadius;
      }

      thumb.style.transform = `translate(${dx}px, ${dy}px)`;
      const nx = dx / maxRadius;
      const ny = dy / maxRadius;
      state.steer = nx;
      state.throttle = ny;
      syncJoystickKeys(nx, ny);
    }

    zone.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      if (pointerId !== null) return;
      pointerId = e.pointerId;
      zone.setPointerCapture(pointerId);

      const rect = base.getBoundingClientRect();
      centerX = rect.left + rect.width / 2;
      centerY = rect.top + rect.height / 2;
      moveThumb(e.clientX, e.clientY);
    });

    zone.addEventListener("pointermove", (e) => {
      if (e.pointerId !== pointerId) return;
      e.preventDefault();
      moveThumb(e.clientX, e.clientY);
    });

    const endPointer = (e) => {
      if (e.pointerId !== pointerId) return;
      e.preventDefault();
      resetJoystick();
    };

    zone.addEventListener("pointerup", endPointer);
    zone.addEventListener("pointercancel", endPointer);
    zone.addEventListener("lostpointercapture", resetJoystick);
  }

  function initRotationButtons() {
    const forceBtn = document.getElementById("btn-force-landscape");
    const dismissBtn = document.getElementById("btn-dismiss-rotate");

    if (forceBtn) {
      forceBtn.addEventListener("click", async () => {
        state.forceLandscape = true;
        try {
          if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
            await document.documentElement.requestFullscreen();
          }
          if (screen.orientation && screen.orientation.lock) {
            await screen.orientation.lock("landscape");
          }
        } catch (_) {
          // Browser may block orientation lock; overlay still hides for session
        }
        updateOrientationOverlay();
      });
    }

    if (dismissBtn) {
      dismissBtn.addEventListener("click", () => {
        state.dismissedRotate = true;
        updateOrientationOverlay();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    detectTouchOrTablet();
    updateOrientationOverlay();
    initJoystick();
    initRotationButtons();

    bindHoldButton("touch-steer-left", "ArrowLeft", "ArrowLeft", (v) => {
      state.steer = v ? -1 : 0;
    });
    bindHoldButton("touch-steer-right", "ArrowRight", "ArrowRight", (v) => {
      state.steer = v ? 1 : 0;
    });
    bindHoldButton("touch-gas", "ArrowUp", "ArrowUp", (v) => {
      state.gas = v;
    });
    bindHoldButton("touch-brake", "ArrowDown", "ArrowDown", (v) => {
      state.brake = v;
    });
    bindHoldButton("touch-drift", "ShiftLeft", "Shift", (v) => {
      state.drift = v;
    });
    bindHoldButton("touch-turbo", "KeyE", "e", (v) => {
      state.turbo = v;
    });

    bindTapButton("touch-skill", "Space", " ", () => {
      state.skillTriggered = true;
    });
    bindTapButton("touch-revive", "KeyR", "r", () => {
      state.reviveTriggered = true;
    });
  });

  window.addEventListener("resize", () => {
    detectTouchOrTablet();
    updateOrientationOverlay();
  });

  window.addEventListener("orientationchange", () => {
    setTimeout(() => {
      detectTouchOrTablet();
      updateOrientationOverlay();
    }, 120);
  });
})();
