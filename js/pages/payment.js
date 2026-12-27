/* ============================================================
   GameShop — pages/payment.js
   หน้าชำระเงิน: รายการที่รอชำระ → เลือกวิธีชำระ → ยืนยัน
   พร้อมประวัติที่ชำระแล้ว
   ============================================================ */
"use strict";

GSRouter.register("payment", {
  title: "ชำระเงิน",
  render(app) {
    const u = GSAuth.currentUser();

    /* ยังไม่ล็อกอิน → เข้าสู่ระบบก่อน */
    if (!u) { GSRouter.navigate("login"); return; }

    const unpaid = GSOrders.unpaidByBuyer(u.id);
    const paid = GSOrders.byBuyer(u.id).filter(function (o) { return o.status === "paid"; });
    const selectedMethod = paymentState.method;

    const methodHtml = GS_CONFIG.paymentMethods.map(function (m, i) {
      return '<div class="pay-method ' + (m.id === selectedMethod ? "selected" : "") + '" data-method="' + m.id + '">' +
        GSUI.escapeHtml(m.name) + '</div>';
    }).join("");

    const unpaidHtml = unpaid.length ? unpaid.map(function (o) {
      return '<div class="pay-box">' +
        '<div class="item-row" style="border:none;padding-top:0;">' +
          '<div class="item-thumb" style="background:' + o.color + '">' + GSUI.escapeHtml(o.title.charAt(0).toUpperCase()) + '</div>' +
          '<div class="item-main">' +
            '<div class="t">' + GSUI.escapeHtml(o.title) + ' × ' + o.qty + '</div>' +
            '<div class="m">ขายโดย ' + GSUI.escapeHtml(o.sellerName) + ' · ออเดอร์ ' + o.id + '</div>' +
          '</div>' +
          '<div style="font-weight:800;color:var(--gs-purple-dark);font-size:18px;">' + GSUI.formatPrice(o.total) + '</div>' +
        '</div>' +
        '<div class="pay-methods">' + methodHtml + '</div>' +
        '<div class="pay-info" id="methodDetail-' + o.id + '">' + GSUI.escapeHtml(GS_CONFIG.paymentMethods.find(function (m) { return m.id === selectedMethod; }).detail) + '</div>' +
        '<div class="qr-box">PromptPay QR<br>(ตัวอย่างเดโม)</div>' +
        '<button class="btn btn-primary form-full-btn" onclick="PaymentPages.pay(\'' + o.id + '\')">ยืนยันชำระเงิน ' + GSUI.formatPrice(o.total) + '</button> ' +
        '<button class="btn btn-gray btn-sm" style="margin-top:10px;" onclick="PaymentPages.cancel(\'' + o.id + '\')">ยกเลิกออเดอร์นี้</button>' +
      '</div>';
    }).join("")
    : '<div class="empty-state"><div class="big">✓</div><div>ไม่มีรายการที่ต้องชำระเงิน</div>' +
      '<p><a class="btn btn-primary btn-sm" href="#/catalog">ไปเลือกซื้อสินค้า</a></p></div>';

    const paidHtml = paid.length
      ? '<div class="table-wrap"><table class="gs-table">' +
        '<thead><tr><th>ออเดอร์</th><th>สินค้า</th><th>ยอด</th><th>วิธีชำระ</th><th>สถานะ</th><th>เมื่อ</th></tr></thead><tbody>' +
        paid.map(function (o) {
          const m = GS_CONFIG.paymentMethods.find(function (x) { return x.id === o.method; });
          return '<tr><td style="font-size:12px;">' + o.id + '</td><td>' + GSUI.escapeHtml(o.title) + '</td>' +
            '<td>' + GSUI.formatPrice(o.total) + '</td><td>' + (m ? GSUI.escapeHtml(m.name) : "-") + '</td>' +
            '<td>' + GSOrders.statusBadge(o.status) + '</td><td>' + GSUI.timeAgo(o.paidAt || o.createdAt) + '</td></tr>';
        }).join("") + '</tbody></table></div>'
      : '<p class="text-muted">ยังไม่มีประวัติชำระเงิน</p>';

    app.innerHTML =
      '<section class="section">' +
        '<h1 class="page-title">ชำระเงิน</h1>' +
        '<p class="page-sub">รายการที่รอชำระของ <b>' + GSUI.escapeHtml(u.username) + '</b></p>' +
        unpaidHtml +
        '<div class="panel"><h3>ประวัติที่ชำระแล้ว</h3>' + paidHtml + '</div>' +
      '</section>';

    /* เลือกวิธีชำระเงิน */
    document.querySelectorAll(".pay-method").forEach(function (el) {
      el.addEventListener("click", function () {
        paymentState.method = el.getAttribute("data-method");
        GSRouter.render();
      });
    });
  }
});

/* จำวิธีชำระเงินที่เลือกไว้ */
const paymentState = { method: "promptpay" };

const PaymentPages = {
  pay(orderId) {
    const o = GSOrders.markPaid(orderId, paymentState.method);
    if (o) {
      GSUI.toast("ชำระเงินสำเร็จ! ขอบคุณที่ใช้ GameShop", "success");
      GSRouter.render();
    }
  },

  async cancel(orderId) {
    const ok = await GSUI.confirm("ยกเลิกออเดอร์", "ต้องการยกเลิกคำสั่งซื้อนี้ใช่ไหม?");
    if (!ok) return;
    GSOrders.cancel(orderId);
    GSUI.toast("ยกเลิกออเดอร์แล้ว");
    GSRouter.render();
  }
};
