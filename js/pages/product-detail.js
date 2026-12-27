/* ============================================================
   GameShop — pages/product-detail.js
   หน้ารายละเอียดสินค้า + กดถูกใจ + เลือกจำนวน + ซื้อสินค้า
   ============================================================ */
"use strict";

GSRouter.register("product", {
  title: "รายละเอียดสินค้า",
  render(app, param) {
    const p = param ? GSProducts.byId(param) : null;
    if (!p) {
      app.innerHTML =
        '<section class="section"><div class="empty-state">' +
        '<div class="big">!</div><div>ไม่พบสินค้านี้ (อาจถูกลบไปแล้ว)</div>' +
        '<p><a class="btn btn-primary btn-sm" href="#/catalog">กลับไปหน้าสินค้า</a></p>' +
        '</div></section>';
      return;
    }

    const liked = GSLikes.isLiked(p.id);
    const onSale = GSProducts.isOnSale(p);
    const catName = GSProducts.categoryName(p.category);

    app.innerHTML =
      '<section class="section" style="padding-top:20px;">' +
        '<p style="font-size:13.5px;margin:0 0 14px;"><a href="#/home">หน้าแรก</a> › ' +
          '<a href="#/catalog">สินค้า</a> › ' +
          '<a href="#/catalog/' + p.category + '">' + GSUI.escapeHtml(catName) + '</a></p>' +
        '<div class="detail-layout">' +
          '<div class="detail-thumb" style="background:linear-gradient(135deg,' + p.color + ',' + p.color + 'cc)">' +
            GSUI.escapeHtml(GSProducts.thumbInitial(p.title)) +
          '</div>' +
          '<div class="detail-info">' +
            '<h1>' + GSUI.escapeHtml(p.title) + '</h1>' +
            '<div>' +
              '<span class="badge badge-purple">' + GSUI.escapeHtml(catName) + '</span> ' +
              (onSale ? '<span class="badge badge-green">กำลังขาย</span>' : '<span class="badge badge-red">หมดสต็อก</span>') +
            '</div>' +
            '<div class="detail-price">' + GSUI.formatPrice(p.price) + '</div>' +
            '<div class="text-muted" style="font-size:14px;">ขายโดย <b>' + GSUI.escapeHtml(p.sellerName) + '</b> · ขายไปแล้ว ' +
              (p.sold || 0) + ' ชิ้น · ลงขายเมื่อ ' + GSUI.timeAgo(p.createdAt) + '</div>' +
            '<div class="detail-desc">' + GSUI.escapeHtml(p.desc || "ไม่มีรายละเอียดสินค้า") + '</div>' +
            '<div class="detail-actions">' +
              '<input type="number" class="qty-input" id="buyQty" min="1" max="' + p.stock + '" value="1">' +
              '<button class="btn btn-primary" id="buyBtn" ' + (onSale ? "" : "disabled") + '>ซื้อสินค้า</button>' +
              '<button class="like-btn big ' + (liked ? "liked" : "") + '" data-like-id="' + p.id + '" id="detailLikeBtn">' +
                GSUI.icon("heart") + ' ถูกใจ <span class="like-count">' + (p.likes || 0) + '</span>' +
              '</button>' +
            '</div>' +
            '<p class="text-muted" style="font-size:13px;margin-top:14px;">คงเหลือ ' + p.stock + ' ชิ้น · ผู้ขายรับค่าคอม 100% จากทุกยอดขาย</p>' +
          '</div>' +
        '</div>' +
      '</section>';

    /* ปุ่มถูกใจหน้ารายละเอียด — ให้ data-like-id จัดการเอง + ให้ GSLikes.toggle ผูก */
    document.getElementById("detailLikeBtn").addEventListener("click", function () {
      GSLikes.toggle(p.id);
    });

    /* ซื้อสินค้า → ต้องล็อกอินก่อน แล้วไปหน้าชำระเงิน */
    document.getElementById("buyBtn").addEventListener("click", function () {
      const u = GSAuth.currentUser();
      if (!u) {
        GSUI.toast("กรุณาเข้าสู่ระบบก่อนซื้อสินค้า", "error");
        GSRouter.navigate("login");
        return;
      }
      const qty = Math.max(1, Math.min(p.stock, Number(document.getElementById("buyQty").value) || 1));
      const order = GSOrders.create(p, qty);
      GSUI.toast("เพิ่มคำสั่งซื้อแล้ว ไปหน้าชำระเงิน", "success");
      GSRouter.navigate("payment");
    });
  }
});
