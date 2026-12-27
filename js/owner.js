// =============================================================
// BLOX — owner.js
// ควบคุมระบบสำหรับบัญชี BLOX เท่านั้น:
// ประกาศบนเว็บ ปิด/เปิดสมัครสมาชิก รีเซ็ตพื้นหลัง จัดการบัญชีทุกบัญชี
// =============================================================

const BXOwner = {
  lastSeenAnnId: null,

  verify() {
    return BXAuth.isOwner();
  },

  saveAnnouncement(text) {
    if (!this.verify()) return false;
    const cfg = BXAuth.siteConfig();
    cfg.announcement = (text || "").trim();
    BXAuth.saveSiteConfig(cfg);
    BXMain.applySiteConfig(true);
    return true;
  },
  clearAnnouncement() {
    if (!this.verify()) return false;
    const cfg = BXAuth.siteConfig();
    cfg.announcement = "";
    BXAuth.saveSiteConfig(cfg);
    BXMain.applySiteConfig(true);
    return true;
  },
  toggleSignup(allowed) {
    if (!this.verify()) return;
    const cfg = BXAuth.siteConfig();
    cfg.allowSignup = allowed;
    BXAuth.saveSiteConfig(cfg);
  },
  resetBackground() {
    if (!this.verify()) return;
    BXBackground.reset();
  },

  addCoins(key, amount) {
    if (!this.verify()) return;
    const users = BXAuth.users();
    if (!users[key]) return;
    users[key].balance = (users[key].balance || 0) + amount;
    BXAuth.saveUsers(users);
    // ถ้าเป็นบัญชีตัวเอง → อัปเดตเหรียญบนหน้าเว็บด้วย
    const session = BXAuth.currentUser();
    if (session && session.username.toLowerCase() === key) {
      BXAuth.updateUser({ balance: users[key].balance });
    }
    BXUI.toast("เพิ่ม " + amount.toLocaleString() + " เหรียญให้ " + key + " แล้ว", "success");
    if (BXRouter.current === "owner") BXRouter.render();
  },
  toggleBan(key) {
    if (!this.verify() || BXAuth.isOwnerUser(key)) return;
    const users = BXAuth.users();
    if (!users[key]) return;
    users[key].banned = !users[key].banned;
    BXAuth.saveUsers(users);
    BXUI.toast(users[key].banned ? "แบนบัญชี " + key + " แล้ว" : "ปลดแบน " + key + " แล้ว", "success");
    if (BXRouter.current === "owner") BXRouter.render();
  },
  deleteAccount(key) {
    if (!this.verify() || BXAuth.isOwnerUser(key)) return;
    const users = BXAuth.users();
    if (!users[key]) return;
    delete users[key];
    BXAuth.saveUsers(users);
    BXUI.toast("ลบบัญชี " + key + " แล้ว", "success");
    if (BXRouter.current === "owner") BXRouter.render();
  }
};
