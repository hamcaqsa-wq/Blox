// =============================================================
// BLOX — avatar.js
// ระบบอวาตาร์: เลือกสี + อิโมจิ (ตัวอักษรพิเศษได้) + ไอเท็มสวม
// =============================================================

const BXAvatar = {
  colors: [
    { cls: "bg-amber-300", hex: "#fcd34d" },
    { cls: "bg-red-300", hex: "#fca5a5" },
    { cls: "bg-orange-300", hex: "#fdba74" },
    { cls: "bg-lime-300", hex: "#bef264" },
    { cls: "bg-emerald-300", hex: "#6ee7b7" },
    { cls: "bg-sky-300", hex: "#7dd3fc" },
    { cls: "bg-indigo-300", hex: "#a5b4fc" },
    { cls: "bg-fuchsia-300", hex: "#f0abfc" },
    { cls: "bg-rose-300", hex: "#fda4af" },
    { cls: "bg-zinc-300", hex: "#d4d4d8" }
  ],
  quickEmojis: ["😀", "😎", "🐉", "👑", "⭐", "🔥", "🎮", "🦖", "💎", "👻", "🐱", "🤖"],
  hexOf(cls) {
    const c = this.colors.find((x) => x.cls === cls);
    return c ? c.hex : "#fcd34d";
  },
  equippedEmojiOf(user) {
    if (user && user.equippedItem) {
      const item = BXMarket.itemById(user.equippedItem);
      if (item) return item.emoji;
    }
    return "";
  },
  faceOf(user) {
    return (user && user.avatarEmoji) || ((user && (user.display || user.username)) || "B").charAt(0).toUpperCase();
  },
  save(colorCls, emoji) {
    BXAuth.updateUser({
      avatarColor: colorCls || "bg-amber-300",
      avatarEmoji: emoji || ""
    });
  }
};
