// =============================================================
// BLOX — ui.js
// ตัวช่วยแสดงผล: escape กัน XSS, จัด format, toast, โมดัล, ยืนยัน
// =============================================================

const BXUI = {
  escapeHtml(str) {
    return String(str === undefined || str === null ? "" : str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  },
  escapeAttr(str) {
    return String(str === undefined || str === null ? "" : str)
      .replace(/\\/g, "\\\\")
      .replace(/'/g, "\\'")
      .replace(/"/g, "&quot;");
  },
  formatCoins(n) {
    return "◆ " + (Number(n) || 0).toLocaleString("th-TH");
  },
  formatNum(n) {
    return (Number(n) || 0).toLocaleString("th-TH");
  },
  formatPlaying(n) {
    return n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, "") + "K" : String(n);
  },
  dateStr(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    return d.toLocaleDateString("th-TH") + " " + d.toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" });
  },
  toast(message, type) {
    const wrap = document.getElementById("bxToastWrap");
    if (!wrap) return;
    const el = document.createElement("div");
    el.className = "toast " + (type || "");
    el.textContent = message;
    wrap.appendChild(el);
    setTimeout(function () {
      el.style.opacity = "0";
      el.style.transition = "opacity .25s ease";
      setTimeout(function () { el.remove(); }, 260);
    }, 4200);
  },
  announceToast(message) {
    // toast ประกาศจากเจ้าของระบบ — เหมือนเว็บเดิม
    const wrap = document.getElementById("bxToastWrap");
    if (!wrap) return;
    const el = document.createElement("div");
    el.className = "toast announce";
    el.textContent = "📢 ประกาศจากเจ้าของระบบ — " + message;
    wrap.appendChild(el);
    setTimeout(function () {
      el.style.opacity = "0";
      el.style.transition = "opacity .25s ease";
      setTimeout(function () { el.remove(); }, 260);
    }, 6000);
  },
  openModal(html) {
    const ov = document.getElementById("bxModal");
    const box = document.getElementById("bxModalContent");
    if (!ov || !box) return;
    box.innerHTML = html;
    ov.classList.add("show");
  },
  closeModal() {
    const ov = document.getElementById("bxModal");
    if (ov) ov.classList.remove("show");
  },
  confirm(title, message, okLabel) {
    return new Promise(function (resolve) {
      BXUI.openModal(
        "<h3>" + BXUI.escapeHtml(title) + "</h3>" +
        "<p style='margin:0;color:#4b5563;font-size:14.5px;line-height:1.7'>" + BXUI.escapeHtml(message) + "</p>" +
        "<div class='modal-actions'>" +
        "<button class='btn btn-gray' id='bxCc'>ยกเลิก</button>" +
        "<button class='btn btn-danger' id='bxCk'>" + BXUI.escapeHtml(okLabel || "ยืนยัน") + "</button>" +
        "</div>"
      );
      document.getElementById("bxCc").onclick = function () { BXUI.closeModal(); resolve(false); };
      document.getElementById("bxCk").onclick = function () { BXUI.closeModal(); resolve(true); };
    });
  },
  fieldErrors(form, errors) {
    // แสดงข้อความผิดพลาดสีแดงใต้ช่องแบบต้นแบบ
    form.querySelectorAll(".form-field").forEach(function (f) { f.classList.remove("invalid"); });
    form.querySelectorAll(".field-error").forEach(function (e) { e.textContent = ""; });
    Object.keys(errors).forEach(function (name) {
      const field = form.querySelector('[data-field="' + name + '"]');
      if (field) {
        field.classList.add("invalid");
        const err = field.querySelector(".field-error");
        if (err) err.textContent = errors[name];
      }
    });
  },
  clearFieldErrors(form) {
    form.querySelectorAll(".form-field").forEach(function (f) { f.classList.remove("invalid"); });
    form.querySelectorAll(".field-error").forEach(function (e) { e.textContent = ""; });
  },
  showFormAlert(elId, msg, type) {
    const el = document.getElementById(elId);
    if (!el) return;
    el.textContent = msg;
    el.className = "form-alert " + (type || "error");
  },
  hideFormAlert(elId) {
    const el = document.getElementById(elId);
    if (el) { el.className = "form-alert"; el.textContent = ""; }
  },
  avatarChip(user, size) {
    // การ์ดอวาตาร์กลม (emoji + สี + ไอเท็มที่สวม)
    const colors = {
      "bg-amber-300": "#fcd34d", "bg-red-300": "#fca5a5", "bg-orange-300": "#fdba74",
      "bg-lime-300": "#bef264", "bg-emerald-300": "#6ee7b7", "bg-sky-300": "#7dd3fc",
      "bg-indigo-300": "#a5b4fc", "bg-fuchsia-300": "#f0abfc", "bg-rose-300": "#fda4af",
      "bg-zinc-300": "#d4d4d8"
    };
    const color = colors[user && user.avatarColor] || "#fcd34d";
    const acc = BXAvatar.equippedEmojiOf(user);
    const face = (user && user.avatarEmoji) || ((user && (user.display || user.username)) || "B").charAt(0).toUpperCase();
    return '<span class="avatar-chip" style="width:' + size + 'px;height:' + size + 'px;background:' + color + ';font-size:' + Math.round(size * 0.46) + 'px">' + BXUI.escapeHtml(face) + BXUI.escapeHtml(acc) + "</span>";
  }
};
