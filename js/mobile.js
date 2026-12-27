/* ============================================================
   GameShop — mobile.js
   เวอร์ชันมือถือ: เปิด/ปิดเมนูเลื่อน (drawer) และสร้างเมนูตามสถานะล็อกอิน
   ============================================================ */
"use strict";

const GSMobile = {
  init() {
    const self = this;
    document.getElementById("hamburgerBtn").addEventListener("click", function () { self.open(); });
    document.getElementById("drawerCloseBtn").addEventListener("click", function () { self.close(); });
    document.getElementById("drawerOverlay").addEventListener("click", function () { self.close(); });

    /* ปิดโมดัลเมื่อกดพื้นหลังดำ */
    document.getElementById("gsModal").addEventListener("click", function (e) {
      if (e.target === this) GSUI.closeModal();
    });
  },

  open() {
    document.getElementById("mobileDrawer").classList.add("open");
    document.getElementById("drawerOverlay").classList.add("show");
    document.body.style.overflow = "hidden";
  },

  close() {
    document.getElementById("mobileDrawer").classList.remove("open");
    document.getElementById("drawerOverlay").classList.remove("show");
    document.body.style.overflow = "";
  },

  /* เมนูใน drawer — เปลี่ยนตามว่าล็อกอินหรือยัง */
  render() {
    const u = GSAuth.currentUser();
    const userBox = document.getElementById("drawerUser");
    const links = document.getElementById("drawerLinks");

    if (u) {
      userBox.innerHTML =
        '<div class="name">' + GSUI.escapeHtml(u.username) + '</div>' +
        '<div class="sub">' + GSUI.escapeHtml(u.email) + (u.isSeller ? " · ผู้ขาย" : "") + '</div>';
    } else {
      userBox.innerHTML =
        '<div class="name">ยินดีต้อนรับ</div>' +
        '<div class="sub">เข้าสู่ระบบหรือสมัครสมาชิกฟรี</div>';
    }

    let html = "";
    if (u) {
      html += '<a href="#/profile" data-nav="profile">โปรไฟล์ของฉัน</a>';
      if (u.isSeller) html += '<a href="#/seller" data-nav="seller">ร้านของฉัน</a>';
      else html += '<a href="#/seller" data-nav="seller">เปิดร้านขายสินค้า</a>';
      html += '<a href="#/likes" data-nav="likes">รายการถูกใจ</a>';
      html += '<a href="#/payment" data-nav="payment">ชำระเงิน</a>';
    } else {
      html += '<a href="#/login" data-nav="login">เข้าสู่ระบบ</a>';
      html += '<a href="#/register" data-nav="register">สมัครสมาชิก</a>';
      html += '<a href="#/seller" data-nav="seller">เข้าสู่ระบบผู้ขาย</a>';
    }
    html += '<div class="divider"></div>';
    html += '<a href="#/home" data-nav="home">หน้าแรก</a>';
    html += '<a href="#/catalog" data-nav="catalog">สินค้าทั้งหมด</a>';
    html += '<a href="#/calculator" data-nav="calculator">คำนวณรายได้</a>';
    html += '<a href="#/about" data-nav="about">เกี่ยวกับเรา</a>';
    html += '<a href="#/contact" data-nav="contact">ติดต่อเรา</a>';
    if (u) {
      html += '<div class="divider"></div>';
      html += '<a href="javascript:GSAuth.logout(); GSMobile.close(); GSMain.refresh(); GSUI.toast(\'ออกจากระบบแล้ว\')">ออกจากระบบ</a>';
    }
    links.innerHTML = html;
  }
};
