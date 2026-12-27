// =============================================================
// BLOX — trade.js
// การแลกเปลี่ยน (โอนเหรียญให้เพื่อน) + ประวัติการโอน
// =============================================================

const BXTrade = {
  all() {
    return BXStorage.get(BX_CONFIG.keys.trades, []);
  },
  myTrades() {
    const session = BXAuth.currentUser();
    if (!session) return [];
    const myKey = session.username.toLowerCase();
    return this.all().filter((t) => t.from === myKey || t.to === myKey).slice(-10).reverse();
  },
  send(targetName, amount) {
    const session = BXAuth.currentUser();
    if (!session) return { ok: false, error: "ยังไม่ได้เข้าสู่ระบบ" };
    amount = parseInt(amount, 10);
    if (!targetName) return { ok: false, error: "กรุณาเลือกเพื่อนที่จะโอนให้" };
    if (!amount || amount < 1) return { ok: false, error: "กรุณาใส่จำนวนเหรียญที่ถูกต้อง" };
    if (amount > (session.balance || 0)) return { ok: false, error: "เหรียญของคุณไม่พอโอน" };
    const target = BXFriends.findUser(targetName);
    if (!target) return { ok: false, error: "ไม่พบผู้ใช้ปลายทาง" };

    const myKey = session.username.toLowerCase();
    const targetKey = target.username.toLowerCase();

    // หักเหรียญฉัน + เพิ่มเหรียญเพื่อน (ทั้ง session และฐานข้อมูล users)
    BXAuth.updateUser({ balance: (session.balance || 0) - amount });
    const users = BXAuth.users();
    if (users[targetKey]) {
      users[targetKey].balance = (users[targetKey].balance || 0) + amount;
      BXAuth.saveUsers(users);
    }

    const trades = this.all();
    trades.push({
      from: myKey,
      fromName: session.display || session.username,
      to: targetKey,
      toName: target.display || target.username,
      amount: amount,
      at: new Date().toISOString()
    });
    BXStorage.set(BX_CONFIG.keys.trades, trades);
    return { ok: true };
  },
  unreadCount() {
    // โอนเหรียญที่ระบบยังไม่ได้ "อ่าน" — เก็บจำนวนที่อ่านแล้วใน key เดียวกับ daily
    const session = BXAuth.currentUser();
    if (!session) return 0;
    const myKey = session.username.toLowerCase();
    const seen = BXStorage.get(BX_CONFIG.keys.tradesSeen, 0);
    const incoming = this.all().filter((t) => t.to === myKey).length;
    return Math.max(0, incoming - (seen || 0));
  },
  markSeen() {
    const session = BXAuth.currentUser();
    if (!session) return;
    const myKey = session.username.toLowerCase();
    BXStorage.set(BX_CONFIG.keys.tradesSeen, this.all().filter((t) => t.to === myKey).length);
  }
};
