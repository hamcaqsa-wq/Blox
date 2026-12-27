/* ============================================================
   GameShop — pages/auth-pages.js
   หน้าสมัครสมาชิก + เข้าสู่ระบบ (ข้อความผิดพลาดสีแดงใต้ช่อง
   แบบเดียวกับหน้าสมัครในต้นแบบ)
   ============================================================ */
"use strict";

/* แสดงข้อผิดพลาดใต้ช่องที่ผิด */
function gsShowFieldErrors(form, errors) {
  form.querySelectorAll(".form-field").forEach(function (f) {
    f.classList.remove("invalid");
    const err = f.querySelector(".field-error");
    if (err) err.textContent = "";
  });
  form.querySelectorAll(".form-check").forEach(function (c) {
    c.classList.remove("invalid");
  });
  Object.keys(errors || {}).forEach(function (key) {
    const field = form.querySelector('[data-field="' + key + '"]');
    if (field) {
      field.classList.add("invalid");
      const err = field.querySelector(".field-error");
      if (err) err.textContent = errors[key];
      return;
    }
    const check = form.querySelector('[data-check="' + key + '"]');
    if (check) check.classList.add("invalid");
  });
}

/* ---------- หน้าสมัครสมาชิก ---------- */
GSRouter.register("register", {
  title: "สมัครสมาชิก",
  render(app) {
    app.innerHTML =
      '<section class="section" style="padding-top:36px;">' +
        '<form class="form-card" id="regForm" novalidate>' +
          '<h1 class="form-title">สมัครสมาชิก</h1>' +
          '<p class="form-sub">สร้างบัญชีเพื่อซื้อสินค้า และเปิดร้านของคุณเองฟรี</p>' +
          '<div class="form-field" data-field="username">' +
            '<label for="regUsername">ชื่อผู้ใช้</label>' +
            '<input type="text" id="regUsername" placeholder="เช่น gamer_th" autocomplete="username">' +
            '<div class="field-error"></div>' +
          '</div>' +
          '<div class="form-field" data-field="email">' +
            '<label for="regEmail">อีเมล</label>' +
            '<input type="email" id="regEmail" placeholder="you@example.com" autocomplete="email">' +
            '<div class="field-error"></div>' +
          '</div>' +
          '<div class="form-field" data-field="password">' +
            '<label for="regPassword">รหัสผ่าน</label>' +
            '<input type="password" id="regPassword" placeholder="อย่างน้อย 6 ตัวอักษร" autocomplete="new-password">' +
            '<div class="field-error"></div>' +
          '</div>' +
          '<div class="form-field" data-field="confirm">' +
            '<label for="regConfirm">ยืนยันรหัสผ่าน</label>' +
            '<input type="password" id="regConfirm" placeholder="พิมพ์รหัสผ่านเดิมอีกครั้ง" autocomplete="new-password">' +
            '<div class="field-error"></div>' +
          '</div>' +
          '<label class="form-check" data-check="terms">' +
            '<input type="checkbox" id="regTerms">' +
            '<span>ฉันยอมรับ<a href="#/terms">โค้ดในการใช้งาน</a>ของ GameShop</span>' +
          '</label>' +
          '<label class="form-check" data-check="privacy">' +
            '<input type="checkbox" id="regPrivacy">' +
            '<span>ฉันยอมรับ<a href="#/terms">เงื่อนไขความเป็นส่วนตัว</a></span>' +
          '</label>' +
          '<button type="submit" class="btn btn-primary form-full-btn">สมัครสมาชิก</button>' +
          '<p class="form-alt">มีบัญชีอยู่แล้ว? <a href="#/login">เข้าสู่ระบบ</a></p>' +
        '</form>' +
      '</section>';

    const form = document.getElementById("regForm");

    /* ล้างข้อผิดพลาดเมื่อพิมพ์ใหม่ */
    form.querySelectorAll("input").forEach(function (inp) {
      inp.addEventListener("input", function () {
        const f = inp.closest(".form-field, .form-check");
        if (f) f.classList.remove("invalid");
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const res = GSAuth.register({
        username: document.getElementById("regUsername").value.trim(),
        email: document.getElementById("regEmail").value.trim(),
        password: document.getElementById("regPassword").value,
        confirm: document.getElementById("regConfirm").value,
        agreeTerms: document.getElementById("regTerms").checked,
        agreePrivacy: document.getElementById("regPrivacy").checked
      });
      if (res.ok) {
        GSUI.toast("สมัครสมาชิกสำเร็จ ยินดีต้อนรับ " + res.user.username, "success");
        GSMain.refresh();
        GSRouter.navigate("home");
      } else {
        gsShowFieldErrors(form, res.errors);
      }
    });
  }
});

/* ---------- หน้าเข้าสู่ระบบ ---------- */
GSRouter.register("login", {
  title: "เข้าสู่ระบบ",
  render(app) {
    app.innerHTML =
      '<section class="section" style="padding-top:36px;">' +
        '<form class="form-card" id="loginForm" novalidate>' +
          '<h1 class="form-title">เข้าสู่ระบบ</h1>' +
          '<p class="form-sub">เข้าสู่ระบบเพื่อซื้อสินค้าและจัดการร้าน</p>' +
          '<div class="form-field" data-field="name">' +
            '<label for="loginName">ชื่อผู้ใช้หรืออีเมล</label>' +
            '<input type="text" id="loginName" placeholder="เช่น gamer_th" autocomplete="username">' +
            '<div class="field-error"></div>' +
          '</div>' +
          '<div class="form-field" data-field="password">' +
            '<label for="loginPassword">รหัสผ่าน</label>' +
            '<input type="password" id="loginPassword" placeholder="รหัสผ่านของคุณ" autocomplete="current-password">' +
            '<div class="field-error"></div>' +
          '</div>' +
          '<button type="submit" class="btn btn-primary form-full-btn">เข้าสู่ระบบ</button>' +
          '<p class="form-alt">ยังไม่มีบัญชี? <a href="#/register">สมัครสมาชิกฟรี</a></p>' +
        '</form>' +
      '</section>';

    const form = document.getElementById("loginForm");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("loginName").value.trim();
      const pass = document.getElementById("loginPassword").value;
      let errors = {};
      if (!name) errors.name = "กรุณากรอกชื่อผู้ใช้หรืออีเมล";
      if (!pass) errors.password = "กรุณากรอกรหัสผ่าน";
      if (Object.keys(errors).length) { gsShowFieldErrors(form, errors); return; }

      const res = GSAuth.login(name, pass);
      if (res.ok) {
        GSUI.toast("เข้าสู่ระบบสำเร็จ ยินดีต้อนรับ " + res.user.username, "success");
        GSMain.refresh();
        GSRouter.navigate("home");
      } else {
        gsShowFieldErrors(form, { name: res.error });
      }
    });
  }
});
