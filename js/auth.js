// =============================================================
// BLOX — auth.js
// สมัครสมาชิก / เข้าสู่ระบบ / เซสชันถาวร / ตรวจเจ้าของระบบ (BLOX)
// ใครสมัครชื่อ BLOX ได้คนแรก = เจ้าของคนเดียว (first-come-first-served)
// =============================================================

const BXAuth = {
  captchaVerified: false,

  users() {
    return BXStorage.get(BX_CONFIG.keys.users, {});
  },
  saveUsers(users) {
    BXStorage.set(BX_CONFIG.keys.users, users);
  },
  session() {
    return BXStorage.get(BX_CONFIG.keys.session, null);
  },
  currentUser() {
    const session = this.session();
    if (!session || !session.username) return null;
    const fresh = this.users()[session.username.toLowerCase()];
    return fresh || session;
  },
  isLoggedIn() {
    return Boolean(this.currentUser());
  },
  isOwnerUser(username) {
    return (username || "").trim().toUpperCase() === BX_CONFIG.ownerUsername;
  },
  isOwner() {
    const user = this.currentUser();
    return Boolean(user && this.isOwnerUser(user.username));
  },

  setCaptchaVerified() {
    this.captchaVerified = true;
    const box = document.getElementById("bxCaptcha");
    if (box) box.classList.add("verified");
    const label = box && box.querySelector(".captcha-label");
    if (label) label.textContent = "Success! Human verified";
  },

  // ตรวจชื่อซ้ำทันทีขณะพิมพ์ — ห้ามซ้อนกันเด็ดขาด รองรับ emoji และตัวอักษรพิเศษ
  checkDuplicateUsername(rawName) {
    const field = document.getElementById("bxFUsername");
    const status = document.getElementById("bxFUsernameStatus");
    const cleanName = (rawName || "").trim().toLowerCase();
    const charCount = Array.from(cleanName).length;

    if (!status || !field) return false;
    field.classList.remove("invalid", "ok");
    status.style.display = "none";

    if (!cleanName) return false;

    const isTaken = Boolean(this.users()[cleanName]) || BX_CONFIG.reservedNames.indexOf(cleanName) !== -1;
    status.style.display = "block";
    status.className = "field-hint";

    if (isTaken) {
      status.style.color = "var(--bx-danger)";
      status.textContent = cleanName === "blox"
        ? "❌ บัญชีเจ้าของระบบ (BLOX) ถูกสมัครแล้ว ห้ามใช้ชื่อนี้"
        : "❌ ชื่อนี้มีคนใช้แล้ว กรุณาเปลี่ยนชื่อใหม่";
      field.classList.add("invalid");
      return true;
    }
    if (cleanName === "blox") {
      status.style.color = "var(--bx-amber-dark)";
      status.textContent = "👑 ชื่อนี้ยังว่าง — สมัครเพื่อเป็นเจ้าของระบบ (Owner) คนเดียวเท่านั้น";
      return false;
    }
    if (charCount >= 3) {
      status.style.color = "var(--bx-success)";
      status.textContent = "✓ สามารถใช้ชื่อนี้ได้ (รองรับตัวอักษรพิเศษและ emoji)";
      return false;
    }
    status.style.display = "none";
    return false;
  },

  validateRegister(username, password, confirm) {
    const errors = {};
    if (!username) errors.username = "กรุณาตั้งชื่อผู้ใช้";
    else if (Array.from(username.trim().toLowerCase()).length < 3) errors.username = "ชื่อผู้ใช้ต้องมีอย่างน้อย 3 ตัวอักษร";
    else if (this.users()[username.trim().toLowerCase()] || BX_CONFIG.reservedNames.indexOf(username.trim().toLowerCase()) !== -1) {
      errors.username = "ชื่อนี้มีคนใช้แล้ว กรุณาเปลี่ยนชื่อใหม่";
    }
    if (!password || password.length < 4) errors.password = "รหัสผ่านต้องมีอย่างน้อย 4 ตัวอักษร";
    if (password !== confirm) errors.confirm = "รหัสผ่านทั้งสองช่องไม่ตรงกัน";
    return errors;
  },

  register(username, display, password) {
    const cfg = this.siteConfig();
    if (cfg.allowSignup === false) {
      return { ok: false, error: "เจ้าของระบบ (BLOX) ปิดรับสมัครสมาชิกชั่วคราว" };
    }
    const cleanName = username.trim();
    const key = cleanName.toLowerCase();
    const wantsOwner = this.isOwnerUser(cleanName);
    if (wantsOwner) {
      const existingOwner = Object.values(this.users()).find((u) => this.isOwnerUser(u.username));
      if (existingOwner) return { ok: false, error: "ระบบมีเจ้าของ (BLOX) แล้ว ห้ามสมัครชื่อนี้ซ้ำ" };
    }
    const newUser = {
      username: cleanName,
      display: display || cleanName,
      password: password,
      bio: "",
      balance: wantsOwner ? 999999 : 0,
      banned: false,
      items: [],
      equippedItem: null,
      avatarColor: "bg-amber-300",
      avatarEmoji: ""
    };
    const users = this.users();
    if (users[key]) return { ok: false, error: "ชื่อผู้ใช้นี้ถูกใช้งานแล้ว" };
    users[key] = newUser;
    this.saveUsers(users);
    this.enterApp(newUser, true);
    return { ok: true };
  },

  login(username, password) {
    if (!this.captchaVerified) return { ok: false, error: "กรุณารอการยืนยันตัวตนสักครู่" };
    const user = this.users()[(username || "").trim().toLowerCase()];
    if (!user || user.password !== password) {
      return { ok: false, error: "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง (หากยังไม่มีบัญชี กด Sign up ด้านล่าง)" };
    }
    if (user.banned && !this.isOwnerUser(user.username)) {
      return { ok: false, error: "บัญชีนี้ถูกระงับการใช้งานโดยเจ้าของระบบ (BLOX)" };
    }
    this.enterApp(user, true);
    return { ok: true };
  },

  enterApp(user, saveSession) {
    if (saveSession) BXStorage.set(BX_CONFIG.keys.session, user);
    BXMain.renderHeader();
    BXUI.toast("ยินดีต้อนรับสู่ BLOX, " + (user.display || user.username) + "!", "success");
    BXRouter.navigate("home");
  },

  logout() {
    BXStorage.remove(BX_CONFIG.keys.session);
    BXMain.renderHeader();
    BXRouter.navigate("login");
  },

  siteConfig() {
    return BXStorage.get(BX_CONFIG.keys.site, {
      announcement: "",
      allowSignup: true,
      annId: "",
      dismissedAnnId: ""
    });
  },
  saveSiteConfig(cfg) {
    cfg.annId = cfg.announcement && cfg.announcement.trim() !== "" ? "ann_" + Date.now() : "";
    BXStorage.set(BX_CONFIG.keys.site, cfg);
  },

  // อัปเดตข้อมูลผู้ใช้ทั้ง session และฐานข้อมูล users พร้อมกัน
  updateUser(changes) {
    const session = this.session();
    if (!session) return;
    Object.assign(session, changes);
    BXStorage.set(BX_CONFIG.keys.session, session);
    const users = this.users();
    const key = session.username.toLowerCase();
    if (users[key]) {
      Object.assign(users[key], changes);
      this.saveUsers(users);
    }
    BXMain.renderHeader();
  }
};
