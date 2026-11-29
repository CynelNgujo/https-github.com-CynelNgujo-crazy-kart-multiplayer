(function () {
  "use strict";

  const gameModeConfig = {
    mode: "offline",        // "offline" | "online"
    allowBots: true,        // true on offline, false on online
    invitedOnly: false,     // true on online
    roomCode: ""
  };

  window.gameModeConfig = gameModeConfig;

  function applyModeUI(mode) {
    gameModeConfig.mode = mode;
    if (window.mobileControls) {
      window.mobileControls.mode = mode;
    }

    const btnOffline = document.getElementById("btn-play-offline");
    const btnOnline = document.getElementById("btn-play-online");
    const tag = document.getElementById("mode-status-tag");
    const joinControls = document.getElementById("lobby-join-controls");
    const roomView = document.getElementById("lobby-room-view");
    const inviteBox = document.getElementById("invite-link-box");
    const errorEl = document.getElementById("lobby-error");

    if (btnOffline) btnOffline.classList.toggle("active-mode", mode === "offline");
    if (btnOnline) btnOnline.classList.toggle("active-mode", mode === "online");

    if (mode === "offline") {
      gameModeConfig.allowBots = true;
      gameModeConfig.invitedOnly = false;
      if (tag) tag.textContent = "OFFLINE • BOTS ENABLED";
      if (inviteBox) inviteBox.classList.add("hidden");
      if (errorEl) errorEl.textContent = "";
    } else {
      gameModeConfig.allowBots = false;
      gameModeConfig.invitedOnly = true;
      if (tag) tag.textContent = "ONLINE • INVITED ONLY (NO BOTS)";
      if (inviteBox && roomView && !roomView.classList.contains("hidden")) {
        inviteBox.classList.remove("hidden");
      }
      if (joinControls && roomView && roomView.classList.contains("hidden")) {
        joinControls.classList.remove("hidden");
      }
      if (errorEl) {
        errorEl.textContent = "Online mode: No bots. Create or enter an invite room code to play.";
      }
    }
  }

  function showRaceScreen() {
    const home = document.getElementById("homepage-screen");
    const race = document.getElementById("race-screen");
    if (home) home.classList.add("hidden");
    if (race) race.classList.remove("hidden");
  }

  function setupInviteCodeFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const code = (params.get("room") || params.get("invite") || "").trim().toUpperCase();
    const input = document.getElementById("room-code-input");
    const displayCode = document.getElementById("display-room-code");

    if (code) {
      applyModeUI("online");
      gameModeConfig.roomCode = code;
      if (input) input.value = code;
      if (displayCode) displayCode.textContent = code;
    }
  }

  function bindModeButtons() {
    const btnOffline = document.getElementById("btn-play-offline");
    const btnOnline = document.getElementById("btn-play-online");
    const btnCreateRoom = document.getElementById("btn-create-room");
    const btnJoinRoom = document.getElementById("btn-join-room");
    const btnCopyInvite = document.getElementById("btn-copy-invite");
    const roomCodeInput = document.getElementById("room-code-input");
    const errorEl = document.getElementById("lobby-error");

    if (btnOffline) {
      btnOffline.addEventListener("click", () => {
        applyModeUI("offline");
        showRaceScreen();
      });
    }

    if (btnOnline) {
      btnOnline.addEventListener("click", () => {
        applyModeUI("online");
        if (roomCodeInput) roomCodeInput.focus();
      });
    }

    if (btnCreateRoom) {
      btnCreateRoom.addEventListener("click", () => {
        if (gameModeConfig.mode === "online") {
          const generated = Math.random().toString(36).substring(2, 6).toUpperCase();
          gameModeConfig.roomCode = generated;
          const displayCode = document.getElementById("display-room-code");
          const roomView = document.getElementById("lobby-room-view");
          const inviteBox = document.getElementById("invite-link-box");
          if (displayCode) displayCode.textContent = generated;
          if (roomView) roomView.classList.remove("hidden");
          if (inviteBox) inviteBox.classList.remove("hidden");
          if (errorEl) errorEl.textContent = "";
        } else {
          gameModeConfig.allowBots = true;
          showRaceScreen();
        }
      });
    }

    if (btnJoinRoom) {
      btnJoinRoom.addEventListener("click", () => {
        const entered = (roomCodeInput ? roomCodeInput.value : "").trim().toUpperCase();
        if (gameModeConfig.mode === "online") {
          if (!entered) {
            if (errorEl) {
              errorEl.textContent = "Please enter an invite room code first (online is invited only).";
            }
            return;
          }
          gameModeConfig.roomCode = entered;
          gameModeConfig.allowBots = false;
          if (errorEl) errorEl.textContent = "";
          showRaceScreen();
        } else {
          gameModeConfig.allowBots = true;
          showRaceScreen();
        }
      });
    }

    if (btnCopyInvite) {
      btnCopyInvite.addEventListener("click", async () => {
        const code = gameModeConfig.roomCode || (roomCodeInput ? roomCodeInput.value.trim().toUpperCase() : "");
        const url = new URL(window.location.href);
        if (code) url.searchParams.set("room", code);
        try {
          await navigator.clipboard.writeText(url.toString());
          btnCopyInvite.textContent = "COPIED!";
          setTimeout(() => {
            btnCopyInvite.textContent = "COPY INVITE";
          }, 1500);
        } catch (_) {}
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      bindModeButtons();
      setupInviteCodeFromUrl();
      applyModeUI("offline");
    });
  } else {
    bindModeButtons();
    setupInviteCodeFromUrl();
    applyModeUI("offline");
  }
})();
