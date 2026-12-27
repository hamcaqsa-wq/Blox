// =============================================================
// BLOX — config.js
// ค่าคงที่ของทั้งเว็บ: ชื่อ คีย์เก็บข้อมูล URL แอป/เกม รายการเมนู
// =============================================================

const BX_CONFIG = {
  appName: "BLOX",
  ownerUsername: "BLOX", // ชื่อเจ้าของระบบ (เทียบแบบไม่สนตัวพิมพ์เล็ก/ใหญ่)
  reservedNames: ["admin", "system", "builderman", "moderator"],
  dailyBonus: 100,
  joinGroupCost: 100,
  keys: {
    users: "blox2_users_v1",
    session: "blox2_session_v1",
    site: "blox2_site_v1",
    friends: "blox2_friends_v1",
    groups: "blox2_groups_v1",
    blog: "blox2_blog_v1",
    trades: "blox2_trades_v1",
    tradesSeen: "blox2_trades_seen_v1",
    daily: "blox2_daily_v1",
    bg: "blox2_bg_v1",
    lastRoute: "blox2_route_v1"
  },
  exeAppUrl: "https://github.com/hamcaqsa-wq/Blox/releases/latest/download/BLOX-Updater.exe",
  apkAppUrl: "https://github.com/hamcaqsa-wq/Blox/releases/latest/download/BLOX.apk",
  exeAppSize: "7.7 MB • Windows 7/8/10/11 (64-bit) • ไม่ต้องติดตั้ง ดับเบิลคลิกใช้ได้เลย (พิมพ์ 0 เพื่อปิดโปรแกรม)",
  apkAppSize: "9 KB • Android 5.0+ • ติดตั้งครั้งเดียว มีไอคอน BLOX บนหน้าจอโหมเหมือนแอปจริง",
  // เกม METRO DASH — เล่นจากไฟล์ในโฟลเดอร์เดียวกัน ถ้าไม่มีไฟล์ให้เด้งไปเว็บ netlify
  gameFile: "METRO-DASH.html",
  gameOnlineUrl: "https://fascinating-choux-de2725.netlify.app",
  defaultBg: "blox-bg.jpg",
  presetBackgrounds: [
    { name: "ท้องฟ้ายามเช้า", url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1600&q=80" },
    { name: "เมืองยามค่ำคืน", url: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1600&q=80" },
    { name: "หมู่เมฆ", url: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1600&q=80" },
    { name: "ภูเขา", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&q=80" },
    { name: "อวกาศ", url: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1600&q=80" },
    { name: "เกม pixabay", url: "https://cdn.pixabay.com/photo/2022/01/11/12/16/abstract-6930156_1280.jpg" }
  ]
};
