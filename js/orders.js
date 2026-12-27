/* ============================================================
   GameShop — orders.js
   คำสั่งซื้อ: สร้างออเดอร์ รอชำระเงิน ยืนยันชำระเงิน ตัดสต็อก
   ============================================================ */
"use strict";

const GSOrders = {
  all() { return GSStorage.get(GS_CONFIG.keys.orders, []); },
  save(list) { GSStorage.set(GS_CONFIG.keys.orders, list); },

  byId(id) {
    return this.all().find(function (o) { return o.id === id; }) || null;
  },

  /* สร้างคำสั่งซื้อ (สถานะแรกคือรอชำระเงิน) */
  create(p, qty) {
    const n = Math.max(1, Number(qty) || 1);
    const u = GSAuth.currentUser();
    const order = {
      id: GSStorage.uid("ord"),
      productId: p.id,
      title: p.title,
      color: p.color,
      price: p.price,
      qty: n,
      total: p.price * n,
      sellerId: p.sellerId,
      sellerName: p.sellerName,
      buyerId: u ? u.id : null,
      buyerName: u ? u.username : "ผู้ซื้อไม่ลงชื่อ",
      status: "waiting_payment",   /* waiting_payment | paid | cancelled */
      createdAt: Date.now()
    };
    const list = this.all();
    list.unshift(order);
    this.save(list);
    return order;
  },

  byBuyer(userId) {
    return this.all().filter(function (o) { return o.buyerId === userId; });
  },

  unpaidByBuyer(userId) {
    return this.byBuyer(userId).filter(function (o) { return o.status === "waiting_payment"; });
  },

  bySeller(sellerId) {
    return this.all().filter(function (o) { return o.sellerId === sellerId; });
  },

  /* ยืนยันว่าจ่ายเงินแล้ว — ตัดสต็อกและอัปเดตยอดขายของสินค้า */
  markPaid(orderId, method) {
    const list = this.all();
    const o = list.find(function (x) { return x.id === orderId; });
    if (!o || o.status !== "waiting_payment") return null;

    o.status = "paid";
    o.paidAt = Date.now();
    o.method = method || "promptpay";
    this.save(list);

    const p = GSProducts.byId(o.productId);
    if (p) {
      p.stock = Math.max(0, p.stock - o.qty);
      p.sold = (p.sold || 0) + o.qty;
      if (p.stock === 0) p.status = "sold_out";
      GSProducts.save(GSProducts.all());
    }
    return o;
  },

  cancel(orderId) {
    const list = this.all();
    const o = list.find(function (x) { return x.id === orderId; });
    if (!o) return;
    o.status = "cancelled";
    this.save(list);
  },

  statusBadge(status) {
    if (status === "paid") return '<span class="badge badge-green">ชำระแล้ว</span>';
    if (status === "waiting_payment") return '<span class="badge badge-purple">รอชำระเงิน</span>';
    return '<span class="badge badge-gray">ยกเลิก</span>';
  }
};
