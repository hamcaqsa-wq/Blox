// =============================================================
// BLOX — groups.js
// ชุมชน (กลุ่ม): สร้าง/เข้าร่วม/ออก — ค่าสมาชิก 100 เหรียญ
// =============================================================

const BXGroups = {
  data() {
    return BXStorage.get(BX_CONFIG.keys.groups, {});
  },
  save(data) {
    BXStorage.set(BX_CONFIG.keys.groups, data);
  },
  myGroupCount() {
    const session = BXAuth.currentUser();
    if (!session) return 0;
    const myKey = session.username.toLowerCase();
    return Object.values(this.data()).filter((g) => g.members.indexOf(myKey) !== -1).length;
  },
  create(name) {
    const session = BXAuth.currentUser();
    if (!session) return { ok: false, error: "ยังไม่ได้เข้าสู่ระบบ" };
    name = (name || "").trim();
    if (!name) return { ok: false, error: "กรุณาตั้งชื่อกลุ่ม" };
    if ((session.balance || 0) < BX_CONFIG.joinGroupCost) {
      return { ok: false, error: "ต้องมีเหรียญอย่างน้อย " + BX_CONFIG.joinGroupCost + " เหรียญเพื่อสร้างกลุ่ม" };
    }
    const data = this.data();
    const gKey = "g_" + Date.now();
    data[gKey] = {
      name: name,
      owner: session.username.toLowerCase(),
      members: [session.username.toLowerCase()],
      createdAt: new Date().toISOString()
    };
    this.save(data);
    BXAuth.updateUser({ balance: (session.balance || 0) - BX_CONFIG.joinGroupCost });
    return { ok: true, name: name };
  },
  join(gKey) {
    const session = BXAuth.currentUser();
    if (!session) return { ok: false, error: "ยังไม่ได้เข้าสู่ระบบ" };
    const data = this.data();
    const g = data[gKey];
    if (!g) return { ok: false, error: "ไม่พบกลุ่มนี้" };
    const myKey = session.username.toLowerCase();
    if (g.members.indexOf(myKey) !== -1) return { ok: false, error: "คุณอยู่ในกลุ่มนี้แล้ว" };
    if ((session.balance || 0) < BX_CONFIG.joinGroupCost) {
      return { ok: false, error: "เหรียญไม่พอ (ต้องการ " + BX_CONFIG.joinGroupCost + " เหรียญ)" };
    }
    g.members.push(myKey);
    this.save(data);
    BXAuth.updateUser({ balance: (session.balance || 0) - BX_CONFIG.joinGroupCost });
    return { ok: true, name: g.name };
  },
  leave(gKey) {
    const session = BXAuth.currentUser();
    if (!session) return { ok: false, error: "ยังไม่ได้เข้าสู่ระบบ" };
    const data = this.data();
    const g = data[gKey];
    if (!g) return { ok: false, error: "ไม่พบกลุ่มนี้" };
    const myKey = session.username.toLowerCase();
    g.members = g.members.filter((k) => k !== myKey);
    // ถ้าไม่มีสมาชิกเหลือ → ลบกลุ่ม
    if (g.members.length === 0) delete data[gKey];
    this.save(data);
    return { ok: true };
  }
};
