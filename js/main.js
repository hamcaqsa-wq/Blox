/* ============================================================
   GameShop — main.js
   ตัวเริ่มระบบ: เติมสินค้าตัวอย่างครั้งแรก, วาดส่วนหัว,
   ควบคุมเมนูและเรียก router วาดหน้าแรก
   ============================================================ */
"use strict";

const GSMain = {
  init() {
    this.seedDemo();
    GSMobile.init();
    this.renderHeader();
    GSRouter.render();
  },

  /* เติมสินค้าตัวอย่างครั้งเดียวเมื่อเปิดเว็บครั้งแรก */
  seedDemo() {
    if (localStorage.getItem(GS_CONFIG.keys.seeded)) return;
    const demo = [
      { title: "Robux 1,000 (ส่งเร็ว 5 นาที)", category: "topup", price: 259,  stock: 20, desc: "เติม Robux ผ่านระบบ รับของภายใน 5 นาที รับประกันความปลอดภัย ไม่ต้องให้รหัสผ่าน" },
      { title: "บัญชี Roblox สกินหายาก 30+ ตัว", category: "account", price: 890, stock: 3, desc: "บัญชีพร้อมเล่น อายุ 3 ปี มีสกินหายากกว่า 30 ตัว เปลี่ยนอีเมล+รหัสผ่านให้ทันทีหลังซื้อ" },
      { title: "เพชร Free Fire 520 เม็ด", category: "topup", price: 129, stock: 50, desc: "เติมด้วยไอดีเท่านั้น ไม่ต้องให้รหัสผ่าน ส่งใน 3 นาที ทุกวัน 08:00-24:00" },
      { title: "สกิน Minecraft Cape หายาก", category: "item", price: 345, stock: 8, desc: "Cape แท้ ย้ายไปยังบัญชีของคุณได้ มีแถบประกัน 7 วัน" },
      { title: "UC PUBG Mobile 600 UC", category: "topup", price: 199, stock: 30, desc: "เติมด้วยไอดี รับ UC ใน 5 นาที ราคาดีกว่าในเกม 15%" },
      { title: "บัตรกำนัน Steam 100 บาท", category: "card", price: 105, stock: 12, desc: "โค้ดสะสม Steam Wallet 100 บาท ส่งโค้ดทางอีเมลทันทีหลังชำระเงิน" },
      { title: "บัญชี Genshin AR45 ตัวหลักครบ", category: "account", price: 1490, stock: 2, desc: "ยูเนี่ยนเลเวล 45 ตัวหลักครบทุกตัว ดาเมจสวย ส่งข้อมูลเข้าอีเมลของผู้ซื้อ" },
      { title: "โค้ดบัตรกำนัน Roblox 450 บาท", category: "card", price: 460, stock: 10, desc: "Roblox Gift Card 450 บาท ใช้ได้ทั่วโลก ส่งโค้ดทันที" }
    ];
    const sellerNames = ["ProGameTH", "MallRakGame", "TopUpEasy", "NongBaanShop"];
    const list = demo.map(function (d) {
      return {
        id: GSStorage.uid("prod"),
        title: d.title,
        category: d.category,
        price: d.price,
        desc: d.desc,
        stock: d.stock,
        color: GSProducts.randomColor(),
        sellerId: "demo_" + Math.floor(Math.random() * 4),
        sellerName: sellerNames[Math.floor(Math.random() * sellerNames.length)],
        status: "selling",
        likes: Math.floor(Math.random() * 60) + 3,
        sold: Math.floor(Math.random() * 25),
        createdAt: Date.now() - Math.floor(Math.random() * 10 + 1) * 86400000
      };
    });
    GSProducts.save(list);
    localStorage.setItem(GS_CONFIG.keys.seeded, "1");
  },

  /* ปุ่มมุมขวาบน — เปลี่ยนตามสถานะล็อกอิน (เหมือนเว็บต้นแบบ) */
  renderHeader() {
    const u = GSAuth.currentUser();
    const box = document.getElementById("headerActions");
    if (u) {
      box.innerHTML =
        '<a class="btn btn-outline btn-sm" href="#/payment">ชำระเงิน</a>' +
        '<a class="btn btn-primary btn-sm" href="#/profile">' + GSUI.escapeHtml(u.username) + '</a>';
    } else {
      box.innerHTML =
        '<a class="btn btn-outline btn-sm" href="#/login">เข้าสู่ระบบ</a>' +
        '<a class="btn btn-primary btn-sm" href="#/register">สมัครสมาชิก</a>';
    }
    GSMobile.render();
  },

  /* ไฮไลต์เมนูของหน้าปัจจุบัน */
  syncNav(name) {
    document.querySelectorAll("[data-nav], [data-bnav]").forEach(function (a) {
      const key = a.getAttribute("data-nav") || a.getAttribute("data-bnav");
      a.classList.toggle("active", key === name);
    });
  },

  /* วาดส่วนหัว + หน้าปัจจุบันใหม่ทั้งหมด (ใช้หลังล็อกอิน/ออกจากระบบ) */
  refresh() {
    this.renderHeader();
    GSRouter.render();
  }
};

document.addEventListener("DOMContentLoaded", function () {
  GSMain.init();
});
