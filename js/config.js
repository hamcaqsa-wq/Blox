/* ============================================================
   GameShop — config.js
   ค่าตั้งต้นของระบบทั้งหมด เปลี่ยนที่เดียวมีผลทั้งเว็บ
   ============================================================ */
"use strict";

const GS_CONFIG = {
  appName: "GameShop",
  version: "1.0.0",
  currency: "฿",
  /* ค่าคอมมิชชันที่ผู้ขายได้รับ (เปอร์เซ็นต์) — GameShop ให้ 100% */
  commissionRate: 100,
  /* จำนวนสินค้าที่แสดงในหน้าแรก */
  featuredCount: 8,
  /* คีย์เก็บข้อมูลใน localStorage ของเบราว์เซอร์ */
  keys: {
    users: "gs_users_v1",
    session: "gs_session_v1",
    products: "gs_products_v1",
    likes: "gs_likes_v1",
    orders: "gs_orders_v1",
    seeded: "gs_seeded_v1",
    guest: "gs_guest_v1"
  },
  /* หมวดหมู่สินค้า */
  categories: [
    { id: "topup",   name: "เติมเกม",     desc: "Robux, เพชร, UC" },
    { id: "account", name: "บัญชีเกม",   desc: "บัญชีพร้อมเล่น" },
    { id: "item",    name: "ไอเทม",      desc: "สกิน อาวุธ ของหายาก" },
    { id: "card",    name: "บัตรกำนัน",  desc: "บัตรเติมเงินเกม" }
  ],
  /* วิธีชำระเงิน */
  paymentMethods: [
    { id: "promptpay", name: "พร้อมเพย์", detail: "สแกน QR พร้อมเพย์ / เบอร์ 08x-xxx-xxxx" },
    { id: "bank",      name: "โอนธนาคาร", detail: "กสิกรไทย 123-4-56789-0 ชื่อบัญชี: GameShop" },
    { id: "card",      name: "บัตร/วอลเล็ต", detail: "เติมผ่านวอลเล็ตในระบบ (เดโม)" }
  ]
};
