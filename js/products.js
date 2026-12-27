/* ============================================================
   GameShop — products.js
   ข้อมูลสินค้า: เพิ่ม แก้ไข ลบ ค้นหา และแม่แบบการ์ดสินค้า
   ============================================================ */
"use strict";

const GSProducts = {
  all() { return GSStorage.get(GS_CONFIG.keys.products, []); },
  save(list) { GSStorage.set(GS_CONFIG.keys.products, list); },

  byId(id) {
    return this.all().find(function (p) { return p.id === id; }) || null;
  },

  bySeller(sellerId) {
    return this.all().filter(function (p) { return p.sellerId === sellerId && p.status !== "removed"; });
  },

  /* เพิ่มสินค้าใหม่ (ใช้โดยหน้าผู้ขาย) */
  add(f) {
    const list = this.all();
    const p = {
      id: GSStorage.uid("prod"),
      title: String(f.title || "").trim(),
      category: f.category || "item",
      price: Math.max(0, Number(f.price) || 0),
      desc: String(f.desc || "").trim(),
      stock: Math.max(1, Number(f.stock) || 1),
      color: f.color || this.randomColor(),
      sellerId: f.sellerId,
      sellerName: f.sellerName,
      status: "selling",   /* selling | sold_out | removed */
      likes: 0,
      sold: 0,
      createdAt: Date.now()
    };
    list.unshift(p);
    this.save(list);
    return p;
  },

  update(id, patch) {
    const list = this.all();
    const p = list.find(function (x) { return x.id === id; });
    if (!p) return null;
    Object.assign(p, patch);
    this.save(list);
    return p;
  },

  remove(id) {
    this.save(this.all().filter(function (p) { return p.id !== id; }));
  },

  /* ค้นหา + กรองหมวดหมู่ */
  search(q, cat) {
    let list = this.all().filter(function (p) { return p.status !== "removed"; });
    if (cat) list = list.filter(function (p) { return p.category === cat; });
    if (q) {
      const s = String(q).toLowerCase();
      list = list.filter(function (p) {
        return (p.title + " " + p.desc + " " + p.sellerName).toLowerCase().indexOf(s) >= 0;
      });
    }
    return list;
  },

  categoryName(catId) {
    const c = GS_CONFIG.categories.find(function (x) { return x.id === catId; });
    return c ? c.name : catId;
  },

  isOnSale(p) {
    return p.status === "selling" && p.stock > 0;
  },

  randomColor() {
    const colors = ["#7c3aed", "#6366f1", "#0ea5e9", "#10b981", "#f59e0b", "#ef4444", "#ec4899", "#8b5cf6"];
    return colors[Math.floor(Math.random() * colors.length)];
  },

  thumbInitial(title) {
    return String(title || "?").trim().charAt(0).toUpperCase();
  },

  /* ---------- แม่แบบการ์ดสินค้า (ใช้ทุกหน้า) ---------- */
  cardHtml(p) {
    const liked = GSLikes.isLiked(p.id);
    return '<div class="product-card" onclick="GSRouter.navigate(\'product\',\'' + p.id + '\')">' +
      '<div class="product-thumb" style="background:linear-gradient(135deg,' + p.color + ',' + p.color + 'cc)">' +
        GSUI.escapeHtml(this.thumbInitial(p.title)) +
      '</div>' +
      '<div class="product-body">' +
        '<div class="product-title">' + GSUI.escapeHtml(p.title) + '</div>' +
        '<div class="product-price">' + GSUI.formatPrice(p.price) + '</div>' +
        '<div class="product-meta">' +
          '<span class="seller">' + GSUI.escapeHtml(p.sellerName) + '</span>' +
          '<button class="like-btn ' + (liked ? "liked" : "") + '" data-like-id="' + p.id + '" ' +
            'onclick="event.stopPropagation(); GSLikes.toggle(\'' + p.id + '\')" title="กดถูกใจ">' +
            GSUI.icon("heart") + ' <span class="like-count">' + (p.likes || 0) + '</span>' +
          '</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }
};
