// =============================================================
// BLOX — pages/games-pages.js
// หน้าเกม: แบนเนอร์เกมฮีต + เกมทั้งหมด (กดการ์ด = หน้าโหลดก่อนเข้าเกม)
// =============================================================

(function () {
  BXRouter.register("games", function (app) {
    if (!BXAuth.isLoggedIn()) return BXRouter.navigate("login");
    const hero = BXGames.list.find((g) => g.hot) || BXGames.list[0];

    app.innerHTML =
      '<div class="section">' +
      '<h1 class="page-title">🎮 เกม</h1>' +
      '<p class="page-sub">เลือกเกมที่อยากเล่น กดที่การ์ดเพื่อเข้าเกมได้เลย (มีหน้าโหลดก่อนเข้าเหมือน Roblox)</p>' +

      (hero
        ? '<div class="games-hero" onclick="BXGames.open(\'' + hero.id + '\')">' +
          '<img src="' + hero.thumb + '" alt="' + BXUI.escapeHtml(hero.name) + '">' +
          '<div class="gh-shade"></div>' +
          '<div class="gh-text">' +
          "<h2>" + BXUI.escapeHtml(hero.name) + "</h2>" +
          "<p>" + BXUI.escapeHtml(hero.desc) + "</p>" +
          '<span class="gh-stats">● ' + BXUI.formatPlaying(BXGames.playingCount(hero)) + " กำลังเล่น • 👍 " + hero.rating + "%</span>" +
          "</div>" +
          '<div class="gh-btns">' +
          '<button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); BXGames.open(\'' + hero.id + '\')">▶ เล่นเลย</button>' +
          '<button class="btn btn-ghost btn-sm" onclick="event.stopPropagation(); BXGames.download(\'' + hero.id + '\')">⬇ ดาวน์โหลดเกม</button>' +
          "</div>" +
          "</div>"
        : "") +

      '<div class="section-head"><h2>เกมทั้งหมด</h2></div>' +
      '<div class="grid-games">' + BXGames.list.map((g) => BXGames.cardHtml(g)).join("") + "</div>" +

      '<div class="panel" style="margin-top:22px;background:linear-gradient(135deg,#eef3ff,#dfe9ff)">' +
      "<h3>⬇ ดาวน์โหลดเกม (ก็อปทั้งเว็บเกมมาเป็นไฟล์เดียว)</h3>" +
      '<p class="text-muted" style="font-size:14px;line-height:1.8;margin:0 0 12px">กดปุ่มด้านล่างเพื่อดาวน์โหลดเกมทั้งหน้าเว็บมาเป็นไฟล์เดียว — กราฟิก เสียง และตัวเกมฝังในไฟล์ครบ 100% ดับเบิลคลิกไฟล์ที่ได้เพื่อเล่นได้ทันที แม้ไม่มีอินเทอร์เน็ต</p>' +
      '<button class="btn btn-primary btn-sm" onclick="BXGames.download(\'metro-dash\')">⬇ ดาวน์โหลด METRO DASH (.html)</button>' +
      '<p class="text-muted" id="gameDownloadStatus" style="font-size:13px;margin:10px 0 0"></p>' +
      "</div>" +
      "</div>";
  });
})();
