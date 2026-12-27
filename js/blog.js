// =============================================================
// BLOX — blog.js
// ห้องข่าว: เจ้าของระบบ (BLOX) โพสต์ได้ คนอื่นอ่านได้
// =============================================================

const BXBlog = {
  posts() {
    return BXStorage.get(BX_CONFIG.keys.blog, []);
  },
  publish(text) {
    if (!BXAuth.isOwner()) return { ok: false, error: "เฉพาะเจ้าของระบบเท่านั้น" };
    text = (text || "").trim();
    if (!text) return { ok: false, error: "พิมพ์เนื้อหาข่าวก่อนเผยแพร่" };
    const posts = this.posts();
    posts.push({ text: text, at: new Date().toISOString() });
    BXStorage.set(BX_CONFIG.keys.blog, posts);
    return { ok: true };
  }
};
