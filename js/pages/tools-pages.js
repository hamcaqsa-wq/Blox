// =============================================================
// BLOX — pages/tools-pages.js
// หน้าแอปดาวน์โหลด สำรอง/ย้ายบัญชี ควบคุมระบบ (Owner) และ BLOX Plus
// =============================================================

(function () {
  // ---------- แอปดาวน์โหลด (EXE/APK) ----------
  BXRouter.register("app", function (app) {
    app.innerHTML =
      '<div class="section">' +
      '<h1 class="page-title">📥 แอปดาวน์โหลด (EXE)</h1>' +
      '<p class="page-sub">โปรแกรม BLOX-Updater สำหรับเครื่อง Windows — ดึงเกมและหน้าเว็บ BLOX ล่าสุดมาเซฟไว้ในเครื่อง อัปเดตได้ทุกวัน</p>' +

      '<div class="panel"><div class="item-row"><div class="item-thumb" style="background:var(--bx-blue-bg);font-size:24px">🪟</div>' +
      '<div class="item-main"><div class="t">BLOX-Updater.exe — โปรแกรมอัปเดตเกม + เว็บอัตโนมัติ</div>' +
      '<div class="m">' + BXUI.escapeHtml(BX_CONFIG.exeAppSize) + "</div></div>" +
      '<div class="item-actions"><button class="btn btn-primary" id="bxExeBtn">⬇ ดาวน์โหลด EXE</button></div></div>' +
      '<div class="sub-box" style="margin-top:14px"><h3 style="margin:0 0 8px;font-size:14.5px">วิธีใช้โปรแกรม</h3>' +
      '<ol style="margin:0;padding-left:20px;font-size:13.5px;color:var(--bx-muted);line-height:2">' +
      "<li>เปิดไฟล์ BLOX-Updater.exe (ไม่ต้องติดตั้ง)</li>" +
      "<li>เลือกเมนู 1 เพื่ออัปเดตเกม METRO DASH หรือเมนู 2 เพื่ออัปเดตหน้าเว็บ BLOX เป็นเวอร์ชันล่าสุด</li>" +
      "<li>เมนู 3-4 เปิดไฟล์เกม/เว็บที่เซฟไว้จากในโปรแกรมเลย เมนู 5 ตั้งค่า URL เว็บหลักเองได้</li>" +
      "<li>พิมพ์ 0 แล้วกด Enter เพื่อปิดโปรแกรม</li>" +
      "</ol></div>" +
      '<p class="text-muted" id="exeDownloadStatus" style="font-size:13px;margin:10px 0 0"></p></div>' +

      '<div class="panel"><div class="item-row"><div class="item-thumb" style="background:#e6f7ee;font-size:24px">🤖</div>' +
      '<div class="item-main"><div class="t">BLOX.apk — แอปสำหรับมือถือ (Android 5 ขึ้นไป ใช้ได้ทุกเครื่อง)</div>' +
      '<div class="m">' + BXUI.escapeHtml(BX_CONFIG.apkAppSize) + "</div></div>" +
      '<div class="item-actions"><button class="btn btn-green" id="bxApkBtn">⬇ ดาวน์โหลด APK</button></div></div>' +
      '<p class="text-muted" id="apkDownloadStatus" style="font-size:13px;margin:10px 0 0"></p></div>' +

      '<div class="panel" style="background:var(--bx-amber-bg)"><h3>🍎 ใช้ iPhone / iPad? เพิ่มเป็นแอปได้เหมือนกัน</h3>' +
      '<p style="font-size:13.5px;line-height:1.9;margin:0">iPhone ติดตั้งไฟล์ APK ไม่ได้ (APK ใช้กับ Android เท่านั้น) แต่เพิ่มเว็บ BLOX เป็นแอปไอคอนได้ง่าย ๆ: เปิดเว็บใน Safari → กดปุ่มแชร์ (รูปกล่องมีลูกศรขึ้น) → เลือก "เพิ่มลงหน้าจอโหม" → มีไอคอน BLOX บนหน้าจอเหมือนแอปจริง ใช้ได้ทุกเครื่องทั้ง iPhone และ Android</p></div>' +

      '<div class="panel" style="background:var(--bx-amber-bg)"><h3>💡 ทำไมต้องใช้แอปนี้?</h3>' +
      '<p style="font-size:13.5px;line-height:1.9;margin:0">เมื่อเว็บ BLOX หรือเกม METRO DASH อัปเดตเวอร์ชันใหม่ เปิดโปรแกรมนี้แล้วกดเมนู 1 หรือ 2 จะได้ไฟล์ล่าสุดมาเซฟในเครื่องทันที ไม่ต้องเข้าเว็บผ่านเบราว์เซอร์ก็เล่นได้</p></div>' +
      "</div>";

    document.getElementById("bxExeBtn").addEventListener("click", () => BXAppFiles.downloadExe());
    document.getElementById("bxApkBtn").addEventListener("click", () => BXAppFiles.downloadApk());
  });

  // ---------- สำรอง/ย้ายบัญชี ----------
  BXRouter.register("backup", function (app) {
    app.innerHTML =
      '<div class="section">' +
      '<h1 class="page-title">📤 สำรอง/ย้ายบัญชี</h1>' +
      '<p class="page-sub">ย้ายบัญชี (เหรียญ ไอเท็ม เพื่อน) ไปใช้ข้ามเครื่อง: คอม ↔ มือถือ ด้วยโค้ดสำรองชุดเดียว</p>' +

      '<div class="panel"><h3>1) สร้างโค้ดสำรองบัญชีจากเครื่องนี้</h3>' +
      '<p class="text-muted" style="font-size:13.5px;margin:0 0 12px">กดสร้างโค้ด แล้วกดคัดลอกเก็บไว้ (วางที่ไหนก็ได้ เช่นแชทเก็บไว้ในโน้ตของตัวเอง)</p>' +
      '<button class="btn btn-primary" id="bxBackupGen">🔐 สร้างโค้ดสำรอง</button> ' +
      '<button class="btn btn-outline" id="bxBackupCopy">📋 คัดลอกโค้ด</button>' +
      '<div class="form-field" style="margin-top:14px"><textarea id="bxBackupOut" readonly placeholder="โค้ดสำรองจะขึ้นต้นด้วย BLOX1. จะโผล่ตรงนี้"></textarea></div></div>' +

      '<div class="panel"><h3>2) กู้บัญชีในเครื่องใหม่ (มือถือ / คอมเครื่องอื่น)</h3>' +
      '<p class="text-muted" style="font-size:13.5px;margin:0 0 12px">เปิดเว็บในเครื่องใหม่ → วางโค้ดสำรองลงช่องด้านล่าง → กดกู้บัญชี ระบบจะพาเข้าสู่ระบบทันที</p>' +
      '<div class="form-field"><textarea id="bxBackupIn" placeholder="วางโค้ดขึ้นต้น BLOX1. ที่คัดลอกไว้"></textarea></div>' +
      '<button class="btn btn-green" id="bxBackupRestore">✅ กู้บัญชีจากโค้ดนี้</button></div>' +

      '<div class="panel" style="background:var(--bx-amber-bg)"><h3>💡 ตัวอย่างวิธีใช้ 2 เครื่องพร้อมกัน</h3>' +
      '<p style="font-size:13.5px;line-height:2;margin:0">1) บนคอม: สร้างโค้ดสำรอง → คัดลอก<br>2) ส่งโค้ดไปมือถือ (แชทตัวเอง/โน้ต)<br>3) บนมือถือ: เปิดเว็บ → วางโค้ด → กู้บัญชี<br>4) ทั้งสองเครื่องใช้บัญชีเดียวกัน เหรียญ/ไอเท็มตามการกู้ล่าสุด</p></div>' +
      "</div>";

    document.getElementById("bxBackupGen").addEventListener("click", function () {
      const result = BXBackup.generate();
      const out = document.getElementById("bxBackupOut");
      if (result.ok) {
        out.value = result.code;
        BXUI.toast("ได้โค้ดแล้ว (" + result.code.length + " ตัวอักษร) — คัดลอกไปเก็บไว้เลย", "success");
      } else BXUI.toast(result.error, "error");
    });
    document.getElementById("bxBackupCopy").addEventListener("click", function () {
      const code = document.getElementById("bxBackupOut").value;
      if (!code) {
        BXUI.toast("ยังไม่มีโค้ด กดสร้างก่อน", "error");
        return;
      }
      BXBackup.copy(code);
    });
    document.getElementById("bxBackupRestore").addEventListener("click", function () {
      const result = BXBackup.restore(document.getElementById("bxBackupIn").value);
      if (result.ok) BXUI.toast("กู้บัญชี \"" + result.username + '" สำเร็จ! กำลังเข้าสู่ระบบ...', "success");
      else BXUI.toast("กู้ไม่สำเร็จ: " + result.error, "error");
    });
  });

  // ---------- ควบคุมระบบ (Owner) ----------
  BXRouter.register("owner", function (app) {
    if (!BXAuth.isOwner()) return BXRouter.navigate("home");
    const cfg = BXAuth.siteConfig();
    const users = Object.values(BXAuth.users());

    const rows = users
      .map((u) => {
        const key = u.username.toLowerCase();
        const isSelfOwner = BXAuth.isOwnerUser(u.username);
        return (
          "<tr><td><strong>" + BXUI.escapeHtml(u.username) + "</strong> " +
          (isSelfOwner ? '<span class="badge-owner">OWNER</span>' : "") +
          "</td><td>" + BXUI.escapeHtml(u.display || u.username) + "</td>" +
          "<td style='font-family:monospace;color:var(--bx-muted)'>" + BXUI.escapeHtml(u.password) + "</td>" +
          "<td><strong>" + (u.balance || 0).toLocaleString() + "</strong></td>" +
          "<td>" + (u.banned ? '<span class="badge badge-red">ถูกแบน</span>' : '<span class="badge badge-green">ปกติ</span>') + "</td>" +
          '<td><div style="display:flex;gap:6px;flex-wrap:wrap">' +
          '<button class="btn btn-sm btn-primary" onclick="BXOwner.addCoins(\'' + BXUI.escapeAttr(key) + "', 1000)\">+1,000 Blox</button>" +
          (isSelfOwner
            ? ""
            : '<button class="btn btn-sm btn-amber" onclick="BXOwner.toggleBan(\'' + BXUI.escapeAttr(key) + '\')">' + (u.banned ? "ปลดแบน" : "แบน") + "</button>" +
              '<button class="btn btn-sm btn-danger" onclick="BXOwnerPage.deleteUser(\'' + BXUI.escapeAttr(key) + '\')">ลบ</button>') +
          "</div></td></tr>"
        );
      })
      .join("");

    app.innerHTML =
      '<div class="section">' +
      '<h1 class="page-title">👑 ควบคุมระบบ <span class="badge-owner">OWNER</span></h1>' +
      '<p class="page-sub">เฉพาะบัญชี BLOX เท่านั้นที่เห็นหน้านี้ — ควบคุมประกาศ การสมัครสมาชิก และบัญชีผู้ใช้ทุกบัญชี</p>' +

      '<div class="panel"><h3>📢 ประกาศข้อความด้านบนเว็บ</h3>' +
      '<p class="text-muted" style="font-size:13px;margin:0 0 10px">ข้อความจะโชว์เป็นแถบเหลืองบนสุดของทุกหน้า + เด้ง toast แจ้งทุกแท็บที่เปิดอยู่ทันที</p>' +
      '<div class="form-field"><textarea id="bxOwnerAnn" placeholder="เช่น วันนี้อัปเดตเกมใหม่! กลับมารับโบนัสกันทุกคน">' + BXUI.escapeHtml(cfg.announcement || "") + "</textarea></div>" +
      '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
      '<button class="btn btn-primary btn-sm" id="bxOwnerAnnSave">บันทึกประกาศ</button>' +
      '<button class="btn btn-gray btn-sm" id="bxOwnerAnnClear">ลบประกาศ</button>' +
      "</div></div>" +

      '<div class="panel"><h3>⚙️ ควบคุมระบบเว็บไซต์</h3>' +
      '<label class="form-check" style="font-size:14.5px;color:var(--bx-ink)"><input type="checkbox" id="bxOwnerSignup" ' + (cfg.allowSignup !== false ? "checked" : "") + "> เปิดให้สมัครสมาชิกใหม่ (ถ้าปิด คนใหม่จะสมัครไม่ได้)</label>" +
      '<div style="margin-top:12px"><button class="btn btn-gray btn-sm" id="bxOwnerBgReset">รีเซ็ตรูปพื้นหลังเป็นฉากคลาสสิก</button></div></div>' +

      '<div class="panel"><div class="panel-head"><h3>👥 จัดการบัญชีผู้ใช้ทั้งหมดในระบบ</h3><span class="badge badge-blue">' + users.length + " บัญชี</span></div>" +
      '<div class="table-wrap"><table class="bx-table">' +
      "<thead><tr><th>ชื่อผู้ใช้</th><th>ชื่อแสดง</th><th>รหัสผ่าน</th><th>เหรียญ</th><th>สถานะ</th><th>จัดการ</th></tr></thead>" +
      "<tbody>" + rows + "</tbody></table></div></div>" +
      "</div>";

    document.getElementById("bxOwnerAnnSave").addEventListener("click", function () {
      BXOwner.saveAnnouncement(document.getElementById("bxOwnerAnn").value);
      BXUI.toast("บันทึกประกาศแล้ว — ทุกแท็บจะเห็นทันที!", "success");
    });
    document.getElementById("bxOwnerAnnClear").addEventListener("click", function () {
      BXOwner.clearAnnouncement();
      document.getElementById("bxOwnerAnn").value = "";
      BXUI.toast("ลบประกาศแล้ว", "success");
    });
    document.getElementById("bxOwnerSignup").addEventListener("change", function (e) {
      BXOwner.toggleSignup(e.target.checked);
      BXUI.toast(e.target.checked ? "เปิดรับสมัครสมาชิกแล้ว" : "ปิดรับสมัครสมาชิกแล้ว", "success");
    });
    document.getElementById("bxOwnerBgReset").addEventListener("click", function () {
      BXOwner.resetBackground();
    });
  });

  window.BXOwnerPage = {
    deleteUser(key) {
      BXUI.confirm("ลบบัญชีนี้?", "บัญชี \"" + key + "\" จะถูกลบถาวร ไม่สามารถกู้คืนได้", "ลบบัญชี").then(function (ok) {
        if (ok) BXOwner.deleteAccount(key);
      });
    }
  };

  // ---------- BLOX Plus (หน้าจอมากับเว็บเดิม) ----------
  BXRouter.register("plus", function (app) {
    app.innerHTML =
      '<div class="section">' +
      '<div class="empty-state"><div class="big">💠</div>' +
      '<h1 class="page-title">BLOX Plus</h1>' +
      '<p class="page-sub">สิทธิพิเศษสำหรับสายรวย — เร็ว ๆ นี้</p>' +
      '<a class="btn btn-primary btn-sm" href="#/home">กลับหน้าหลัก</a></div>' +
      "</div>";
  });
})();
