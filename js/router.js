/* ============================================================
   GameShop — router.js
   ระบบเปลี่ยนหน้าแบบ hash รวมกับโครงเดียว (SPA)
   เช่น #/home, #/catalog/topup, #/product/prod_123
   ============================================================ */
"use strict";

const GSRouter = {
  /* ทะเบียนหน้าทั้งหมด — แต่ละไฟล์ใน js/pages/ จะมา register เอง */
  routes: {},

  register(name, page) {
    this.routes[name] = page;
  },

  /* แยก hash ปัจจุบันเป็นชื่อหน้า + พารามิเตอร์ */
  parse() {
    const h = location.hash.replace(/^#\/?/, "");
    const parts = h.split("/").filter(Boolean);
    return { name: parts[0] || "home", param: parts[1] || null };
  },

  /* ไปหน้าอื่น เช่น GSRouter.navigate("product", "prod_123") */
  navigate(name, param) {
    location.hash = "#/" + name + (param ? "/" + param : "");
  },

  /* วาดหน้าปัจจุบันลงใน #app */
  render() {
    const parsed = this.parse();
    const route = this.routes[parsed.name] || this.routes.home;
    const app = document.getElementById("app");

    if (typeof GSMobile !== "undefined") GSMobile.close();
    window.scrollTo(0, 0);
    document.title = (route.title || "GameShop") + " — GameShop";

    route.render(app, parsed.param);
    GSMain.syncNav(parsed.name);
  }
};

window.addEventListener("hashchange", function () {
  GSRouter.render();
});
