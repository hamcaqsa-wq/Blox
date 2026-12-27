// =============================================================
// BLOX — pages/market-pages.js
// หน้ามาร์เก็ตเพลส (ซื้อไอเท็ม) และคลังไอเท็ม (สวม/เลิกสวม)
// =============================================================

(function () {
  BXRouter.register("market", function (app) {
    const user = BXAuth.currentUser();
    if (!user) return BXRouter.navigate("login");
    const owned = user.items || [];
    const RARITY_BADGE = {
      common: "rarity-badge-common",
      rare: "rarity-badge-rare",
      epic: "rarity-badge-epic",
      legendary: "rarity-badge-legendary"
    };

    const cards = BXMarket.items
      .map(function (item) {
        const hasIt = owned.indexOf(item.id) !== -1;
        const canAfford = (user.balance || 0) >= item.price;
        return (
          '<div class="item-card rar-' + item.rarity + '">' +
          '<span class="rarity-tag ' + RARITY_BADGE[item.rarity] + '">' + BXMarket.rarityLabels[item.rarity] + "</span>" +
          '<div class="item-emoji">' + item.emoji + "</div>" +
          '<p class="item-name">' + BXUI.escapeHtml(item.name) + "</p>" +
          '<p class="item-price">' + item.price.toLocaleString() + " เหรียญ</p>" +
          (hasIt
            ? '<span class="badge badge-green">✓ ซื้อแล้ว</span>'
            : '<button class="btn btn-sm ' + (canAfford ? "btn-primary" : "btn-gray") + '" style="width:100%" onclick="BXMarketPage.afterBuy(\'' + item.id + '\')" ' +
              (!canAfford ? " disabled" : "") +
              ">ซื้อ</button>") +
          "</div>"
        );
      })
      .join("");

    app.innerHTML =
      '<div class="section">' +
      '<div class="section-head"><h1 class="page-title">🛒 มาร์เก็ตเพลส</h1>' +
      '<a class="coin-chip" href="#/currency"><span class="coin-mark"></span>' + BXUI.formatNum(user.balance) + "</a></div>" +
      '<p class="page-sub">สะสมเหรียญแล้วมาแต่งอวาตาร์กัน — ไอเท็มที่ซื้อแล้วสวมได้ที่หน้าอวาตาร์และคลังไอเท็ม</p>' +
      '<div class="grid-items">' + cards + "</div>" +
      "</div>";
  });

  BXRouter.register("inventory", function (app) {
    const user = BXAuth.currentUser();
    if (!user) return BXRouter.navigate("login");
    const items = (user.items || [])
      .map((id) => BXMarket.itemById(id))
      .filter(Boolean);

    const cards = items
      .map(function (item) {
        const equipped = user.equippedItem === item.id;
        return (
          '<div class="item-card ' + (equipped ? "equipped" : "") + '">' +
          (equipped ? '<span class="rarity-tag rarity-badge-legendary" style="right:8px;left:auto">กำลังสวม</span>' : "") +
          '<div class="item-emoji">' + item.emoji + "</div>" +
          '<p class="item-name">' + BXUI.escapeHtml(item.name) + "</p>" +
          '<button class="btn btn-sm ' + (equipped ? "btn-gray" : "btn-primary") + '" style="width:100%;margin-top:8px" onclick="BXMarketPage.' +
          (equipped ? "unequip()" : "equip('" + item.id + "')") +
          '">' +
          (equipped ? "เลิกสวม" : "สวมใส่") +
          "</button>" +
          "</div>"
        );
      })
      .join("");

    app.innerHTML =
      '<div class="section">' +
      '<h1 class="page-title">🎒 คลังไอเท็ม</h1>' +
      '<p class="page-sub">ไอเท็มที่คุณเป็นเจ้าของทั้งหมด — สวมได้ 1 ชิ้น (จะติดข้างหน้าอวาตาร์ของคุณทุกจุด)</p>' +
      (items.length
        ? '<div class="grid-items">' + cards + "</div>"
        : '<div class="empty-state"><div class="big">🎒</div><p>ยังไม่มีไอเท็ม — ไปซื้อที่มาร์เก็ตเพลสสิ!</p><a class="btn btn-primary btn-sm" href="#/market">ไปมาร์เก็ตเพลส</a></div>') +
      "</div>";
  });

  // ตัวช่วยให้ปุ่มซื้อ/สวม รีเฟรชหน้าทันที
  window.BXMarketPage = {
    afterBuy(itemId) {
      const result = BXMarket.buy(itemId);
      if (result.ok) BXUI.toast("ซื้อ " + result.item.name + " สำเร็จ!", "success");
      else BXUI.toast(result.error, "error");
      BXRouter.render();
    },
    equip(itemId) {
      BXMarket.equip(itemId);
      BXUI.toast("สวม " + (BXMarket.itemById(itemId) || {}).name + " แล้ว!", "success");
      BXRouter.render();
    },
    unequip() {
      BXMarket.unequip();
      BXUI.toast("เลิกสวมไอเท็มแล้ว", "success");
      BXRouter.render();
    }
  };
})();
