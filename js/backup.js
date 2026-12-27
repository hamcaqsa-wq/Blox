// =============================================================
// BLOX — backup.js
// สำรอง/ย้ายบัญชี: โค้ดขึ้นต้น BLOX1.<base64> ใช้ข้ามเครื่องได้
// โค้ดจากเว็บ BLOX เดิมก็นำมากู้ที่นี่ได้ (ฟอร์แมตเดียวกัน)
// =============================================================

const BXBackup = {
  utf8ToB64(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    const CH = 8192;
    for (let i = 0; i < bytes.length; i += CH) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + CH));
    }
    return btoa(bin);
  },
  b64ToUtf8(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  },
  generate() {
    const session = BXAuth.currentUser();
    if (!session) return { ok: false, error: "ยังไม่ได้เข้าสู่ระบบ" };
    // ใช้ข้อมูลล่าสุดจากฐานข้อมูล users (เหรียญ/ไอเท็มอัปเดตกว่า session)
    const fresh = BXAuth.users()[session.username.toLowerCase()] || session;
    const payload = { v: 1, app: "BLOX", exportedAt: new Date().toISOString(), user: fresh };
    try {
      const code = "BLOX1." + this.utf8ToB64(JSON.stringify(payload));
      return { ok: true, code: code };
    } catch (e) {
      return { ok: false, error: "สร้างโค้ดไม่สำเร็จ: " + e.message };
    }
  },
  copy(text, statusId) {
    const done = () => BXUI.toast("📋 คัดลอกแล้ว! ไปวางในเครื่องอื่นได้เลย", "success");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, () => done());
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      ta.remove();
      done();
    }
  },
  restore(code) {
    code = (code || "").trim();
    try {
      if (code.indexOf("BLOX1.") !== 0) throw new Error("โค้ดไม่ถูกต้อง — ต้องขึ้นต้นด้วย BLOX1.");
      const data = JSON.parse(this.b64ToUtf8(code.slice(6)));
      if (!data || !data.user || typeof data.user.username !== "string" || !data.user.username) {
        throw new Error("ข้อมูลในโค้ดเสียหาย (ไม่มีข้อมูลบัญชี)");
      }
      const user = data.user;
      if (user.balance === undefined) user.balance = 0;
      if (user.banned === undefined) user.banned = false;
      if (!user.items) user.items = [];
      const users = BXAuth.users();
      users[user.username.toLowerCase()] = user;
      BXAuth.saveUsers(users);
      setTimeout(() => BXAuth.enterApp(user, true), 500);
      return { ok: true, username: user.username };
    } catch (e) {
      return { ok: false, error: e.message };
    }
  }
};
