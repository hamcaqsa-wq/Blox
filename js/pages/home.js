/* ============================================================
   GameShop — pages/home.js
   หน้าแรก: แบนเนอร์สมัครผู้ขาย + การ์ดสถิติ + สินค้าแนะนำ + หมวดหมู่
   ============================================================ */
"use strict";

GSRouter.register("home", {
  title: "หน้าแรก",
  render(app) {
    const featured = GSProducts.search("")
      .sort(function (a, b) { return (b.likes || 0) - (a.likes || 0); })
      .slice(0, GS_CONFIG.featuredCount);

    app.innerHTML =
      /* แบนเนอร์สมัครผู้ขาย (ตามต้นแบบ) */
      '<section class="hero">' +
        '<div class="hero-inner">' +
          '<h1>GameShop</h1>' +
          '<p>สมัครเป็นผู้ขายวันนี้ โปรโมทสินค้าฟรี รับค่าคอมมิชชัน 100% ทุกยอดขาย ไม่มีค่าธรรมเนียมแอบแฝง</p>' +
          '<div class="hero-actions">' +
            '<a class="btn btn-primary" href="#/seller">เข้าสู่ระบบผู้ขาย</a>' +
            '<a class="btn btn-ghost" href="#/register">สมัครสมาชิกฟรี</a>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* การ์ดสถิติ 3 ใบ (ตามต้นแบบ) */
      '<section class="section">' +
        '<div class="stat-row" id="homeStats"></div>' +
      '</section>' +

      /* สินค้าแนะนำ */
      '<section class="section">' +
        '<div class="section-head">' +
          '<h2>สินค้าแนะนำ</h2>' +
          '<a class="see-all" href="#/catalog">ดูสินค้าทั้งหมด ›</a>' +
        '</div>' +
        '<div class="grid-products">' + featured.map(function (p) { return GSProducts.cardHtml(p); }).join("") + '</div>' +
      '</section>' +

      /* หมวดหมู่ */
      '<section class="section">' +
        '<div class="section-head"><h2>หมวดหมู่สินค้า</h2></div>' +
        '<div class="cat-grid">' +
          GS_CONFIG.categories.map(function (c) {
            const n = GSProducts.search("", c.id).length;
            return '<a class="cat-card" href="#/catalog/' + c.id + '">' + GSUI.escapeHtml(c.name) +
              '<small>' + GSUI.escapeHtml(c.desc) + " · " + n + ' รายการ</small></a>';
          }).join("") +
        '</div>' +
      '</section>';

    GSStats.render(document.getElementById("homeStats"));
  }
});
