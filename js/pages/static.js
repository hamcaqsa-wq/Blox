/* ============================================================
   GameShop — pages/static.js
   หน้าเนื้อหาคงที่: เกี่ยวกับเรา / ติดต่อเรา / เงื่อนไขการใช้งาน
   ============================================================ */
"use strict";

/* ---------- เกี่ยวกับเรา ---------- */
GSRouter.register("about", {
  title: "เกี่ยวกับ",
  render(app) {
    app.innerHTML =
      '<section class="section">' +
        '<h1 class="page-title">เกี่ยวกับ GameShop</h1>' +
        '<p class="page-sub">ตลาดซื้อขายของเกมสำหรับคนรักเกมโดยเฉพาะ</p>' +
        '<div class="panel">' +
          '<h3>เราคือใคร</h3>' +
          '<p class="text-muted" style="line-height:1.9;">GameShop คือตลาดซื้อขายไอเทมเกม บัญชีเกม บัตรกำนัน และบริการเติมเกม ' +
          'ที่เปิดให้ทุกคนมาเป็นผู้ขายได้ฟรี ไม่มีค่าสมัคร ไม่มีค่ารายเดือน ผู้ขายรับค่าคอมมิชชันเต็ม ' +
          GS_CONFIG.commissionRate + '% จากทุกยอดขาย เราเชื่อว่ารายได้ของผู้ขายควรเป็นของผู้ขายเต็ม ๆ</p>' +
        '</div>' +
        '<div class="panel">' +
          '<h3>ทำไมต้อง GameShop</h3>' +
          '<div class="item-row"><div class="item-main"><div class="t">โปรโมทสินค้าฟรี</div><div class="m">สินค้าทุกชิ้นถูกแสดงในหน้าแรกและหน้าสินค้าโดยไม่เสียค่าโฆษณา</div></div></div>' +
          '<div class="item-row"><div class="item-main"><div class="t">ค่าคอม 100%</div><div class="m">ไม่หักค่าธรรมเนียมแฝง ผู้ขายได้เงินเต็มจำนวน</div></div></div>' +
          '<div class="item-row"><div class="item-main"><div class="t">ใช้งานง่ายทั้งคอมและมือถือ</div><div class="m">เว็บออกแบบมาให้เปิดร้านและซื้อของได้จากมือถือโดยตรง</div></div></div>' +
          '<div class="item-row"><div class="item-main"><div class="t">ชำระเงินหลายช่องทาง</div><div class="m">พร้อมเพย์ โอนธนาคาร และวอลเล็ต</div></div></div>' +
        '</div>' +
        '<div class="panel">' +
          '<h3>สถิติปัจจุบัน</h3>' +
          '<div class="dash-grid" id="aboutStats"></div>' +
        '</div>' +
      '</section>';
    GSStats.render(document.getElementById("aboutStats"));
  }
});

/* ---------- ติดต่อเรา ---------- */
GSRouter.register("contact", {
  title: "ติดต่อ",
  render(app) {
    app.innerHTML =
      '<section class="section">' +
        '<h1 class="page-title">ติดต่อเรา</h1>' +
        '<p class="page-sub">มีปัญหาหรือข้อสงสัย? ทีมงานพร้อมช่วยเหลือ</p>' +
        '<div class="detail-layout">' +
          '<div class="panel" style="margin:0;">' +
            '<h3>ช่องทางติดต่อ</h3>' +
            '<div class="item-row"><div class="item-main"><div class="t">อีเมล</div><div class="m">support@gameshop.example</div></div></div>' +
            '<div class="item-row"><div class="item-main"><div class="t">แชทสด</div><div class="m">ทุกวัน 09:00 - 22:00 น.</div></div></div>' +
            '<div class="item-row"><div class="item-main"><div class="t">เว็บไซต์</div><div class="m">gameshop.example</div></div></div>' +
          '</div>' +
          '<div class="panel" style="margin:0;">' +
            '<h3>ส่งข้อความถึงเรา</h3>' +
            '<form id="contactForm" novalidate>' +
              '<div class="form-field" data-field="cname">' +
                '<label for="contactName">ชื่อของคุณ</label>' +
                '<input type="text" id="contactName" placeholder="ชื่อ-นามสกุล">' +
                '<div class="field-error"></div>' +
              '</div>' +
              '<div class="form-field" data-field="cmsg">' +
                '<label for="contactMsg">ข้อความ</label>' +
                '<textarea id="contactMsg" placeholder="พิมพ์ข้อความที่ต้องการส่ง..."></textarea>' +
                '<div class="field-error"></div>' +
              '</div>' +
              '<button type="submit" class="btn btn-primary">ส่งข้อความ</button>' +
            '</form>' +
          '</div>' +
        '</div>' +
      '</section>';

    document.getElementById("contactForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("contactName").value.trim();
      const msg = document.getElementById("contactMsg").value.trim();
      const errors = {};
      if (!name) errors.cname = "กรุณากรอกชื่อของคุณ";
      if (!msg) errors.cmsg = "กรุณาพิมพ์ข้อความ";
      if (Object.keys(errors).length) { gsShowFieldErrors(this, errors); return; }
      this.reset();
      GSUI.toast("ส่งข้อความแล้ว ทีมงานจะติดต่อกลับเร็ว ๆ นี้", "success");
    });
  }
});

/* ---------- เงื่อนไขการใช้งาน (โค้ดในการใช้งาน + ความเป็นส่วนตัว) ---------- */
GSRouter.register("terms", {
  title: "เงื่อนไข",
  render(app) {
    app.innerHTML =
      '<section class="section">' +
        '<h1 class="page-title">โค้ดในการใช้งานและความเป็นส่วนตัว</h1>' +
        '<p class="page-sub">เงื่อนไขที่ผู้ใช้ GameShop ทุกคนต้องยอมรับ</p>' +
        '<div class="panel">' +
          '<h3>1. โค้ดในการใช้งาน</h3>' +
          '<p class="text-muted" style="line-height:1.9;">- ห้ามขายสินค้าที่ผิดกฎหมาย งานขโมย หรือของที่ไม่ใช่ของตัวเอง<br>' +
          '- ผู้ขายรับผิดชอบสินค้าของตัวเองตามที่ระบุไว้ในหน้าสินค้า<br>' +
          '- การโกงหรือหลอกลวงผู้ซื้อจะถูกระงับการใช้งานทันที</p>' +
        '</div>' +
        '<div class="panel">' +
          '<h3>2. เงื่อนไขความเป็นส่วนตัว</h3>' +
          '<p class="text-muted" style="line-height:1.9;">- เว็บนี้เป็นเดโม ข้อมูลบัญชีทั้งหมดถูกเก็บไว้ในเบราว์เซอร์ของคุณเท่านั้น (localStorage) ' +
          'ไม่มีการส่งข้อมูลออกไปยังเซิร์ฟเวอร์ใด ๆ<br>' +
          '- การล้างข้อมูลเบราว์เซอร์จะทำให้บัญชีและสินค้าที่สร้างไว้หายไป<br>' +
          '- อย่าใช้รหัสผ่านจริงที่ใช้อยู่ในเว็บอื่น</p>' +
        '</div>' +
      '</section>';
  }
});
