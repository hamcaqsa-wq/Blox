/* ============================================================
   GameShop — likes.js
   ระบบกดถูกใจสินค้า — เก็บตามผู้ใช้ที่ล็อกอิน หรือตามเครื่อง (guest)
   ============================================================ */
"use strict";

const GSLikes = {
  /* รูปแบบข้อมูล: { "user:xxx": [prodId, ...], "guest:yyy": [...] } */
  index() { return GSStorage.get(GS_CONFIG.keys.likes, {}); },

  viewerKey() {
    const u = GSAuth.currentUser();
    if (u) return "user:" + u.id;
    let g = localStorage.getItem(GS_CONFIG.keys.guest);
    if (!g) {
      g = GSStorage.uid("guest");
      localStorage.setItem(GS_CONFIG.keys.guest, g);
    }
    return "guest:" + g;
  },

  isLiked(pid) {
    const arr = this.index()[this.viewerKey()] || [];
    return arr.indexOf(pid) >= 0;
  },

  likedProductIds() {
    const arr = this.index()[this.viewerKey()] || [];
    return arr.filter(function (pid) { return !!GSProducts.byId(pid); });
  },

  toggle(pid) {
    const idx = this.index();
    const key = this.viewerKey();
    const arr = idx[key] || [];
    const i = arr.indexOf(pid);
    const liked = i < 0;
    if (liked) arr.push(pid); else arr.splice(i, 1);
    idx[key] = arr;
    GSStorage.set(GS_CONFIG.keys.likes, idx);

    /* อัปเดตตัวนับบนสินค้า */
    const p = GSProducts.byId(pid);
    if (p) {
      p.likes = Math.max(0, (p.likes || 0) + (liked ? 1 : -1));
      GSProducts.save(GSProducts.all());
    }

    /* อัปเดตปุ่มบนหน้าจอทันที โดยไม่ต้องโหลดหน้าใหม่ */
    document.querySelectorAll('[data-like-id="' + pid + '"]').forEach(function (btn) {
      btn.classList.toggle("liked", liked);
      const c = btn.querySelector(".like-count");
      if (c && p) c.textContent = p.likes || 0;
    });

    if (liked) GSUI.toast("เพิ่มในรายการถูกใจแล้ว", "success");
    else GSUI.toast("เอาออกจากรายการถูกใจแล้ว");

    /* ถ้าอยู่หน้ารายการถูกใจ ให้วาดหน้าใหม่เพื่อเอาการ์ดออก */
    if (GSRouter.parse().name === "likes") GSRouter.render();
  }
};
