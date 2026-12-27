// =============================================================
// BLOX — background.js
// ระบบรูปพื้นหลัง: รูปสำเร็จรูป / URL / อัปโหลดไฟล์ (บีบอัดอัตโนมัติ)
// ฉาก Classic BLOX วาดด้วย Canvas เมื่อไม่ได้ตั้งรูป
// =============================================================

const BXBackground = {
  // ---------- ฉาก Classic BLOX เริ่มต้น (เหมือนเว็บเดิมทุกอย่าง) ----------
  drawClassicScene(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;

    // ท้องฟ้าคลาสสิก
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.65);
    sky.addColorStop(0, "#5a9be8");
    sky.addColorStop(1, "#b5d6fa");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // ก้อนเมฆบล็อกเหลี่ยม
    ctx.fillStyle = "rgba(255,255,255,0.88)";
    ctx.fillRect(720, 85, 150, 36);
    ctx.fillRect(750, 62, 85, 30);

    // พื้นหญ้าพร้อม Studs
    ctx.fillStyle = "#3b8c40";
    ctx.fillRect(0, h * 0.54, w, h * 0.46);
    ctx.fillStyle = "#4ba350";
    for (let y = h * 0.56; y < h; y += 22) {
      for (let x = 0; x < w; x += 28) {
        ctx.fillRect(x + (y % 44 === 0 ? 14 : 0), y, 16, 8);
      }
    }

    // แผ่นฐาน Spawn สีเทากลางฉาก
    ctx.fillStyle = "#c2c6cc";
    ctx.beginPath();
    ctx.moveTo(470, 475);
    ctx.lineTo(880, 475);
    ctx.lineTo(980, 630);
    ctx.lineTo(370, 630);
    ctx.closePath();
    ctx.fill();

    // ปราสาทอิฐฝั่งขวา
    ctx.fillStyle = "#80848b";
    ctx.fillRect(870, 275, 165, 140);
    for (let bx = 870; bx < 1035; bx += 32) {
      ctx.fillRect(bx, 255, 18, 22);
    }

    // สะพานอิฐโค้งตรงกลาง
    ctx.fillStyle = "#8b5a3c";
    ctx.fillRect(580, 355, 220, 60);
    ctx.fillStyle = "#3b8c40";
    ctx.beginPath();
    ctx.arc(690, 415, 55, Math.PI, 0);
    ctx.fill();

    // ตัวละคร Noob หมวกแดง
    const nx = 600, ny = 370;
    ctx.fillStyle = "#699c3c";
    ctx.fillRect(nx + 18, ny + 95, 24, 52);
    ctx.fillRect(nx + 44, ny + 95, 24, 52);
    ctx.fillStyle = "#1d63b8";
    ctx.fillRect(nx + 18, ny + 42, 50, 53);
    ctx.fillStyle = "#f5cd30";
    ctx.fillRect(nx - 4, ny + 42, 20, 50);
    ctx.fillRect(nx + 70, ny + 42, 20, 50);
    ctx.fillRect(nx + 25, ny + 6, 36, 34);
    ctx.fillStyle = "#c4281c";
    ctx.fillRect(nx + 23, ny, 40, 10);
    ctx.fillRect(nx + 23, ny + 7, 48, 5);

    // ตัวละคร Bacon Hair เสื้อดำยืนคู่กัน
    const bx = 760, by = 365;
    ctx.fillStyle = "#1e3a5f";
    ctx.fillRect(bx + 18, by + 95, 22, 50);
    ctx.fillRect(bx + 42, by + 95, 22, 50);
    ctx.fillStyle = "#18181b";
    ctx.fillRect(bx + 16, by + 42, 50, 53);
    ctx.fillStyle = "#2563eb";
    ctx.fillRect(bx + 32, by + 42, 18, 53);
    ctx.fillStyle = "#f4f4f5";
    ctx.fillRect(bx - 2, by + 42, 18, 48);
    ctx.fillRect(bx + 66, by + 42, 18, 48);
    ctx.fillRect(bx + 24, by + 8, 34, 32);
    ctx.fillStyle = "#78350f";
    ctx.fillRect(bx + 20, by, 42, 14);

    // แถบ Player List มุมขวาบน
    ctx.fillStyle = "rgba(20, 25, 30, 0.72)";
    ctx.fillRect(w - 205, 56, 185, 130);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 13px sans-serif";
    ctx.fillText("Player List", w - 190, 76);
    ctx.font = "12px sans-serif";
    ctx.fillStyle = "#fde047";
    ctx.fillText("Builderman          60", w - 190, 98);
    ctx.fillStyle = "#e4e4e7";
    ctx.fillText("Player123              0", w - 190, 118);
    ctx.fillText("Guest 4402            0", w - 190, 138);
    ctx.fillText("BLOX                   1", w - 190, 158);
  },

  savedBg() {
    return BXStorage.get(BX_CONFIG.keys.bg, null);
  },

  compressImage(img, maxSize, quality) {
    const canvas = document.createElement("canvas");
    let width = img.width;
    let height = img.height;
    if (width > maxSize || height > maxSize) {
      if (width > height) {
        height = Math.round((height * maxSize) / width);
        width = maxSize;
      } else {
        width = Math.round((width * maxSize) / height);
        height = maxSize;
      }
    }
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, width, height);
    return canvas.toDataURL("image/jpeg", quality);
  },

  apply(url) {
    // นำรูปไปใช้กับ hero ทุกหน้าที่มี (หน้าล็อกอิน + หน้าหลัก)
    const img = document.getElementById("heroBgImg");
    const canvas = document.getElementById("classicCanvas");
    if (img) {
      img.src = url;
      img.style.display = "block";
    }
    if (canvas) canvas.style.display = "none";
  },

  applySaved() {
    const saved = this.savedBg();
    if (saved) {
      this.apply(saved);
    } else {
      // ไม่มีรูปที่บันทึก → วาดฉากคลาสสิกด้วย Canvas (คมชัดเสมอ ไม่ต้องโหลด)
      const canvas = document.getElementById("classicCanvas");
      if (canvas) {
        canvas.style.display = "block";
        this.drawClassicScene(canvas);
      }
    }
  },

  applyFromUrlOrPreset(url) {
    // โหลดรูปแล้วบีบอัดก่อนเก็บลง localStorage (ป้องกัน CORS / โควต้าเกิน)
    const img = new Image();
    img.crossOrigin = "anonymous";
    const self = this;
    img.onload = function () {
      const compressed = self.compressImage(img, 1600, 0.82);
      try {
        BXStorage.set(BX_CONFIG.keys.bg, compressed);
        self.apply(compressed);
        BXUI.toast("ตั้งรูปพื้นหลังเรียบร้อย!", "success");
        BXMain.renderHeader();
        BXRouter.render();
      } catch (err) {
        // รูปใหญ่เกินโควต้า → ใช้ URL ตรง ๆ แทน (ไม่บันทึกถาวร)
        self.apply(url);
        BXUI.toast("ใช้รูปแล้ว (บันทึก URL แทนเพราะภาพใหญ่เกินโควต้า)", "success");
        BXRouter.render();
      }
    };
    img.onerror = function () {
      self.apply(url);
      BXUI.toast("ตั้งรูปพื้นหลังแล้ว (โหลดจาก URL)", "success");
      BXRouter.render();
    };
    img.src = url;
  },

  handleFile(file) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      BXUI.toast("กรุณาเลือกไฟล์รูปภาพเท่านั้น (JPG / PNG / WEBP)", "error");
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      BXUI.toast("ไฟล์ใหญ่เกิน 15MB กรุณาเลือกรูปที่เล็กกว่า", "error");
      return;
    }
    const reader = new FileReader();
    const self = this;
    reader.onload = function (e) {
      const img = new Image();
      img.onload = function () {
        const compressed = self.compressImage(img, 1600, 0.82);
        try {
          BXStorage.set(BX_CONFIG.keys.bg, compressed);
          self.apply(compressed);
          BXUI.toast("บันทึกรูปพื้นหลังเรียบร้อย (บีบอัดแล้ว)", "success");
          BXRouter.render();
        } catch (err) {
          self.apply(compressed);
          BXUI.toast("เปลี่ยนรูปแล้ว แต่ไฟล์ใหญ่เกินกว่าจะบันทึกถาวร", "error");
        }
      };
      img.onerror = function () {
        BXUI.toast("ไม่สามารถอ่านไฟล์รูปนี้ได้ กรุณาลองรูปอื่น", "error");
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  },

  reset() {
    BXStorage.remove(BX_CONFIG.keys.bg);
    const canvas = document.getElementById("classicCanvas");
    if (canvas) {
      canvas.style.display = "block";
      this.drawClassicScene(canvas);
    }
    const img = document.getElementById("heroBgImg");
    if (img) img.style.display = "none";
    BXUI.toast("รีเซ็ตกลับเป็นฉากคลาสสิกของเว็บแล้ว", "success");
    BXRouter.render();
  },

  // ---------- แผงเลือกรูปพื้นหลัง (โมดัล) ----------
  openPanel() {
    const saved = this.savedBg();
    const presets = BX_CONFIG.presetBackgrounds
      .map((p, i) => {
        return (
          '<button type="button" class="preset-thumb" data-preset="' + i + '" title="' + BXUI.escapeHtml(p.name) + '">' +
          '<img src="' + p.url + '" alt="' + BXUI.escapeHtml(p.name) + '" loading="lazy" onerror="this.parentElement.style.display=\'none\'">' +
          '<span class="pt-name">' + BXUI.escapeHtml(p.name) + "</span>" +
          "</button>"
        );
      })
      .join("");
    BXUI.openModal(
      "<h3>🖼️ เปลี่ยนรูปพื้นหลัง</h3>" +
      '<p class="text-muted" style="font-size:13.5px;margin:0 0 12px">รูปจะแสดงหลังแบนเนอร์หน้าล็อกอินและหน้าหลัก (บีบอัดอัตโนมัติก่อนบันทึก)</p>' +
      '<div class="drop-zone" id="bgDropZone"><strong>ลากรูปมาวางที่นี่</strong> หรือกดเพื่อเลือกไฟล์<br><input type="file" id="bgFileInput" accept="image/*" style="display:none"></div>' +
      '<div class="preset-grid">' + presets + "</div>" +
      '<div class="form-field"><label>หรือแปะลิงก์รูป</label><input type="url" id="bgUrlInput" placeholder="https://..."></div>' +
      (saved ? '<img class="bg-preview" src="' + saved + '" alt="preview">' : "") +
      '<div class="modal-actions">' +
      '<button class="btn btn-gray btn-sm" id="bgResetBtn">รีเซ็ตกลับฉากคลาสสิก</button>' +
      '<button class="btn btn-primary btn-sm" id="bgUrlBtn">ใช้ลิงก์นี้</button>' +
      "</div>"
    );
    const zone = document.getElementById("bgDropZone");
    const fileInput = document.getElementById("bgFileInput");
    zone.addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", (e) => {
      this.handleFile(e.target.files && e.target.files[0]);
      e.target.value = "";
    });
    ["dragenter", "dragover"].forEach((ev) =>
      zone.addEventListener(ev, (e) => {
        e.preventDefault();
        e.stopPropagation();
        zone.classList.add("dragover");
      })
    );
    ["dragleave", "drop"].forEach((ev) =>
      zone.addEventListener(ev, (e) => {
        e.preventDefault();
        e.stopPropagation();
        zone.classList.remove("dragover");
      })
    );
    zone.addEventListener("drop", (e) => {
      const files = e.dataTransfer.files;
      if (files && files.length) this.handleFile(files[0]);
    });
    document.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const preset = BX_CONFIG.presetBackgrounds[parseInt(btn.getAttribute("data-preset"), 10)];
        document.querySelectorAll(".preset-thumb").forEach((t) => t.classList.remove("active"));
        btn.classList.add("active");
        this.applyFromUrlOrPreset(preset.url);
      });
    });
    document.getElementById("bgUrlBtn").addEventListener("click", () => {
      const input = document.getElementById("bgUrlInput");
      const url = (input.value || "").trim();
      if (!url) {
        BXUI.toast("กรุณาแปะลิงก์รูปก่อนกดใช้", "error");
        return;
      }
      this.applyFromUrlOrPreset(url);
      BXUI.closeModal();
    });
    document.getElementById("bgResetBtn").addEventListener("click", () => {
      this.reset();
      BXUI.closeModal();
    });
  }
};
