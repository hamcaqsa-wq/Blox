// =============================================================
// BLOX — mobile.js
// เวอร์ชันมือถือ: เมนูเลื่อน (drawer) แฮมเบอร์เกอร์ + ไฮไลต์เมนูที่กำลังใช้
// =============================================================

const BXMobile = {
  menuItems: [
    ["home", "🏠", "หน้าหลัก"],
    ["games", "🎮", "เกม"],
    ["market", "🛒", "มาร์เก็ตเพลส"],
    ["inventory", "🎒", "คลังไอเท็ม"],
    ["avatar", "👕", "อวาตาร์"],
    ["currency", "💰", "Blox (เหรียญ)"],
    ["friends", "👥", "เพื่อน"],
    ["messages", "💬", "ข้อความ"],
    ["trade", "🔄", "การแลกเปลี่ยน"],
    ["groups", "🏛️", "ชุมชน"],
    ["blog", "📰", "ห้องข่าว"],
    ["charts", "🏆", "อันดับ"],
    ["app", "📥", "แอปดาวน์โหลด (EXE/APK)"],
    ["backup", "📤", "สำรอง/ย้ายบัญชี"],
    ["plus", "💠", "BLOX Plus"],
    ["profile", "👤", "โปรไฟล์"]
  ],

  init() {
    const btn = document.getElementById("hamburgerBtn");
    const closeBtn = document.getElementById("drawerCloseBtn");
    const overlay = document.getElementById("drawerOverlay");
    if (btn) btn.addEventListener("click", () => this.open());
    if (closeBtn) closeBtn.addEventListener("click", () => this.close());
    if (overlay) overlay.addEventListener("click", () => this.close());
  },

  isOpen() {
    const d = document.getElementById("mobileDrawer");
    return Boolean(d && d.classList.contains("open"));
  },

  renderMenu() {
    const links = document.getElementById("drawerLinks");
    const userBox = document.getElementById("drawerUser");
    if (!links) return;
    const session = BXAuth.currentUser();
    const unread = BXFriends.unreadCount() + BXTrade.unreadCount();

    let html = this.menuItems
      .map((m) => {
        const badge = m[0] === "messages" && unread > 0
          ? '<span class="badge badge-blue">' + unread + "</span>"
          : "";
        return '<a href="#/' + m[0] + '"><span>' + m[1] + "</span> " + BXUI.escapeHtml(m[2]) + " " + badge + "</a>";
      })
      .join("");

    if (session && BXAuth.isOwner()) {
      html += '<div class="divider"></div><a href="#/owner" class="owner-link">👑 ควบคุมระบบ (Owner)</a>';
    }
    links.innerHTML = html;

    if (userBox && session) {
      userBox.innerHTML =
        '<div class="name">' + BXUI.escapeHtml(session.display || session.username) + "</div>" +
        '<div class="sub">@' + BXUI.escapeHtml(session.username.toLowerCase()) + " • มีเหรียญ " + BXUI.formatNum(session.balance) + " เหรียญ</div>";
    }
  },

  open() {
    this.renderMenu();
    const d = document.getElementById("mobileDrawer");
    const ov = document.getElementById("drawerOverlay");
    if (d) d.classList.add("open");
    if (ov) ov.classList.add("show");
  },

  close() {
    const d = document.getElementById("mobileDrawer");
    const ov = document.getElementById("drawerOverlay");
    if (d) d.classList.remove("open");
    if (ov) ov.classList.remove("show");
  },

  // ไฮไลต์ลิงก์เมนูข้าง + แถบบน + แถบล่างตามหน้าที่กำลังเปิด
  syncNav(name) {
    document.querySelectorAll(".main-nav a").forEach((a) => {
      a.classList.toggle("active", a.getAttribute("data-nav") === name);
    });
    document.querySelectorAll(".bottom-nav a").forEach((a) => {
      a.classList.toggle("active", a.getAttribute("data-bnav") === name);
    });
    document.querySelectorAll(".drawer-links a").forEach((a) => {
      const href = a.getAttribute("href") || "";
      a.classList.toggle("active", href === "#/" + name);
    });
  }
};
