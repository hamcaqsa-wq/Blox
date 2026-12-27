// =============================================================
// BLOX — main.js
// ตัวรวมทุกอย่าง: เริ่มต้นระบบ หัวเว็บ ประกาศจากเจ้าของ (ซิงก์ข้ามแท็บ)
// =============================================================

const BXMain = {
  init() {
    BXMobile.init();

    this.renderHeader();
    this.applySiteConfig(false);
    this.setupAnnouncementWatcher();
    this.setupGlobalButtons();

    // ยืนยันตัวตนอัตโนมัติแบบเว็บเดิม (0.8 วินาที)
    setTimeout(() => BXAuth.setCaptchaVerified(), 800);

    BXRouter.init();

    // ซิงก์ทุก 2 วินาที: ประกาศใหม่ + เหรียญที่เจ้าของปรับ + แบน
    setInterval(() => {
      this.applySiteConfig(false);
      this.syncCurrentUser();
      this.renderHeader();
    }, 2000);
  },

  // ---------- หัวเว็บ (ปุ่มมุมขวาบน เปลี่ยนตามสถานะล็อกอิน) ----------
  renderHeader() {
    const box = document.getElementById("headerActions");
    if (!box) return;
    const user = BXAuth.currentUser();

    if (!user) {
      box.innerHTML =
        '<a class="btn btn-outline btn-sm" href="#/login">เข้าสู่ระบบ</a>' +
        '<a class="btn btn-primary btn-sm" href="#/register">สมัครสมาชิก</a>';
      return;
    }

    const unread = BXFriends.unreadCount() + BXTrade.unreadCount();
    const ownerChip = BXAuth.isOwner() ? '<span class="owner-chip">👑 Owner</span>' : "";
    box.innerHTML =
      ownerChip +
      '<button class="icon-btn" id="bgPanelBtn" title="เปลี่ยนรูปพื้นหลัง" aria-label="เปลี่ยนรูปพื้นหลัง">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-4-4-8 8"/></svg></button>' +
      '<a href="#/currency" class="coin-chip"><span class="coin-mark"></span>' + BXUI.formatNum(user.balance) + "</a>" +
      '<a href="#/messages" class="icon-btn bell-btn" title="การแจ้งเตือน">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>' +
      (unread > 0 ? '<span class="bell-count">' + unread + "</span>" : "") +
      "</a>" +
      '<a href="#/profile" title="' + BXUI.escapeHtml(user.display || user.username) + '">' + BXUI.avatarChip(user, 34) + "</a>" +
      '<button class="icon-btn" id="logoutBtn" title="ออกจากระบบ" style="color:#6b7280">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg></button>';

    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) logoutBtn.addEventListener("click", () => BXAuth.logout());
    const bgBtn = document.getElementById("bgPanelBtn");
    if (bgBtn) bgBtn.addEventListener("click", () => BXBackground.openPanel());
  },

  setupGlobalButtons() {
    // ปิดโมดัลเมื่อกดพื้นหลัง / ปิดเครื่องเล่นเกม / ปุ่มประกาศ
    const modal = document.getElementById("bxModal");
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) BXUI.closeModal();
      });
    }
    const loadCancel = document.getElementById("bxGameLoadCancel");
    if (loadCancel) loadCancel.addEventListener("click", () => BXGames.cancelLoading());
    const gpClose = document.getElementById("bxGamePlayerClose");
    if (gpClose) gpClose.addEventListener("click", () => BXGames.closePlayer());
    const gpFull = document.getElementById("bxGamePlayerFullscreen");
    if (gpFull) gpFull.addEventListener("click", () => BXGames.toggleFullscreen());
    const gpNewTab = document.getElementById("bxGamePlayerNewTab");
    if (gpNewTab) gpNewTab.addEventListener("click", () => BXGames.openNewTab());
    const annClose = document.getElementById("bxAnnounceClose");
    if (annClose) annClose.addEventListener("click", () => this.dismissAnnouncement());
  },

  // ---------- ประกาศจากเจ้าของระบบ (banner + toast + ซิงก์ข้ามแท็บ) ----------
  applySiteConfig(isFromSave) {
    const cfg = BXAuth.siteConfig();
    const bar = document.getElementById("bxAnnounce");
    const text = document.getElementById("bxAnnounceText");
    if (!bar || !text) return;

    const isDismissed = cfg.annId && cfg.dismissedAnnId === cfg.annId;
    if (cfg.announcement && cfg.announcement.trim() !== "" && !isDismissed) {
      text.textContent = cfg.announcement;
      bar.style.display = "flex";
      if (cfg.annId && cfg.annId !== cfg.dismissedAnnId && isFromSave) {
        BXUI.announceToast(cfg.announcement);
        cfg.dismissedAnnId = cfg.annId;
        BXStorage.set(BX_CONFIG.keys.site, cfg);
      }
    } else {
      bar.style.display = "none";
    }
  },

  dismissAnnouncement() {
    const cfg = BXAuth.siteConfig();
    cfg.dismissedAnnId = cfg.annId;
    BXStorage.set(BX_CONFIG.keys.site, cfg);
    this.applySiteConfig(false);
  },

  setupAnnouncementWatcher() {
    const cfg = BXAuth.siteConfig();
    this._lastSeenAnnId = cfg.annId || null;
    this._lastSignup = cfg.allowSignup;

    window.addEventListener("storage", (e) => {
      if (e.key === BX_CONFIG.keys.site) this.checkAnnouncementChange(true);
      if (e.key === BX_CONFIG.keys.users) this.syncCurrentUser(true);
    });
  },

  checkAnnouncementChange(fromStorageEvent) {
    const cfg = BXAuth.siteConfig();
    const currentAnnId = cfg.annId || null;
    if (currentAnnId !== this._lastSeenAnnId) {
      this._lastSeenAnnId = currentAnnId;
      this.applySiteConfig(fromStorageEvent);
    }
  },

  // ---------- ซิงก์บัญชีปัจจุบันจากฐานข้อมูล (เจ้าของปรับ/แบน ต้องรู้ทันที) ----------
  syncCurrentUser(fromStorageEvent) {
    const session = BXAuth.session();
    if (!session || !session.username) return;
    const fresh = BXAuth.users()[session.username.toLowerCase()];
    if (!fresh) return;

    if (fresh.banned && !BXAuth.isOwnerUser(fresh.username)) {
      BXStorage.remove(BX_CONFIG.keys.session);
      BXMain.renderHeader();
      BXRouter.render();
      BXUI.toast("บัญชีของคุณถูกระงับการใช้งานโดยเจ้าของระบบ (BLOX)", "error");
      return;
    }
    if ((fresh.balance || 0) !== (session.balance || 0)) {
      BXStorage.set(BX_CONFIG.keys.session, fresh);
      BXMain.renderHeader();
    }
  }
};

// เริ่มทำงานทันทีที่โหลดหน้าเว็บ (Persistent Auto-Save เหมือนเว็บเดิม)
window.addEventListener("DOMContentLoaded", () => {
  BXMain.init();
});
