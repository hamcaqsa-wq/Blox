/* ============================================================
   GameShop — pages/catalog.js
   หน้าสินค้าทั้งหมด: ค้นหา + กรองหมวดหมู่ (พารามิเตอร์ใน hash)
   ============================================================ */
"use strict";

GSRouter.register("catalog", {
  title: "สินค้า",
  render(app, param) {
    const cat = param || "";
    const q = GSUI.escapeHtml(catalogState.query || "");

    const chips = '<a class="chip ' + (!cat ? "active" : "") + '" href="#/catalog">ทั้งหมด</a>' +
      GS_CONFIG.categories.map(function (c) {
        return '<a class="chip ' + (cat === c.id ? "active" : "") + '" href="#/catalog/' + c.id + '">' +
          GSUI.escapeHtml(c.name) + '</a>';
      }).join("");

    app.innerHTML =
      '<section class="section">' +
        '<h1 class="page-title">สินค้าทั้งหมด</h1>' +
        '<p class="page-sub">ค้นหาของเกมที่ต้องการจากผู้ขายทั่วไทย</p>' +
        '<div class="search-bar">' +
          '<input type="text" id="catalogSearch" placeholder="ค้นหาสินค้า เช่น Robux, สกิน, บัญชีเกม..." value="' + q + '">' +
          '<button class="btn btn-primary" id="catalogSearchBtn">ค้นหา</button>' +
        '</div>' +
        '<div class="chips">' + chips + '</div>' +
        '<div id="catalogGrid"></div>' +
      '</section>';

    renderCatalogGrid(cat);

    const input = document.getElementById("catalogSearch");
    document.getElementById("catalogSearchBtn").addEventListener("click", function () {
      catalogState.query = input.value;
      renderCatalogGrid(cat);
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        catalogState.query = input.value;
        renderCatalogGrid(cat);
      }
    });
  }
});

/* เก็บคำค้นชั่วคราวระหว่างเปลี่ยนหน้า */
const catalogState = { query: "" };

function renderCatalogGrid(cat) {
  const grid = document.getElementById("catalogGrid");
  const list = GSProducts.search(catalogState.query, cat);
  if (!list.length) {
    grid.innerHTML =
      '<div class="empty-state">' +
        '<div class="big">404</div>' +
        '<div>ไม่พบสินค้าที่ค้นหา ลองใช้คำอื่นดูนะ</div>' +
      '</div>';
    return;
  }
  grid.innerHTML =
    '<p class="text-muted" style="font-size:13.5px;margin:0 0 12px;">พบ ' + list.length + ' รายการ</p>' +
    '<div class="grid-products">' + list.map(function (p) { return GSProducts.cardHtml(p); }).join("") + '</div>';
}
