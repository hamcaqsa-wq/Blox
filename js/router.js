// =============================================================
// BLOX — router.js
// SPA แบบ hash router: จัดการหน้า #/home #/games #/market ... เหมือนเดิมทุกแท็บ
// =============================================================

const BXRouter = {
  routes: {},
  current: null,

  register(name, renderFn) {
    this.routes[name] = renderFn;
  },

  parse() {
    const hash = (location.hash || "#/home").replace(/^#\/?/, "");
    const parts = hash.split("/").filter(Boolean);
    const name = parts[0] || "home";
    return { name: name, param: parts.slice(1).join("/") || null };
  },

  navigate(name, param) {
    const target = "#/" + name + (param ? "/" + param : "");
    if (location.hash === target) {
      this.render();
    } else {
      location.hash = target;
    }
  },

  render() {
    const route = this.parse();
    const app = document.getElementById("app");
    if (!app) return;

    // ปิดเมนูมือถือ + โมดัล + เครื่องเล่นเกมทุกครั้งที่เปลี่ยนหน้า
    if (typeof BXMobile !== "undefined") BXMobile.close();
    BXUI.closeModal();

    // หน้า login/register ใช้ได้เฉพาะตอนยังไม่ล็อกอิน / ที่เหลือต้องล็อกอินก่อน
    const guestPages = ["login", "register"];
    const loggedIn = BXAuth.isLoggedIn();
    let name = route.name;

    if (!loggedIn && guestPages.indexOf(name) === -1) name = "login";
    if (loggedIn && guestPages.indexOf(name) !== -1) name = "home";
    if (name === "owner" && !BXAuth.isOwner()) name = "home";

    BXStorage.set(BX_CONFIG.keys.lastRoute, name);
    BXMobile.syncNav(name);
    BXGames.closePlayer();

    const renderFn = this.routes[name];
    if (renderFn) {
      renderFn(app, route.param);
      window.scrollTo(0, 0);
    } else {
      app.innerHTML =
        '<div class="section"><div class="empty-state"><div class="big">404</div>' +
        "<p>ไม่พบหน้าที่คุณกำลังมองหา</p>" +
        '<a class="btn btn-primary btn-sm" href="#/home">กลับหน้าหลัก</a></div></div>';
    }
    this.current = name;
  },

  init() {
    window.addEventListener("hashchange", () => this.render());
    if (!location.hash) location.hash = "#/home";
    this.render();
  }
};
