// =============================================================
// BLOX — friends.js
// ระบบเพื่อน: ค้นหาผู้ใช้ ส่ง/ยอมรับ/ปฏิเสธคำขอ ลบเพื่อน
// โครงข้อมูล: { "username_lowercase": { friends: [], requests: [] } }
// =============================================================

const BXFriends = {
  data() {
    return BXStorage.get(BX_CONFIG.keys.friends, {});
  },
  save(data) {
    BXStorage.set(BX_CONFIG.keys.friends, data);
  },
  key(username) {
    return (username || "").trim().toLowerCase();
  },
  record(username) {
    const data = this.data();
    const key = this.key(username);
    if (!data[key]) data[key] = { friends: [], requests: [] };
    return { data: data, key: key, record: data[key] };
  },
  findUser(rawName) {
    return BXAuth.users()[this.key(rawName)] || null;
  },
  sendRequest(rawName) {
    const session = BXAuth.currentUser();
    if (!session) return { ok: false, error: "ยังไม่ได้เข้าสู่ระบบ" };
    const myKey = this.key(session.username);
    const target = this.findUser(rawName);
    if (!target) return { ok: false, error: "ไม่พบผู้ใช้ชื่อนี้" };
    if (target.username.toLowerCase() === myKey) return { ok: false, error: "ไม่สามารถเพิ่มตัวเองเป็นเพื่อนได้" };

    const targetKey = this.key(target.username);
    const data = this.data();
    if (!data[myKey]) data[myKey] = { friends: [], requests: [] };
    if (!data[targetKey]) data[targetKey] = { friends: [], requests: [] };

    if (data[myKey].friends.indexOf(targetKey) !== -1) {
      return { ok: false, error: "คุณกับ " + (target.display || target.username) + " เป็นเพื่อนกันอยู่แล้ว" };
    }
    if (data[targetKey].requests.indexOf(myKey) !== -1) {
      return { ok: false, error: "ส่งคำขอเป็นเพื่อนไปแล้ว รอการตอบรับ" };
    }
    // ถ้าอีกฝ่ายส่งคำขอมาก่อน → เป็นเพื่อนกันเลย (auto-accept)
    if (data[myKey].requests.indexOf(targetKey) !== -1) {
      this.accept(target.username);
      return { ok: true, autoAccepted: true };
    }
    data[targetKey].requests.push(myKey);
    this.save(data);
    return { ok: true };
  },
  accept(fromUsername) {
    const session = BXAuth.currentUser();
    if (!session) return false;
    const myKey = this.key(session.username);
    const fromKey = this.key(fromUsername);
    const data = this.data();
    if (!data[myKey]) data[myKey] = { friends: [], requests: [] };
    if (!data[fromKey]) data[fromKey] = { friends: [], requests: [] };
    data[myKey].requests = data[myKey].requests.filter((k) => k !== fromKey);
    if (data[myKey].friends.indexOf(fromKey) === -1) data[myKey].friends.push(fromKey);
    if (data[fromKey].friends.indexOf(myKey) === -1) data[fromKey].friends.push(myKey);
    this.save(data);
    return true;
  },
  reject(fromUsername) {
    const session = BXAuth.currentUser();
    if (!session) return false;
    const myKey = this.key(session.username);
    const fromKey = this.key(fromUsername);
    const data = this.data();
    if (!data[myKey]) return false;
    data[myKey].requests = data[myKey].requests.filter((k) => k !== fromKey);
    this.save(data);
    return true;
  },
  remove(friendUsername) {
    const session = BXAuth.currentUser();
    if (!session) return false;
    const myKey = this.key(session.username);
    const friendKey = this.key(friendUsername);
    const data = this.data();
    if (!data[myKey]) return false;
    data[myKey].friends = data[myKey].friends.filter((k) => k !== friendKey);
    if (data[friendKey]) {
      data[friendKey].friends = data[friendKey].friends.filter((k) => k !== myKey);
    }
    this.save(data);
    return true;
  },
  unreadCount() {
    // จำนวนแจ้งเตือน = คำขอเป็นเพื่อนรอตอบรับ (บวกโอนเหรียญที่ BXTrade นับเพิ่ม)
    const session = BXAuth.currentUser();
    if (!session) return 0;
    return this.record(session.username).record.requests.length;
  }
};
