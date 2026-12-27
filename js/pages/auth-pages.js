// =============================================================
// BLOX — pages/auth-pages.js
// หน้าเข้าสู่ระบบ + สมัครสมาชิก (มีฉาก Classic BLOX เป็นพื้นหลัง)
// =============================================================

(function () {
  // แม่แบบ hero พื้นหลัง (รูปที่ผู้ใช้เลือก หรือฉากคลาสสิกจาก Canvas)
  function heroShell(innerHtml) {
    const hasBg = BXBackground.savedBg() ? true : false;
    return (
      '<section class="hero has-bg">' +
      '<img id="heroBgImg" class="hero-bg-img" alt="พื้นหลัง" style="display:' + (hasBg ? "block" : "none") + '">' +
      '<canvas id="classicCanvas" width="1280" height="720" class="hero-bg-img" style="display:' + (hasBg ? "none" : "block") + '"></canvas>' +
      '<div class="hero-bg-shade"></div>' +
      '<div class="hero-inner">' + innerHtml + "</div>" +
      "</section>"
    );
  }

  BXRouter.register("login", function (app) {
    app.innerHTML =
      heroShell("") +
      '<div class="section" style="margin-top:-46px;position:relative;z-index:3">' +
      '<div class="form-card" id="bxLoginFormCard">' +
      '<h1 class="form-title">Log in to BLOX</h1>' +
      '<p class="form-sub">บัญชีของคุณถูกบันทึกไว้ถาวร รีเฟรชแล้วเข้าใหม่ได้เลย</p>' +
      '<div class="form-alert" id="bxLoginAlert"></div>' +
      '<form id="bxLoginForm" novalidate>' +
      '<div class="form-field" data-field="username"><label>ชื่อผู้ใช้</label>' +
      '<input type="text" id="bxLoginUsername" placeholder="ชื่อผู้ใช้ของคุณ" autocomplete="off">' +
      '<div class="field-error"></div></div>' +
      '<div class="form-field" data-field="password"><label>รหัสผ่าน</label>' +
      '<input type="password" id="bxLoginPassword" placeholder="••••••••">' +
      '<div class="field-error"></div></div>' +
      '<div class="captcha-box" id="bxCaptcha"><div class="captcha-check"></div><span class="captcha-label">Verifying that you\'re human…</span></div>' +
      '<button type="submit" class="btn btn-primary form-full-btn">Log in</button>' +
      "</form>" +
      '<p class="form-alt">ยังไม่มีบัญชี? <a href="#/register">Sign up</a> · <a href="#" id="bxRestoreToggle">มีโค้ดสำรองบัญชี?</a></p>' +
      '<div id="bxRestoreBox" style="display:none">' +
      '<div class="form-field"><label>วางโค้ดสำรองบัญชี (ขึ้นต้น BLOX1.)</label><textarea id="bxLoginRestore" placeholder="BLOX1.…"></textarea></div>' +
      '<button class="btn btn-green form-full-btn" id="bxLoginRestoreBtn">✅ กู้บัญชีจากโค้ดสำรอง</button>' +
      "</div>" +
      "</div>" +
      "</div>";

    BXBackground.applySaved();
    const form = document.getElementById("bxLoginForm");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      BXUI.clearFieldErrors(form);
      BXUI.hideFormAlert("bxLoginAlert");
      const username = document.getElementById("bxLoginUsername").value;
      const password = document.getElementById("bxLoginPassword").value;
      const errors = {};
      if (!username) errors.username = "กรุณากรอกชื่อผู้ใช้";
      if (!password) errors.password = "กรุณากรอกรหัสผ่าน";
      if (Object.keys(errors).length) {
        BXUI.fieldErrors(form, errors);
        return;
      }
      const result = BXAuth.login(username, password);
      if (!result.ok) BXUI.showFormAlert("bxLoginAlert", result.error, "error");
    });
    document.getElementById("bxLoginPassword").addEventListener("keydown", function (e) {
      if (e.key === "Enter") form.dispatchEvent(new Event("submit"));
    });
    if (BXAuth.captchaVerified) BXAuth.setCaptchaVerified();

    // กู้บัญชีจากโค้ดสำรองได้ทันทีที่หน้าล็อกอิน (ย้ายเครื่องโดยยังไม่มีบัญชีในเครื่องนั้น)
    document.getElementById("bxRestoreToggle").addEventListener("click", function (e) {
      e.preventDefault();
      const box = document.getElementById("bxRestoreBox");
      box.style.display = box.style.display === "none" ? "block" : "none";
    });
    document.getElementById("bxLoginRestoreBtn").addEventListener("click", function () {
      const result = BXBackup.restore(document.getElementById("bxLoginRestore").value);
      if (result.ok) BXUI.toast('กู้บัญชี "' + result.username + '" สำเร็จ! กำลังเข้าสู่ระบบ...', "success");
      else BXUI.showFormAlert("bxLoginAlert", "กู้ไม่สำเร็จ: " + result.error, "error");
    });
  });

  BXRouter.register("register", function (app) {
    app.innerHTML =
      heroShell("") +
      '<div class="section" style="margin-top:-46px;position:relative;z-index:3">' +
      '<div class="form-card" id="bxRegFormCard">' +
      '<h1 class="form-title">Create account</h1>' +
      '<p class="form-sub">สมัครฟรี ใช้ตัวอักษรพิเศษและ emoji ในชื่อได้เลย</p>' +
      '<div class="form-alert" id="bxRegAlert"></div>' +
      '<form id="bxRegForm" novalidate>' +
      '<div class="form-field" data-field="username" id="bxFUsername"><label>ชื่อผู้ใช้ <span class="text-muted">(ใช้ล็อกอิน)</span></label>' +
      '<input type="text" id="bxRegUsername" placeholder="เช่น MyPlayer_99 หรือ 🐉DragoN" autocomplete="off">' +
      '<div id="bxFUsernameStatus" style="display:none;font-size:13px;margin-top:5px"></div>' +
      '<div class="field-error"></div></div>' +
      '<div class="form-field" data-field="display"><label>ชื่อที่แสดง <span class="text-muted">(ไม่ใส่ได้)</span></label>' +
      '<input type="text" id="bxRegDisplay" placeholder="ชื่อเล่นที่อยากให้คนอื่นเห็น">' +
      '<div class="field-error"></div></div>' +
      '<div class="form-field" data-field="password"><label>รหัสผ่าน</label>' +
      '<input type="password" id="bxRegPassword" placeholder="อย่างน้อย 4 ตัวอักษร">' +
      '<div class="field-error"></div></div>' +
      '<div class="form-field" data-field="confirm"><label>ยืนยันรหัสผ่าน</label>' +
      '<input type="password" id="bxRegConfirm" placeholder="พิมพ์รหัสผ่านซ้ำ">' +
      '<div class="field-error"></div></div>' +
      '<button type="submit" class="btn btn-primary form-full-btn">Create account</button>' +
      "</form>" +
      '<p class="form-alt">มีบัญชีอยู่แล้ว? <a href="#/login">Log in</a></p>' +
      "</div>" +
      "</div>";

    BXBackground.applySaved();
    const cfg = BXAuth.siteConfig();
    if (cfg.allowSignup === false) {
      BXUI.showFormAlert("bxRegAlert", "เจ้าของระบบ (BLOX) ปิดรับสมัครสมาชิกชั่วคราว", "error");
    }

    document.getElementById("bxRegUsername").addEventListener("input", function (e) {
      BXAuth.checkDuplicateUsername(e.target.value);
    });

    const form = document.getElementById("bxRegForm");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      BXUI.clearFieldErrors(form);
      BXUI.hideFormAlert("bxRegAlert");
      const username = document.getElementById("bxRegUsername").value;
      const display = document.getElementById("bxRegDisplay").value.trim();
      const password = document.getElementById("bxRegPassword").value;
      const confirm = document.getElementById("bxRegConfirm").value;
      const errors = BXAuth.validateRegister(username, password, confirm);
      if (Object.keys(errors).length) {
        BXUI.fieldErrors(form, errors);
        return;
      }
      const result = BXAuth.register(username, display, password);
      if (!result.ok) BXUI.showFormAlert("bxRegAlert", result.error, "error");
    });
    if (BXAuth.captchaVerified) BXAuth.setCaptchaVerified();
  });
})();
