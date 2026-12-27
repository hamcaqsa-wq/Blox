// =============================================================
// BLOX — pages/user-pages.js
// หน้าโปรไฟล์ / อวาตาร์ / Blox (เหรียญ + โบนัสรายวัน)
// =============================================================

(function () {
  BXRouter.register("profile", function (app) {
    const user = BXAuth.currentUser();
    if (!user) return BXRouter.navigate("login");
    const friendsCount = BXFriends.record(user.username).record.friends.length;
    const groupsCount = BXGroups.myGroupCount();
    const myTrades = BXTrade.myTrades().length;
    const items = (user.items || []).map((id) => BXMarket.itemById(id)).filter(Boolean);

    const itemChips = items.length
      ? items
          .map(function (item) {
            const eq = user.equippedItem === item.id;
            return '<span class="badge ' + (eq ? "badge-amber" : "badge-gray") + '">' + item.emoji + " " + BXUI.escapeHtml(item.name) + (eq ? " (สวมอยู่)" : "") + "</span>";
          })
          .join(" ")
      : '<span class="text-muted" style="font-size:13.5px">ยังไม่มีไอเท็ม — ไปซื้อที่มาร์เก็ตเพลสสิ!</span>';

    const tradeRows = myTrades
      ? BXTrade.myTrades()
          .map(function (t) {
            const dir = t.from === user.username.toLowerCase() ? "ส่งให้" : "รับจาก";
            const other = t.from === user.username.toLowerCase() ? t.toName : t.fromName;
            const sign = t.from === user.username.toLowerCase() ? "-" : "+";
            const color = t.from === user.username.toLowerCase() ? "color:var(--bx-danger)" : "color:var(--bx-success)";
            return '<div class="item-row"><div class="item-main"><div class="t">' + dir + " " + BXUI.escapeHtml(other) + '</div><div class="m">' + BXUI.dateStr(t.at) + "</div></div>" +
              '<div class="rank-coins" style="' + color + '">' + sign + t.amount.toLocaleString() + " เหรียญ</div></div>";
          })
          .join("")
      : '<p class="text-muted" style="font-size:13.5px">ยังไม่มีประวัติโอนเหรียญ</p>';

    app.innerHTML =
      '<div class="section">' +
      '<div class="panel">' +
      '<div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap">' +
      BXUI.avatarChip(user, 80) +
      "<div>" +
      '<h1 class="page-title" style="margin:0">' + BXUI.escapeHtml(user.display || user.username) +
      (BXAuth.isOwner() ? ' <span class="badge-owner">OWNER 👑</span>' : "") +
      "</h1>" +
      '<p class="text-muted" style="margin:4px 0 0">@' + BXUI.escapeHtml(user.username.toLowerCase()) + "</p>" +
      '<p style="margin:8px 0 0;font-size:14px">' + BXUI.escapeHtml(user.bio || "ยังไม่มีสัญญาณชีวิต — ไปเขียน bio ในหน้าอวาตาร์สิ!") + "</p>" +
      "</div></div>" +
      '<div class="stat-row" style="margin-top:20px;max-width:none">' +
      '<a class="stat-card" href="#/currency"><div class="stat-num">' + BXUI.formatNum(user.balance) + '</div><div class="stat-label">เหรียญ</div></a>' +
      '<a class="stat-card" href="#/friends"><div class="stat-num">' + friendsCount + '</div><div class="stat-label">เพื่อน</div></a>' +
      '<a class="stat-card" href="#/inventory"><div class="stat-num">' + items.length + '</div><div class="stat-label">ไอเท็ม</div></a>' +
      '<a class="stat-card" href="#/groups"><div class="stat-num">' + groupsCount + '</div><div class="stat-label">กลุ่ม</div></a>' +
      "</div>" +
      "</div>" +

      '<div class="panel"><h3>ไอเท็มของฉัน</h3><div style="display:flex;gap:8px;flex-wrap:wrap">' + itemChips + "</div></div>" +
      '<div class="panel"><h3>ประวัติโอนเหรียญ</h3>' + tradeRows + "</div>" +

      '<div class="panel"><h3>ออกจากระบบ</h3>' +
      '<p class="text-muted" style="font-size:13.5px;margin:0 0 12px">ข้อมูลบันทึกไว้ถาวรในเครื่องนี้ ออกแล้วกลับมาล็อกอินซ้ำได้ หรือย้ายเครื่องด้วยโค้ดสำรองที่หน้า "สำรอง/ย้ายบัญชี"</p>' +
      '<button class="btn btn-danger btn-sm" id="bxLogoutBtn">ออกจากระบบ</button>' +
      "</div>" +
      "</div>";

    document.getElementById("bxLogoutBtn").addEventListener("click", () => BXAuth.logout());
  });

  BXRouter.register("avatar", function (app) {
    const user = BXAuth.currentUser();
    if (!user) return BXRouter.navigate("login");
    const currentColor = user.avatarColor || "bg-amber-300";
    const acc = BXAvatar.equippedEmojiOf(user);

    const colorDots = BXAvatar.colors
      .map((c) => '<button type="button" class="color-dot' + (c.cls === currentColor ? " selected" : "") + '" data-color="' + c.cls + '" style="background:' + c.hex + '" title="' + c.cls + '"></button>')
      .join("");

    const quickEmojis = BXAvatar.quickEmojis
      .map((e) => '<button type="button" class="emoji-pick" data-emoji="' + e + '">' + e + "</button>")
      .join("");

    const accChips = BXMarket.items
      .map(function (item) {
        const owned = (user.items || []).indexOf(item.id) !== -1;
        const equipped = user.equippedItem === item.id;
        if (!owned) {
          return '<span class="acc-chip locked">' + item.emoji + " " + BXUI.escapeHtml(item.name) + " — ยังไม่มี</span>";
        }
        return '<button type="button" class="acc-chip' + (equipped ? " equipped" : "") + '" onclick="BXAvatarPage.' + (equipped ? "unequip()" : "equip('" + item.id + "')") + '">' + item.emoji + " " + BXUI.escapeHtml(item.name) + (equipped ? " ✓" : "") + "</button>";
      })
      .join("");

    app.innerHTML =
      '<div class="section">' +
      '<h1 class="page-title">👕 อวาตาร์</h1>' +
      '<p class="page-sub">แต่งตัวละครของคุณ: เลือกสี ติดอิโมจิ และสวมไอเท็มที่ซื้อมา</p>' +
      '<div class="panel"><div class="avatar-editor">' +
      '<div class="avatar-preview-col">' +
      '<span class="avatar-big" id="bxAvaPreview" style="background:' + BXAvatar.hexOf(currentColor) + '">' + BXUI.escapeHtml((user.avatarEmoji || BXAvatar.faceOf(user)) + acc) + "</span>" +
      "<div style=\"margin-top:12px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap\">" +
      '<button class="btn btn-primary btn-sm" id="bxAvaSave">บันทึกอวาตาร์</button>' +
      '<a class="btn btn-outline btn-sm" href="#/market">🛒 ซื้อไอเท็มเพิ่ม</a>' +
      "</div></div>" +
      '<div style="flex:1;min-width:260px">' +
      '<div class="form-field"><label>สีตัวละคร</label><div class="color-grid">' + colorDots + "</div></div>" +
      '<div class="form-field"><label>อิโมจิหน้า (ใช้ตัวอักษรพิเศษได้)</label>' +
      '<input type="text" id="bxAvaEmoji" placeholder="เช่น 😀 🐉 👑 หรือพิมพ์อะไรก็ได้" value="' + BXUI.escapeAttr(user.avatarEmoji || "") + '">' +
      '<div class="emoji-row">' + quickEmojis + "</div></div>" +
      '<div class="form-field"><label>ไอเท็มติดตัว (สวมได้ 1 ชิ้น)</label><div class="acc-row">' + accChips + "</div></div>" +
      "</div></div></div></div>";

    let pickedColor = currentColor;
    const preview = document.getElementById("bxAvaPreview");
    const emojiInput = document.getElementById("bxAvaEmoji");

    function refreshPreview() {
      const accNow = BXAvatar.equippedEmojiOf(BXAuth.currentUser());
      preview.style.background = BXAvatar.hexOf(pickedColor);
      preview.textContent = (emojiInput.value.trim() || BXAvatar.faceOf(BXAuth.currentUser())) + accNow;
    }

    document.querySelectorAll(".color-dot").forEach((btn) => {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".color-dot").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        pickedColor = btn.getAttribute("data-color");
        refreshPreview();
      });
    });
    document.querySelectorAll(".emoji-pick").forEach((btn) => {
      btn.addEventListener("click", function () {
        emojiInput.value = btn.getAttribute("data-emoji");
        refreshPreview();
      });
    });
    emojiInput.addEventListener("input", refreshPreview);

    document.getElementById("bxAvaSave").addEventListener("click", function () {
      BXAvatar.save(pickedColor, emojiInput.value.trim());
      BXUI.toast("บันทึกอวาตาร์เรียบร้อย!", "success");
      BXRouter.render();
    });
  });

  window.BXAvatarPage = {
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

  BXRouter.register("currency", function (app) {
    const user = BXAuth.currentUser();
    if (!user) return BXRouter.navigate("login");
    const claimed = BXCurrency.claimedToday();

    app.innerHTML =
      '<div class="section">' +
      '<h1 class="page-title">💰 Blox — เหรียญของคุณ</h1>' +
      '<p class="page-sub">เหรียญใช้ซื้อไอเท็ม สร้างกลุ่ม และโอนให้เพื่อนได้</p>' +
      '<div class="panel" style="text-align:center;background:linear-gradient(135deg,#fffbeb,#fef3c7)">' +
      '<div style="font-size:44px;font-weight:800;color:var(--bx-amber-dark)">' + BXUI.formatNum(user.balance) + "</div>" +
      '<p class="text-muted" style="margin:6px 0 0">เหรียญ Blox ทั้งหมดของคุณ</p>' +
      "</div>" +
      '<div class="panel">' +
      "<h3>🎁 โบนัสรายวัน</h3>" +
      '<p class="text-muted" style="font-size:14px;margin:0 0 12px">รับฟรีทุกวัน ' + BX_CONFIG.dailyBonus + " เหรียญ กลับมารับใหม่ได้ทุก 24 ชั่วโมง</p>" +
      '<button class="btn btn-green" id="bxDailyBtn" ' + (claimed ? "disabled" : "") + ">รับ " + BX_CONFIG.dailyBonus + " เหรียญ</button>" +
      '<p class="text-muted" id="bxDailyStatus" style="font-size:13px;margin:10px 0 0">' + (claimed ? "✅ รับโบนัสวันนี้ไปแล้ว — กลับมาพรุ่งนี้อีกครั้ง!" : "กดรับได้เลย!") + "</p>" +
      "</div>" +
      '<div class="panel"><h3>วิธีเก็บเหรียญเพิ่ม</h3>' +
      '<div class="item-row"><div class="item-main"><div class="t">🎁 โบนัสรายวัน</div><div class="m">แค่เข้ามากดรับทุกวัน = +' + BX_CONFIG.dailyBonus + ' เหรียญ</div></div><a class="btn btn-sm btn-outline" href="#/currency">รับเลย</a></div>' +
      '<div class="item-row"><div class="item-main"><div class="t">👥 เพิ่มเพื่อน + ร่วมกิจกรรม</div><div class="m">เล่นด้วยกันสนุกกว่า — เพื่อนโอนเหรียญกันได้</div></div><a class="btn btn-sm btn-outline" href="#/friends">ไปหน้าเพื่อน</a></div>' +
      '<div class="item-row"><div class="item-main"><div class="t">👑 ถ้าเป็นเจ้าของระบบ</div><div class="m">เพิ่มเหรียญตัวเองและสมาชิกได้ในหน้าควบคุมระบบ</div></div><a class="btn btn-sm btn-outline" href="#/charts">ดูอันดับ</a></div>' +
      "</div></div>";

    const btn = document.getElementById("bxDailyBtn");
    if (btn) {
      btn.addEventListener("click", function () {
        const result = BXCurrency.claim();
        if (result.ok) BXUI.toast("🎁 รับโบนัสรายวัน " + result.amount + " เหรียญสำเร็จ!", "success");
        else BXUI.toast(result.error, "error");
        BXRouter.render();
      });
    }
  });
})();
