/* ============================================================
   GameShop — ui.js
   ตัวช่วยแสดงผล: เปลี่ยนข้อความปลอดภัย, จัดรูปเงิน, toast, modal, ไอคอน
   ============================================================ */
"use strict";

const GSUI = {
  /* กัน XSS — ใช้ครองข้อความที่ผู้ใช้พิมพ์ทุกครั้งก่อนใส่ใน innerHTML */
  escapeHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  },

  /* จัดรูปราคา เช่น 1290 → ฿1,290 */
  formatPrice(n) {
    return GS_CONFIG.currency + Number(n || 0).toLocaleString("th-TH");
  },

  /* เวลาแบบสั้น เช่น 5 นาทีที่แล้ว */
  timeAgo(ts) {
    const diff = Date.now() - Number(ts || 0);
    const m = Math.floor(diff / 60000);
    if (m < 1) return "เมื่อสักครู่";
    if (m < 60) return m + " นาทีที่แล้ว";
    const h = Math.floor(m / 60);
    if (h < 24) return h + " ชั่วโมงที่แล้ว";
    const d = Math.floor(h / 24);
    if (d < 30) return d + " วันที่แล้ว";
    return new Date(ts).toLocaleDateString("th-TH");
  },

  /* ข้อความแจ้งเตือนลอยด้านบน */
  toast(msg, type) {
    let wrap = document.getElementById("toastWrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "toastWrap";
      wrap.className = "toast-wrap";
      document.body.appendChild(wrap);
    }
    const t = document.createElement("div");
    t.className = "toast" + (type ? " " + type : "");
    t.textContent = msg;
    wrap.appendChild(t);
    setTimeout(function () {
      t.style.transition = "opacity .3s";
      t.style.opacity = "0";
      setTimeout(function () { t.remove(); }, 320);
    }, 2400);
  },

  /* โมดัลทั่วไป — ใส่ HTML ที่เตรียมไว้ */
  openModal(html) {
    document.getElementById("gsModalContent").innerHTML = html;
    document.getElementById("gsModal").classList.add("show");
  },

  closeModal() {
    document.getElementById("gsModal").classList.remove("show");
  },

  /* กล่องยืนยัน (คืน Promise<boolean>) */
  confirm(title, text) {
    return new Promise(function (resolve) {
      GSUI.openModal(
        "<h3>" + GSUI.escapeHtml(title) + "</h3>" +
        '<p class="text-muted">' + GSUI.escapeHtml(text || "") + "</p>" +
        '<div class="modal-actions">' +
        '<button class="btn btn-gray" id="gsModalCancel">ยกเลิก</button>' +
        '<button class="btn btn-primary" id="gsModalOk">ตกลง</button>' +
        "</div>"
      );
      document.getElementById("gsModalOk").onclick = function () {
        GSUI.closeModal();
        resolve(true);
      };
      document.getElementById("gsModalCancel").onclick = function () {
        GSUI.closeModal();
        resolve(false);
      };
    });
  },

  /* ไอคอน SVG ขนาดเล็ก (ไม่ใช้อิโมจิ) */
  icon(name) {
    const icons = {
      heart: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.7-10-9.3C.6 8.6 2.6 5 6.2 5c2 0 3.4 1 4.3 2.4h1c.9-1.4 2.3-2.4 4.3-2.4 3.6 0 5.6 3.6 4.2 6.7C19.5 16.3 12 21 12 21z"/></svg>',
      coin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 5v1.5c1.7.3 3 1.4 3 3h-2c0-.8-.9-1.5-2-1.5s-2 .7-2 1.5.9 1.3 2 1.5c2.3.3 4 1.3 4 3.2 0 1.6-1.3 2.6-3 2.8V20h-2v-1.5c-1.7-.3-3-1.4-3-3h2c0 .8.9 1.5 2 1.5s2-.7 2-1.5-.9-1.3-2-1.5c-2.3-.3-4-1.3-4-3.2 0-1.6 1.3-2.6 3-2.8V7h2z"/></svg>',
      box: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 2 7v10l10 5 10-5V7l-10-5zm0 2.2L19.5 8 12 11.8 4.5 8 12 4.2z"/></svg>'
    };
    return icons[name] || "";
  }
};
