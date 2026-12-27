// =============================================================
// BLOX — market.js
// มาร์เก็ตเพลส (ซื้อไอเท็มด้วยเหรียญ Blox) + คลังไอเท็ม (สวม/เลิกสวม)
// =============================================================

const BXMarket = {
  items: [
    { id: "hat_party", emoji: "🎉", name: "หมวกปาร์ตี้", price: 150, rarity: "common" },
    { id: "cat", emoji: "🐈", name: "แมวสัตว์เลี้ยง", price: 600, rarity: "common" },
    { id: "star", emoji: "⭐", name: "ดาวเหนือจริง", price: 1200, rarity: "rare" },
    { id: "shield", emoji: "🛡️", name: "โล่ป้องกัน", price: 400, rarity: "rare" },
    { id: "sword", emoji: "⚔️", name: "ดาบเหล็กกล้า", price: 500, rarity: "rare" },
    { id: "hat_wizard", emoji: "🧙", name: "หมวกแม่มด", price: 800, rarity: "rare" },
    { id: "fire", emoji: "🔥", name: "ออร่าเพลิง", price: 1800, rarity: "epic" },
    { id: "crown", emoji: "👑", name: "มงกุฎราชา", price: 2000, rarity: "legendary" },
    { id: "gem", emoji: "💎", name: "อัญมณีสายรุ้ง", price: 2500, rarity: "legendary" },
    { id: "dragon", emoji: "🐉", name: "มังกรสัตว์เลี้ยง", price: 3000, rarity: "epic" },
    { id: "rocket", emoji: "🚀", name: "จรวดดาว", price: 5000, rarity: "epic" },
    { id: "ufo", emoji: "🛸", name: "ยูโฟล็อค", price: 7500, rarity: "legendary" }
  ],
  rarityLabels: {
    common: "ธรรมดา",
    rare: "หายาก",
    epic: "เอพิค",
    legendary: "ตำนาน"
  },
  itemById(id) {
    return this.items.find((i) => i.id === id) || null;
  },
  buy(itemId) {
    const session = BXAuth.currentUser();
    if (!session) return { ok: false, error: "ยังไม่ได้เข้าสู่ระบบ" };
    const item = this.itemById(itemId);
    if (!item) return { ok: false, error: "ไม่พบไอเท็ม" };
    if ((session.balance || 0) < item.price) return { ok: false, error: "เหรียญไม่พอ! ต้องการ " + item.price.toLocaleString() + " เหรียญ" };
    if ((session.items || []).indexOf(itemId) !== -1) return { ok: false, error: "คุณมีไอเท็มนี้อยู่แล้ว" };

    const items = (session.items || []).slice();
    items.push(itemId);
    BXAuth.updateUser({ balance: (session.balance || 0) - item.price, items: items });
    return { ok: true, item: item };
  },
  equip(itemId) {
    const session = BXAuth.currentUser();
    if (!session) return;
    if ((session.items || []).indexOf(itemId) === -1) return;
    BXAuth.updateUser({ equippedItem: itemId });
  },
  unequip() {
    BXAuth.updateUser({ equippedItem: null });
  }
};
