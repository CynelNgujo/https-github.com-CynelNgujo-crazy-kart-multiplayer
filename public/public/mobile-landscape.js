(function () {
  "use strict";

  const state = {
    steerX: 0,       // -1 (left) to +1 (right)
    throttleY: 0,    // -1 (up/forward) to +1 (down/back)
    steerLeft: false,
    steerRight: false,
    gas: false,
    brake: false,
    drift: false,
    turbo: false,
    skill: false,
    revive: false,
    forceLandscape: false,
    dismissedRotate: false
  };

  window.mobileControls = state;
  window.touchInput = state;

  function isTabletOrPhone() {
    const touchCapable =
      "ontouchstart" in window ||
      (navigator.maxTouchPoints && navigator.maxTouchPoints > 0) ||
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(any-pointer: coarse)").matches;

    const smallOrTabletViewport =
      Math.min(window.innerWidth, window.innerHeight) <= 950 ||
      window.innerWidth <= 1366;

    return Boolean(touchCapable && smallOrTabletViewport) || window.innerWidth <= 1024;
  }

  function applyDeviceClass() {
    const active = isTabletOrPhone();
    document.body.classList.toggle("is-touch-device", active);
    document.documentElement.classList.toggle("is-touch-device", active);
  }

  function updateOrientationOverlay() {
    const overlay = document.getElementById("portrait-lock-overlay");
    if (!overlay) return;

    const isPortrait = window.innerHeight > window.innerWidth;
    const isPhoneOrSmallTablet = Math.min(window.innerWidth, window.innerHeight) <= 768;
    const shouldShow =
      isPortrait &&
      isPhoneOrSmallTablet &&
      !state.forceLandscape &&
      !state.dismissedRotate;

    overlay.classList.toggle("active", shouldShow);
  }

  function emitKey(code, key, isDown) {
    const type = isDown ? "keydown" : "keyup";
    const opts = {
      code,
      key,
      keyCode: getKeyCode(code),
      which: getKeyCode(code),
      bubbles: true,
      cancelable: true
    };
    window.dispatchEvent(new KeyboardEvent(type, opts));
    document.dispatchEvent(new KeyboardEvent(type, opts));
  }

  function getKeyCode(code) {
    const map = {
      ArrowUp: 38,
      ArrowDown: 40,
      ArrowLeft: 37,
      ArrowRight: 39,
      KeyW: 87,
      KeyS: 83,
      KeyA: 65,
      KeyD: 68,
      ShiftLeft: 16,
      KeyE: 69,
      KeyF: 70,
      Space: 32,
      KeyR: 82
    };
    return map[code] || 0;
  }

  function bindHoldButton(id, primaryCode, primaryKey, secondaryCode, secondaryKey, onState) {
    const btn = document.getElementById(id);
    if (!btn) return;

    let isHeld = false;

    const start = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (isHeld) return;
      isHeld = true;
      btn.classList.add("pressed");
      if (onState) onState(true);
      emitKey(primaryCode, primaryKey, true);
      if (secondaryCode) emitKey(secondaryCode, secondaryKey, true);
    };

    const end = (e) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      if (!isHeld) return;
      isHeld = false;
      btn.classList.remove("pressed");
      if (onState) onState(false);
      emitKey(primaryCode, primaryKey, false);
      if (secondaryCode) emitKey(secondaryCode, secondaryKey, false);
    };

    btn.addEventListener("pointerdown", start, { passive: false });
    btn.addEventListener("pointerup", end, { passive: false });
    btn.addEventListener("pointercancel", end, { passive: false });
    btn.addEventListener("lostpointercapture", end, { passive: false });

    btn.addEventListener("touchstart", start, { passive: false });
    btn.addEventListener("touchend", end, { passive: false });
    btn.addEventListener("touchcancel", end, { passive: false });
  }

  function bindSkillOrReviveButton(id, code, key, propName) {
    const btn = document.getElementById(id);
    if (!btn) return;

    let triggeredThisPress = false;

    const press = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (triggeredThisPress) return;
      triggeredThisPress = true;
      state[propName] = true;
      btn.classList.add("pressed");
      emitKey(code, key, true);
    };

    const release = (e) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      if (!triggeredThisPress) return;
      triggeredThisPress = false;
      state[propName] = false;
      btn.classList.remove("pressed");
      emitKey(code, key, false);
    };

    btn.addEventListener("pointerdown", press, { passive: false });
    btn.addEventListener("pointerup", release, { passive: false });
    btn.addEventListener("pointercancel", release, { passive: false });
    btn.addEventListener("lostpointercapture", release, { passive: false });

    btn.addEventListener("touchstart", press, { passive: false });
    btn.addEventListener("touchend", release, { passive: false });
    btn.addEventListener("touchcancel", release, { passive: false });
  }

  function initJoystick() {
    const zone = document.getElementById("touch-joystick-zone");
    const base = document.getElementById("touch-joystick-base");
    const thumb = document.getElementById("touch-joystick-thumb");
    if (!zone || !base || !thumb) return;

    const maxRadius = 34;
    let activePointerId = null;
    let centerX = 0;
    let centerY = 0;

    let leftOn = false;
    let rightOn = false;
    let gasOn = false;
    let brakeOn = false;

    function syncAxes(nx, ny) {
      const deadzone = 0.22;
      const wantLeft = nx < -deadzone;
      const wantRight = nx > deadzone;
      const wantGas = ny < -deadzone;
      const wantBrake = ny > deadzone;

      state.steerLeft = wantLeft;
      state.steerRight = wantRight;
      state.gas = wantGas;
      state.brake = wantBrake;

      if (wantLeft !== leftOn) {
        leftOn = wantLeft;
        emitKey("ArrowLeft", "ArrowLeft", wantLeft);
        emitKey("KeyA", "a", wantLeft);
      }
      if (wantRight !== rightOn) {
        rightOn = wantRight;
        emitKey("ArrowRight", "ArrowRight", wantRight);
        emitKey("KeyD", "d", wantRight);
      }
      if (wantGas !== gasOn) {
        gasOn = wantGas;
        emitKey("ArrowUp", "ArrowUp", wantGas);
        emitKey("KeyW", "w", wantGas);
      }
      if (wantBrake !== brakeOn) {
        brakeOn = wantBrake;
        emitKey("ArrowDown", "ArrowDown", wantBrake);
        emitKey("KeyS", "s", wantBrake);
      }
    }

    function resetThumb() {
      activePointerId = null;
      state.steerX = 0;
      state.throttleY = 0;
      thumb.style.transform = "translate(0px, 0px)";
      syncAxes(0, 0);
    }

    function updatePosition(clientX, clientY) {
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
      state.steerX = nx;
      state.throttleY = ny;
      syncAxes(nx, ny);
    }

    zone.addEventListener(
      "pointerdown",
      (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (activePointerId !== null) return;
        activePointerId = e.pointerId;
        try {
          zone.setPointerCapture(activePointerId);
        } catch (_) {}

        const rect = base.getBoundingClientRect();
        centerX = rect.left + rect.width / 2;
        centerY = rect.top + rect.height / 2;
        updatePosition(e.clientX, e.clientY);
      },
      { passive: false }
    );

    zone.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerId !== activePointerId) return;
        e.preventDefault();
        e.stopPropagation();
        updatePosition(e.clientX, e.clientY);
      },
      { passive: false }
    );

    const finishDrag = (e) => {
      if (e && e.pointerId !== undefined && e.pointerId !== activePointerId) return;
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      resetThumb();
    };

    zone.addEventListener("pointerup", finishDrag, { passive: false });
    zone.addEventListener("pointercancel", finishDrag, { passive: false });
    zone.addEventListener("lostpointercapture", resetThumb);
  }

  function initRotationControls() {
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
        } catch (_) {}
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

  function initAll() {
    applyDeviceClass();
    updateOrientationOverlay();
    initJoystick();
    initRotationControls();

    bindHoldButton("touch-steer-left", "ArrowLeft", "ArrowLeft", "KeyA", "a", (v) => {
      state.steerLeft = v;
      state.steerX = v ? -1 : 0;
    });

    bindHoldButton("touch-steer-right", "ArrowRight", "ArrowRight", "KeyD", "d", (v) => {
      state.steerRight = v;
      state.steerX = v ? 1 : 0;
    });

    bindHoldButton("touch-gas", "ArrowUp", "ArrowUp", "KeyW", "w", (v) => {
      state.gas = v;
      state.throttleY = v ? -1 : 0;
    });

    bindHoldButton("touch-brake", "ArrowDown", "ArrowDown", "KeyS", "s", (v) => {
      state.brake = v;
      state.throttleY = v ? 1 : 0;
    });

    bindHoldButton("touch-drift", "ShiftLeft", "Shift", null, null, (v) => {
      state.drift = v;
    });

    bindHoldButton("touch-turbo", "KeyE", "e", "KeyF", "f", (v) => {
      state.turbo = v;
    });

    bindSkillOrReviveButton("touch-skill", "Space", " ", "skill");
    bindSkillOrReviveButton("touch-revive", "KeyR", "r", "revive");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }

  window.addEventListener("resize", () => {
    applyDeviceClass();
    updateOrientationOverlay();
  });

  window.addEventListener("orientationchange", () => {
    setTimeout(() => {
      applyDeviceClass();
      updateOrientationOverlay();
    }, 120);
  });
})();
