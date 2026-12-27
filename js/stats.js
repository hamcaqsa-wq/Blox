/* ============================================================
   GameShop — stats.js
   สถิติหน้าแรก: สินค้าที่ขึ้นทั้งหมด / สินค้าที่ถูกใจ / สินค้าที่กำลังขาย
   พร้อมเอฟเฟกต์ตัวเลขวิ่ง (count up)
   ============================================================ */
"use strict";

const GSStats = {
  counts() {
    const products = GSProducts.all().filter(function (p) { return p.status !== "removed"; });
    let likes = 0;
    products.forEach(function (p) { likes += p.likes || 0; });
    return {
      total: products.length,
      likes: likes,
      onSale: products.filter(function (p) { return p.status === "selling" && p.stock > 0; }).length
    };
  },

  /* วาดการ์ดสถิติ 3 ใบลงใน container แล้วเล่นตัวเลขวิ่ง */
  render(container) {
    if (!container) return;
    const c = this.counts();
    const items = [
      { cls: "stat-total", val: c.total,   label: "สินค้าที่ขึ้นทั้งหมด" },
      { cls: "stat-likes", val: c.likes,   label: "สินค้าที่ถูกใจ" },
      { cls: "stat-onsale", val: c.onSale, label: "สินค้าที่กำลังขาย" }
    ];
    container.innerHTML = items.map(function (it) {
      return '<div class="stat-card">' +
        '<div class="stat-num ' + it.cls + '" data-target="' + it.val + '">0</div>' +
        '<div class="stat-label">' + it.label + '</div>' +
      '</div>';
    }).join("");

    /* ตัวเลขวิ่งประมาณ 0.7 วินาที */
    const DURATION = 700;
    container.querySelectorAll(".stat-num").forEach(function (el) {
      const target = Number(el.getAttribute("data-target")) || 0;
      const start = performance.now();
      function tick(now) {
        const t = Math.min(1, (now - start) / DURATION);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(target * eased).toLocaleString("th-TH");
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }
};
