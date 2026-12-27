/* ============================================================
   GameShop — pages/user-pages.js
   หน้าโปรไฟล์ของฉัน + หน้ารายการถูกใจ
   ============================================================ */
"use strict";

/* ---------- หน้ารายการถูกใจ ---------- */
GSRouter.register("likes", {
  title: "รายการถูกใจ",
  render(app) {
    const ids = GSLikes.likedProductIds();
    const list = ids.map(function (pid) { return GSProducts.byId(pid); }).filter(Boolean);

    app.innerHTML =
      '<section class="section">' +
        '<h1 class="page-title">รายการถูกใจ</h1>' +
        '<p class="page-sub">สินค้าที่คุณกดถูกใจไว้</p>' +
        '<div id="likesGrid">' +
          (list.length
            ? '<div class="grid-products">' + list.map(function (p) { return GSProducts.cardHtml(p); }).join("") + '</div>'
            : '<div class="empty-state"><div class="big">♥</div><div>ยังไม่มีรายการถูกใจ กดหัวใจบนสินค้าที่ชอบได้เลย</div>' +
              '<p><a class="btn btn-primary btn-sm" href="#/catalog">เลือกดูสินค้า</a></p></div>') +
        '</div>' +
      '</section>';
  }
});

/* ---------- หน้าโปรไฟล์ ---------- */
GSRouter.register("profile", {
  title: "โปรไฟล์",
  render(app) {
    const u = GSAuth.currentUser();

    /* ยังไม่ล็อกอิน → พาไปหน้าเข้าสู่ระบบ */
    if (!u) { GSRouter.navigate("login"); return; }

    const myOrders = GSOrders.byBuyer(u.id);
    const paid = myOrders.filter(function (o) { return o.status === "paid"; });
    const spent = paid.reduce(function (s, o) { return s + o.total; }, 0);
    const likeCount = GSLikes.likedProductIds().length;

    app.innerHTML =
      '<section class="section">' +
        '<h1 class="page-title">โปรไฟล์ของฉัน</h1>' +
        '<p class="page-sub">ข้อมูลบัญชีและประวัติการใช้งาน</p>' +

        '<div class="dash-grid">' +
          '<div class="dash-card"><div class="dash-num">' + myOrders.length + '</div><div class="dash-label">คำสั่งซื้อทั้งหมด</div></div>' +
          '<div class="dash-card"><div class="dash-num">' + GSUI.formatPrice(spent) + '</div><div class="dash-label">ยอดที่ใช้จ่าย</div></div>' +
          '<div class="dash-card"><div class="dash-num">' + likeCount + '</div><div class="dash-label">สินค้าที่ถูกใจ</div></div>' +
        '</div>' +

        '<div class="panel">' +
          '<h3>ข้อมูลบัญชี</h3>' +
          '<div class="item-row">' +
            '<div class="item-thumb" style="background:linear-gradient(135deg,#8b5cf6,#6d28d9)">' + GSUI.escapeHtml(u.username.charAt(0).toUpperCase()) + '</div>' +
            '<div class="item-main">' +
              '<div class="t">' + GSUI.escapeHtml(u.username) + (u.isSeller ? ' <span class="badge badge-purple">ผู้ขาย</span>' : "") + '</div>' +
              '<div class="m">' + GSUI.escapeHtml(u.email) + (u.isSeller ? " · ร้าน: " + GSUI.escapeHtml(u.storeName || "") : "") + '</div>' +
            '</div>' +
            '<div class="item-actions">' +
              (u.isSeller
                ? '<a class="btn btn-primary btn-sm" href="#/seller">จัดการร้าน</a>'
                : '<a class="btn btn-primary btn-sm" href="#/seller">เปิดร้านขายสินค้า</a>') +
              '<button class="btn btn-danger btn-sm" id="logoutBtn">ออกจากระบบ</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="panel">' +
          '<h3>คำสั่งซื้อของฉัน</h3>' +
          (myOrders.length
            ? '<div class="table-wrap"><table class="gs-table">' +
              '<thead><tr><th>สินค้า</th><th>จำนวน</th><th>ยอดรวม</th><th>สถานะ</th><th>เมื่อ</th></tr></thead><tbody>' +
              myOrders.map(function (o) {
                return '<tr><td>' + GSUI.escapeHtml(o.title) + '</td><td>' + o.qty + '</td>' +
                  '<td>' + GSUI.formatPrice(o.total) + '</td><td>' + GSOrders.statusBadge(o.status) + '</td>' +
                  '<td>' + GSUI.timeAgo(o.createdAt) + '</td></tr>';
              }).join("") +
              '</tbody></table></div>'
            : '<p class="text-muted">ยังไม่มีประวัติคำสั่งซื้อ</p>') +
        '</div>' +
      '</section>';

    document.getElementById("logoutBtn").addEventListener("click", function () {
      GSAuth.logout();
      GSUI.toast("ออกจากระบบแล้ว", "success");
      GSMain.refresh();
      GSRouter.navigate("home");
    });
  }
});
