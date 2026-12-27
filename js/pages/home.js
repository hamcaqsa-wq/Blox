// =============================================================
// BLOX — pages/home.js
// หน้าหลัก: แบนเนอร์ผู้ใช้ + สถิติ (เหรียญ/เพื่อน/ไอเท็ม/กลุ่ม)
// เกมแนะนำ + เกมยอดนิยม + ลิงก์เด่น (แอป / โบนัสรายวัน)
// =============================================================

(function () {
  BXRouter.register("home", function (app) {
    const user = BXAuth.currentUser();
    if (!user) return BXRouter.navigate("login");

    const hasBg = BXBackground.savedBg() ? true : false;
    const friendsCount = BXFriends.record(user.username).record.friends.length;
    const itemsCount = (user.items || []).length;
    const groupsCount = BXGroups.myGroupCount();

    const statCard = (num, label, href) =>
      '<a class="stat-card" href="' + href + '"><div class="stat-num">' + num + '</div><div class="stat-label">' + label + "</div></a>";

    app.innerHTML =
      '<section class="hero has-bg">' +
      '<img id="heroBgImg" class="hero-bg-img" alt="พื้นหลัง" style="display:' + (hasBg ? "block" : "none") + '">' +
      '<canvas id="classicCanvas" width="1280" height="720" class="hero-bg-img" style="display:' + (hasBg ? "none" : "block") + '"></canvas>' +
      '<div class="hero-bg-shade"></div>' +
      '<div class="hero-inner">' +
      '<div class="hero-user-line">' + BXUI.avatarChip(user, 30) +
      "<span>" + BXUI.escapeHtml(user.display || user.username) + "</span>" +
      '<span style="opacity:.85">◆ ' + BXUI.formatNum(user.balance) + " เหรียญ</span>" +
      "</div>" +
      "<h1>Your next favorite game is here.</h1>" +
      "<p>Jump in with friends on BLOX — เล่นเกม เก็บเหรียญ แต่งอวาตาร์ เพิ่มเพื่อน และอีกเพียบในที่เดียว</p>" +
      '<div class="hero-actions">' +
      '<a class="btn btn-primary" href="#/games">🎮 เล่นเลย</a>' +
      '<a class="btn btn-ghost" href="#/currency">💰 รับโบนัสรายวัน</a>' +
      "</div>" +
      "</div></section>" +

      '<div class="section">' +
      '<div class="stat-row">' +
      statCard(BXUI.formatNum(user.balance), "เหรียญ Blox", "#/currency") +
      statCard(friendsCount, "เพื่อน", "#/friends") +
      statCard(itemsCount, "ไอเท็มในคลัง", "#/inventory") +
      statCard(groupsCount, "กลุ่มที่เข้าร่วม", "#/groups") +
      "</div>" +
      "</div>" +

      '<div class="section">' +
      '<div class="section-head"><h2>แนะนำสำหรับคุณ</h2><a class="see-all" href="#/games">ดูเกมทั้งหมด ›</a></div>' +
      '<div class="grid-games">' + BXGames.list.map((g) => BXGames.cardHtml(g)).join("") + "</div>" +
      "</div>" +

      '<div class="section">' +
      '<div class="section-head"><h2>ยอดนิยม</h2><a class="see-all" href="#/charts">ดูอันดับ ›</a></div>' +
      '<div class="grid-games">' +
      BXGames.list.slice().sort((a, b) => b.rating - a.rating).map((g) => BXGames.cardHtml(g)).join("") +
      "</div>" +
      "</div>" +

      '<div class="section">' +
      '<div class="panel" style="background:linear-gradient(135deg,#eef3ff,#dfe9ff)">' +
      "<h3>⬇ ดาวน์โหลดเกม (ก็อปทั้งเว็บเกมมาเป็นไฟล์เดียว)</h3>" +
      '<p class="text-muted" style="font-size:14px;line-height:1.8;margin:0 0 12px">กดปุ่มด้านล่างเพื่อดาวน์โหลดเกมทั้งหน้าเว็บมาเป็นไฟล์เดียว — กราฟิก เสียง และตัวเกมฝังในไฟล์ครบ 100% ดับเบิลคลิกไฟล์ที่ได้เพื่อเล่นได้ทันที แม้ไม่มีอินเทอร์เน็ต</p>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
      '<button class="btn btn-primary btn-sm" onclick="BXGames.download(\'metro-dash\')">⬇ ดาวน์โหลด METRO DASH (.html)</button>' +
      '<a class="btn btn-outline btn-sm" href="#/app">📥 โหลดแอป EXE/APK อัปเดตเกม/เว็บ</a>' +
      "</div>" +
      '<p class="text-muted" id="gameDownloadStatus" style="font-size:13px;margin:10px 0 0"></p>' +
      "</div>" +
      "</div>";

    BXBackground.applySaved();
  });
})();
