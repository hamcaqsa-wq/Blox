/* ============================================================
   GameShop — pages/seller.js
   หน้าผู้ขาย: เข้าสู่ระบบผู้ขาย → เปิดร้าน → แดชบอร์ดจัดการสินค้า
   ============================================================ */
"use strict";

GSRouter.register("seller", {
  title: "ผู้ขาย",
  render(app) {
    const u = GSAuth.currentUser();

    /* 1) ยังไม่ล็อกอิน → เข้าสู่ระบบผู้ขาย */
    if (!u) { SellerPages.renderLogin(app); return; }

    /* 2) ล็อกอินแล้วแต่ยังไม่ใช่ผู้ขาย → เปิดร้านฟรี */
    if (!u.isSeller) { SellerPages.renderOpenStore(app, u); return; }

    /* 3) ผู้ขาย → แดชบอร์ด */
    SellerPages.renderDashboard(app, u);
  }
});

const SellerPages = {

  /* ---------- เข้าสู่ระบบผู้ขาย ---------- */
  renderLogin(app) {
    app.innerHTML =
      '<section class="section" style="padding-top:36px;">' +
        '<form class="form-card" id="sellerLoginForm" novalidate>' +
          '<h1 class="form-title">เข้าสู่ระบบผู้ขาย</h1>' +
          '<p class="form-sub">ล็อกอินด้วยบัญชี GameShop ของคุณ เพื่อจัดการร้านและรับค่าคอม 100%</p>' +
          '<div class="form-field" data-field="name">' +
            '<label for="sellerName">ชื่อผู้ใช้หรืออีเมล</label>' +
            '<input type="text" id="sellerName" placeholder="ชื่อผู้ใช้ของคุณ">' +
            '<div class="field-error"></div>' +
          '</div>' +
          '<div class="form-field" data-field="password">' +
            '<label for="sellerPass">รหัสผ่าน</label>' +
            '<input type="password" id="sellerPass" placeholder="รหัสผ่านของคุณ">' +
            '<div class="field-error"></div>' +
          '</div>' +
          '<button type="submit" class="btn btn-primary form-full-btn">เข้าสู่ระบบผู้ขาย</button>' +
          '<p class="form-alt">ยังไม่มีบัญชี? <a href="#/register">สมัครสมาชิกฟรี</a> แล้วเปิดร้านได้เลย</p>' +
        '</form>' +
      '</section>';

    const form = document.getElementById("sellerLoginForm");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const res = GSAuth.login(
        document.getElementById("sellerName").value.trim(),
        document.getElementById("sellerPass").value
      );
      if (res.ok) {
        GSUI.toast("เข้าสู่ระบบสำเร็จ", "success");
        GSMain.refresh();
      } else {
        gsShowFieldErrors(form, { name: res.error });
      }
    });
  },

  /* ---------- เปิดร้าน (สมัครเป็นผู้ขาย) ---------- */
  renderOpenStore(app, u) {
    app.innerHTML =
      '<section class="section" style="padding-top:36px;">' +
        '<form class="form-card" id="openStoreForm" novalidate>' +
          '<h1 class="form-title">เปิดร้านขายสินค้า</h1>' +
          '<p class="form-sub">บัญชี <b>' + GSUI.escapeHtml(u.username) + '</b> พร้อมเปิดร้านแล้ว — โปรโมทฟรี ค่าคอม 100%</p>' +
          '<div class="form-field" data-field="store">' +
            '<label for="storeName">ชื่อร้าน</label>' +
            '<input type="text" id="storeName" placeholder="เช่น ' + GSUI.escapeHtml(u.username) + ' Game Store">' +
            '<div class="field-error"></div>' +
          '</div>' +
          '<button type="submit" class="btn btn-primary form-full-btn">เปิดร้านเลย</button>' +
        '</form>' +
      '</section>';

    document.getElementById("openStoreForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("storeName").value.trim();
      if (!name) { gsShowFieldErrors(this, { store: "กรุณาตั้งชื่อร้าน" }); return; }
      const res = GSAuth.becomeSeller(name);
      if (res.ok) {
        GSUI.toast("เปิดร้านสำเร็จ! ยินดีต้อนรับผู้ขายใหม่", "success");
        GSMain.refresh();
      }
    });
  },

  /* ---------- แดชบอร์ดผู้ขาย ---------- */
  renderDashboard(app, u) {
    const myProducts = GSProducts.bySeller(u.id);
    const myOrders = GSOrders.bySeller(u.id);
    const paid = myOrders.filter(function (o) { return o.status === "paid"; });
    const revenue = paid.reduce(function (s, o) { return s + o.total; }, 0);
    const waiting = myOrders.filter(function (o) { return o.status === "waiting_payment"; }).length;

    app.innerHTML =
      '<section class="section">' +
        '<h1 class="page-title">ร้าน ' + GSUI.escapeHtml(u.storeName) + '</h1>' +
        '<p class="page-sub">จัดการสินค้าและรายได้ของคุณ — รับค่าคอม ' + GS_CONFIG.commissionRate + '% ทุกยอดขาย</p>' +

        '<div class="dash-grid">' +
          '<div class="dash-card"><div class="dash-num">' + myProducts.length + '</div><div class="dash-label">สินค้าของฉัน</div></div>' +
          '<div class="dash-card"><div class="dash-num">' + GSUI.formatPrice(revenue) + '</div><div class="dash-label">ยอดขายที่ได้รับ (คอม 100%)</div></div>' +
          '<div class="dash-card"><div class="dash-num">' + waiting + '</div><div class="dash-label">คำสั่งซื้อรอชำระเงิน</div></div>' +
        '</div>' +

        '<div class="panel">' +
          '<div class="panel-head">' +
            '<h3>เพิ่มสินค้าใหม่</h3>' +
            '<button class="btn btn-primary btn-sm" id="toggleAddForm">เปิด/ปิดฟอร์ม</button>' +
          '</div>' +
          '<form id="addProductForm" novalidate>' +
            '<div class="form-row">' +
              '<div class="form-field" data-field="title">' +
                '<label for="pTitle">ชื่อสินค้า</label>' +
                '<input type="text" id="pTitle" placeholder="เช่น Robux 1,000">' +
                '<div class="field-error"></div>' +
              '</div>' +
              '<div class="form-field">' +
                '<label for="pCategory">หมวดหมู่</label>' +
                '<select id="pCategory">' +
                  GS_CONFIG.categories.map(function (c) {
                    return '<option value="' + c.id + '">' + GSUI.escapeHtml(c.name) + '</option>';
                  }).join("") +
                '</select>' +
              '</div>' +
            '</div>' +
            '<div class="form-row">' +
              '<div class="form-field" data-field="price">' +
                '<label for="pPrice">ราคา (บาท)</label>' +
                '<input type="number" id="pPrice" min="0" placeholder="เช่น 259">' +
                '<div class="field-error"></div>' +
              '</div>' +
              '<div class="form-field">' +
                '<label for="pStock">จำนวนสต็อก</label>' +
                '<input type="number" id="pStock" min="1" value="1">' +
              '</div>' +
            '</div>' +
            '<div class="form-field">' +
              '<label for="pDesc">รายละเอียดสินค้า</label>' +
              '<textarea id="pDesc" placeholder="บอกรายละเอียด วิธีส่งของ เวลาให้บริการ ฯลฯ"></textarea>' +
            '</div>' +
            '<button type="submit" class="btn btn-primary">เพิ่มสินค้า</button>' +
          '</form>' +
        '</div>' +

        '<div class="panel">' +
          '<h3>สินค้าของฉัน</h3>' +
          '<div id="myProductList">' +
            (myProducts.length ? myProducts.map(SellerPages.productRow).join("")
              : '<p class="text-muted">ยังไม่มีสินค้า เพิ่มสินค้าแรกของคุณด้านบนเลย</p>') +
          '</div>' +
        '</div>' +

        '<div class="panel">' +
          '<h3>คำสั่งซื้อของร้าน</h3>' +
          '<div class="table-wrap">' +
          (myOrders.length ?
            '<table class="gs-table"><thead><tr><th>สินค้า</th><th>ผู้ซื้อ</th><th>จำนวน</th><th>ยอดรวม</th><th>สถานะ</th><th>เมื่อ</th></tr></thead><tbody>' +
            myOrders.map(function (o) {
              return '<tr><td>' + GSUI.escapeHtml(o.title) + '</td><td>' + GSUI.escapeHtml(o.buyerName) + '</td>' +
                '<td>' + o.qty + '</td><td>' + GSUI.formatPrice(o.total) + '</td>' +
                '<td>' + GSOrders.statusBadge(o.status) + '</td><td>' + GSUI.timeAgo(o.createdAt) + '</td></tr>';
            }).join("") +
            '</tbody></table>'
            : '<p class="text-muted">ยังไม่มีคำสั่งซื้อเข้าร้าน</p>') +
          '</div>' +
        '</div>' +
      '</section>';

    /* ฟอร์มเพิ่มสินค้า */
    document.getElementById("toggleAddForm").addEventListener("click", function () {
      const f = document.getElementById("addProductForm");
      f.style.display = f.style.display === "none" ? "" : "none";
    });

    document.getElementById("addProductForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const title = document.getElementById("pTitle").value.trim();
      const price = Number(document.getElementById("pPrice").value);
      const errors = {};
      if (!title) errors.title = "กรุณากรอกชื่อสินค้า";
      if (!price || price <= 0) errors.price = "กรุณาใส่ราคามากกว่า 0";
      if (Object.keys(errors).length) { gsShowFieldErrors(this, errors); return; }

      GSProducts.add({
        title: title,
        category: document.getElementById("pCategory").value,
        price: price,
        stock: Number(document.getElementById("pStock").value) || 1,
        desc: document.getElementById("pDesc").value.trim(),
        sellerId: u.id,
        sellerName: u.storeName
      });
      GSUI.toast("เพิ่มสินค้าใหม่แล้ว", "success");
      GSRouter.render();
    });
  },

  /* แถวสินค้าของผู้ขาย พร้อมปุ่มจัดการ */
  productRow(p) {
    const statusBadge = p.status === "selling"
      ? (p.stock > 0 ? '<span class="badge badge-green">กำลังขาย</span>' : '<span class="badge badge-red">หมดสต็อก</span>')
      : '<span class="badge badge-gray">ปิดขาย</span>';
    return '<div class="item-row">' +
      '<div class="item-thumb" style="background:' + p.color + '">' + GSUI.escapeHtml(GSProducts.thumbInitial(p.title)) + '</div>' +
      '<div class="item-main">' +
        '<div class="t">' + GSUI.escapeHtml(p.title) + '</div>' +
        '<div class="m">' + GSUI.formatPrice(p.price) + ' · สต็อก ' + p.stock + ' · ถูกใจ ' + (p.likes || 0) + ' · ขายไป ' + (p.sold || 0) + ' ' + statusBadge + '</div>' +
      '</div>' +
      '<div class="item-actions">' +
        '<button class="btn btn-gray btn-sm" onclick="SellerPages.toggleSell(\'' + p.id + '\')">' + (p.status === "selling" ? "พักขาย" : "เปิดขาย") + '</button>' +
        '<button class="btn btn-danger btn-sm" onclick="SellerPages.removeProduct(\'' + p.id + '\')">ลบ</button>' +
      '</div>' +
    '</div>';
  },

  toggleSell(pid) {
    const p = GSProducts.byId(pid);
    if (!p) return;
    GSProducts.update(pid, { status: p.status === "selling" ? "paused" : "selling" });
    GSUI.toast(p.status === "selling" ? "พักขายแล้ว" : "เปิดขายแล้ว", "success");
    GSRouter.render();
  },

  async removeProduct(pid) {
    const p = GSProducts.byId(pid);
    if (!p) return;
    const ok = await GSUI.confirm("ลบสินค้า", "ต้องการลบ \u201C" + p.title + "\u201D ออกจากร้านใช่ไหม?");
    if (!ok) return;
    GSProducts.remove(pid);
    GSUI.toast("ลบสินค้าแล้ว", "success");
    GSRouter.render();
  }
};
