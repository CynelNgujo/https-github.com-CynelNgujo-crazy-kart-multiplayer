(function () {
  "use strict";

  const controlState = {
    mode: "offline", // "offline" | "online"
    gas: false,
    brake: false,
    steerLeft: false,
    steerRight: false,
    drift: false,
    turbo: false,
    skill: false,
    revive: false,
    forceLandscape: false,
    dismissedRotate: false
  };

  window.mobileControls = controlState;
  window.touchInput = controlState;

  function detectDevice() {
    const isTouch =
      "ontouchstart" in window ||
      (navigator.maxTouchPoints && navigator.maxTouchPoints > 0) ||
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(any-pointer: coarse)").matches ||
      window.innerWidth <= 1280;

    document.body.classList.toggle("is-touch-device", Boolean(isTouch));
    document.documentElement.classList.toggle("is-touch-device", Boolean(isTouch));
  }

  function updateOrientationOverlay() {
    const overlay = document.getElementById("portrait-lock-overlay");
    if (!overlay) return;

    const isPortrait = window.innerHeight > window.innerWidth;
    const isPhoneOrTablet = Math.min(window.innerWidth, window.innerHeight) <= 820;
    const show =
      isPortrait &&
      isPhoneOrTablet &&
      !controlState.forceLandscape &&
      !controlState.dismissedRotate;

    overlay.classList.toggle("active", show);
  }

  function keyCodeFor(code) {
    const codes = {
      ArrowUp: 38,
      ArrowDown: 40,
      ArrowLeft: 37,
      ArrowRight: 39,
      KeyW: 87,
      KeyS: 83,
      KeyA: 65,
      KeyD: 68,
      ShiftLeft: 16,
      ShiftRight: 16,
      KeyE: 69,
      KeyF: 70,
      Space: 32,
      KeyR: 82
    };
    return codes[code] || 0;
  }

  function fireKey(code, key, down) {
    const eventInit = {
      code,
      key,
      keyCode: keyCodeFor(code),
      which: keyCodeFor(code),
      bubbles: true,
      cancelable: true
    };
    const type = down ? "keydown" : "keyup";
    window.dispatchEvent(new KeyboardEvent(type, eventInit));
    document.dispatchEvent(new KeyboardEvent(type, eventInit));
  }

  function updateJoystickKnob() {
    const knob = document.getElementById("touch-joystick-thumb");
    if (!knob) return;

    let x = 0;
    let y = 0;
    if (controlState.steerLeft) x -= 10;
    if (controlState.steerRight) x += 10;
    if (controlState.gas) y -= 10;
    if (controlState.brake) y += 10;

    knob.style.transform = `translate(${x}px, ${y}px)`;
  }

  function bindHoldControl(id, primaryCode, primaryKey, altCode, altKey, setter) {
    const el = document.getElementById(id);
    if (!el) return;

    let active = false;

    const onPress = (e) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      if (active) return;
      active = true;
      el.classList.add("pressed");
      if (setter) setter(true);
      updateJoystickKnob();
      fireKey(primaryCode, primaryKey, true);
      if (altCode) fireKey(altCode, altKey, true);
    };

    const onRelease = (e) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      if (!active) return;
      active = false;
      el.classList.remove("pressed");
      if (setter) setter(false);
      updateJoystickKnob();
      fireKey(primaryCode, primaryKey, false);
      if (altCode) fireKey(altCode, altKey, false);
    };

    el.addEventListener("pointerdown", onPress, { passive: false });
    el.addEventListener("pointerup", onRelease, { passive: false });
    el.addEventListener("pointercancel", onRelease, { passive: false });
    el.addEventListener("lostpointercapture", onRelease, { passive: false });

    el.addEventListener("touchstart", onPress, { passive: false });
    el.addEventListener("touchend", onRelease, { passive: false });
    el.addEventListener("touchcancel", onRelease, { passive: false });
  }

  function bindSkillReleaseControl(id, code, key, flagName) {
    const el = document.getElementById(id);
    if (!el) return;

    let pressed = false;
    let releaseTimer = null;

    const releaseNow = () => {
      if (releaseTimer) {
        clearTimeout(releaseTimer);
        releaseTimer = null;
      }
      if (!pressed) return;
      pressed = false;
      controlState[flagName] = false;
      el.classList.remove("pressed");
      fireKey(code, key, false);
    };

    const pressNow = (e) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      releaseNow();
      pressed = true;
      controlState[flagName] = true;
      el.classList.add("pressed");
      fireKey(code, key, true);

      // Auto-release after 140ms so skills/revives trigger & release cleanly even on quick taps
      releaseTimer = setTimeout(releaseNow, 140);
    };

    el.addEventListener("pointerdown", pressNow, { passive: false });
    el.addEventListener("pointerup", releaseNow, { passive: false });
    el.addEventListener("pointercancel", releaseNow, { passive: false });
    el.addEventListener("touchstart", pressNow, { passive: false });
    el.addEventListener("touchend", releaseNow, { passive: false });
    el.addEventListener("touchcancel", releaseNow, { passive: false });
  }

  function bindRotationModal() {
    const forceBtn = document.getElementById("btn-force-landscape");
    const dismissBtn = document.getElementById("btn-dismiss-rotate");

    if (forceBtn) {
      forceBtn.addEventListener("click", async () => {
        controlState.forceLandscape = true;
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
        controlState.dismissedRotate = true;
        updateOrientationOverlay();
      });
    }
  }

  function init() {
    detectDevice();
    updateOrientationOverlay();
    bindRotationModal();

    // Arrow Joystick (Up = Gas, Down = Brake, Left = Steer Left, Right = Steer Right)
    bindHoldControl("joy-btn-up", "ArrowUp", "ArrowUp", "KeyW", "w", (v) => {
      controlState.gas = v;
    });
    bindHoldControl("joy-btn-down", "ArrowDown", "ArrowDown", "KeyS", "s", (v) => {
      controlState.brake = v;
    });
    bindHoldControl("joy-btn-left", "ArrowLeft", "ArrowLeft", "KeyA", "a", (v) => {
      controlState.steerLeft = v;
    });
    bindHoldControl("joy-btn-right", "ArrowRight", "ArrowRight", "KeyD", "d", (v) => {
      controlState.steerRight = v;
    });

    // Right-side action buttons
    bindHoldControl("touch-gas", "ArrowUp", "ArrowUp", "KeyW", "w", (v) => {
      controlState.gas = v;
    });
    bindHoldControl("touch-brake", "ArrowDown", "ArrowDown", "KeyS", "s", (v) => {
      controlState.brake = v;
    });
    bindHoldControl("touch-drift", "ShiftLeft", "Shift", null, null, (v) => {
      controlState.drift = v;
    });
    bindHoldControl("touch-turbo", "KeyE", "e", "KeyF", "f", (v) => {
      controlState.turbo = v;
    });

    // Skill & Revive with clean release
    bindSkillReleaseControl("touch-skill", "Space", " ", "skill");
    bindSkillReleaseControl("touch-revive", "KeyR", "r", "revive");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.addEventListener("resize", () => {
    detectDevice();
    updateOrientationOverlay();
  });

  window.addEventListener("orientationchange", () => {
    setTimeout(() => {
      detectDevice();
      updateOrientationOverlay();
    }, 120);
  });
})();
