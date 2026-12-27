// =============================================================
// BLOX — currency.js
// เหรียญ Blox + โบนัสรายวัน 100 เหรียญ
// =============================================================

const BXCurrency = {
  sameLocalDay(a, b) {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  },
  claimedToday() {
    const last = BXStorage.get(BX_CONFIG.keys.daily, null);
    return Boolean(last && last.at && this.sameLocalDay(new Date(last.at), new Date()));
  },
  claim() {
    const session = BXAuth.currentUser();
    if (!session) return { ok: false, error: "ยังไม่ได้เข้าสู่ระบบ" };
    if (this.claimedToday()) return { ok: false, error: "รับโบนัสวันนี้ไปแล้ว — กลับมาพรุ่งนี้อีกครั้ง!" };
    BXStorage.set(BX_CONFIG.keys.daily, { at: new Date().toISOString() });
    BXAuth.updateUser({ balance: (session.balance || 0) + BX_CONFIG.dailyBonus });
    return { ok: true, amount: BX_CONFIG.dailyBonus };
  }
};
