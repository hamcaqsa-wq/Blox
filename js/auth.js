/* ============================================================
   GameShop — auth.js
   ระบบบัญชีผู้ใช้: สมัครสมาชิก เข้าสู่ระบบ ออกจากระบบ
   และการสมัครเป็นผู้ขาย (เก็บใน localStorage เท่านั้น)
   ============================================================ */
"use strict";

const GSAuth = {
  /* ---------- อ่านข้อมูล ---------- */
  users() { return GSStorage.get(GS_CONFIG.keys.users, []); },
  saveUsers(list) { GSStorage.set(GS_CONFIG.keys.users, list); },
  session() { return GSStorage.get(GS_CONFIG.keys.session, null); },

  currentUser() {
    const s = this.session();
    if (!s) return null;
    return this.users().find(function (u) { return u.id === s.userId; }) || null;
  },

  isSeller() {
    const u = this.currentUser();
    return !!(u && u.isSeller);
  },

  findByUsername(name) {
    const n = String(name || "").toLowerCase();
    return this.users().find(function (u) { return u.username.toLowerCase() === n; }) || null;
  },

  findByEmail(email) {
    const n = String(email || "").toLowerCase();
    return this.users().find(function (u) { return u.email.toLowerCase() === n; }) || null;
  },

  /* ---------- สมัครสมาชิก (ตรวจเหมือนหน้าในรูปทุกข้อ) ---------- */
  validateRegister(f) {
    const errors = {};

    if (!f.username) errors.username = "กรุณากรอกชื่อผู้ใช้";
    else if (!/^[a-zA-Z0-9_]{4,20}$/.test(f.username)) errors.username = "ใช้ได้เฉพาะ a-z 0-9 _ ยาว 4-20 ตัวอักษร";
    else if (this.findByUsername(f.username)) errors.username = "ชื่อผู้ใช้นี้ถูกใช้แล้ว";

    if (!f.email) errors.email = "กรุณากรอกอีเมล";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) errors.email = "รูปแบบอีเมลไม่ถูกต้อง";
    else if (this.findByEmail(f.email)) errors.email = "อีเมลนี้ถูกใช้แล้ว";

    if (!f.password) errors.password = "กรุณากรอกรหัสผ่าน";
    else if (f.password.length < 6) errors.password = "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร";

    if (!f.confirm) errors.confirm = "กรุณายืนยันรหัสผ่าน";
    else if (f.confirm !== f.password) errors.confirm = "รหัสผ่านไม่ตรงกัน";

    if (!f.agreeTerms) errors.terms = "กรุณายอมรับโค้ดในการใช้งาน";
    if (!f.agreePrivacy) errors.privacy = "กรุณายอมรับเงื่อนไขความเป็นส่วนตัว";

    return errors;
  },

  register(f) {
    const errors = this.validateRegister(f);
    if (Object.keys(errors).length) return { ok: false, errors: errors };

    const user = {
      id: GSStorage.uid("user"),
      username: f.username,
      email: f.email.toLowerCase(),
      password: btoa(unescape(encodeURIComponent(f.password))), /* เดโม: เก็บแบบ base64 */
      isSeller: false,
      createdAt: Date.now()
    };
    const list = this.users();
    list.push(user);
    this.saveUsers(list);
    GSStorage.set(GS_CONFIG.keys.session, { userId: user.id, at: Date.now() });
    return { ok: true, user: user };
  },

  /* ---------- เข้าสู่ระบบ ---------- */
  login(name, password) {
    const u = this.findByUsername(name) || this.findByEmail(name);
    if (!u) return { ok: false, error: "ไม่พบบัญชีนี้ในระบบ" };
    if (u.password !== btoa(unescape(encodeURIComponent(password)))) {
      return { ok: false, error: "รหัสผ่านไม่ถูกต้อง" };
    }
    GSStorage.set(GS_CONFIG.keys.session, { userId: u.id, at: Date.now() });
    return { ok: true, user: u };
  },

  logout() {
    GSStorage.remove(GS_CONFIG.keys.session);
  },

  /* ---------- ผู้ขาย ---------- */
  becomeSeller(storeName) {
    const users = this.users();
    const s = this.session();
    if (!s) return { ok: false, error: "กรุณาเข้าสู่ระบบก่อน" };
    const u = users.find(function (x) { return x.id === s.userId; });
    if (!u) return { ok: false, error: "ไม่พบบัญชี" };
    u.isSeller = true;
    u.storeName = storeName || (u.username + " Store");
    u.sellerSince = Date.now();
    this.saveUsers(users);
    return { ok: true, user: u };
  }
};
