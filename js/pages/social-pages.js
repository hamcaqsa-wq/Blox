// =============================================================
// BLOX — pages/social-pages.js
// หน้าเพื่อน ข้อความ การแลกเปลี่ยน ชุมชน ห้องข่าว อันดับ
// =============================================================

(function () {
  // ---------- เพื่อน ----------
  BXRouter.register("friends", function (app) {
    const user = BXAuth.currentUser();
    if (!user) return BXRouter.navigate("login");
    const { record } = BXFriends.record(user.username);
    const users = BXAuth.users();

    const friendRow = (key) => {
      const u = users[key];
      if (!u) return "";
      const initial = (u.display || u.username).charAt(0).toUpperCase();
      return (
        '<div class="friend-row">' +
        '<div class="friend-left"><span class="friend-avatar">' + BXUI.escapeHtml(u.avatarEmoji || initial) + "</span>" +
        '<div><div class="rank-name">' + BXUI.escapeHtml(u.display || u.username) + '</div><div class="rank-handle">@' + BXUI.escapeHtml(u.username.toLowerCase()) + "</div></div></div>" +
        '<button class="btn btn-sm btn-gray" style="color:var(--bx-danger)" onclick="BXFriendsPage.remove(\'' + BXUI.escapeAttr(u.username) + '\')">ลบเพื่อน</button>' +
        "</div>"
      );
    };

    const requestRow = (key) => {
      const u = users[key];
      if (!u) return "";
      const initial = (u.display || u.username).charAt(0).toUpperCase();
      return (
        '<div class="friend-row">' +
        '<div class="friend-left"><span class="friend-avatar">' + BXUI.escapeHtml(u.avatarEmoji || initial) + "</span>" +
        '<div><div class="rank-name">' + BXUI.escapeHtml(u.display || u.username) + '</div><div class="rank-handle">@' + BXUI.escapeHtml(u.username.toLowerCase()) + "</div></div></div>" +
        '<div style="display:flex;gap:8px">' +
        '<button class="btn btn-sm btn-green" onclick="BXFriendsPage.accept(\'' + BXUI.escapeAttr(u.username) + '\')">ยอมรับ</button>' +
        '<button class="btn btn-sm btn-gray" onclick="BXFriendsPage.reject(\'' + BXUI.escapeAttr(u.username) + '\')">ปฏิเสธ</button>' +
        "</div></div>"
      );
    };

    app.innerHTML =
      '<div class="section">' +
      '<h1 class="page-title">👥 เพื่อน</h1>' +
      '<p class="page-sub">ค้นหาเพื่อนด้วยชื่อผู้ใช้ (ตัวอักษรพิเศษและ emoji ก็ค้นได้) — <span class="badge badge-blue">เพื่อน ' + record.friends.length + " คน</span></p>" +
      '<div class="panel">' +
      "<h3>ค้นหาและเพิ่มเพื่อน</h3>" +
      '<div class="search-bar"><input type="text" id="bxFriendSearch" placeholder="พิมพ์ชื่อผู้ใช้ เช่น BLOX"><button class="btn btn-primary" id="bxFriendAdd">เพิ่มเพื่อน</button></div>' +
      '<div id="bxFriendResult" style="display:none"></div>' +
      "</div>" +
      (record.requests.length
        ? '<div class="panel"><div class="panel-head"><h3>คำขอเป็นเพื่อน</h3><span class="badge badge-blue">' + record.requests.length + "</span></div>" +
          record.requests.map(requestRow).join("") +
          "</div>"
        : "") +
      '<div class="panel"><h3>รายชื่อเพื่อน</h3>' +
      (record.friends.length
        ? record.friends.map(friendRow).join("")
        : '<div class="empty-state"><div class="big">👥</div><p>ยังไม่มีเพื่อน — ลองค้นหาชื่อผู้ใช้ของคนอื่นด้านบนสิ!</p></div>') +
      "</div></div>";

    const searchInput = document.getElementById("bxFriendSearch");
    const resultBox = document.getElementById("bxFriendResult");

    function showSearchResult() {
      const query = searchInput.value.trim();
      resultBox.style.display = query ? "block" : "none";
      if (!query) return;
      const target = BXFriends.findUser(query);
      const myKey = BXFriends.key(user.username);
      if (!target) {
        resultBox.innerHTML = '<div class="sub-box" style="font-size:13.5px;color:var(--bx-muted)">ไม่พบผู้ใช้ชื่อนี้ — ตรวจสอบการสะกดหรือลองชื่ออื่น</div>';
        return;
      }
      if (target.username.toLowerCase() === myKey) {
        resultBox.innerHTML = '<div class="sub-box" style="font-size:13.5px;color:var(--bx-muted)">นี่คือบัญชีของคุณเอง</div>';
        return;
      }
      resultBox.innerHTML =
        '<div class="friend-row"><div class="friend-left">' + BXUI.avatarChip(target, 38) +
        '<div><div class="rank-name">' + BXUI.escapeHtml(target.display || target.username) + '</div><div class="rank-handle">@' + BXUI.escapeHtml(target.username.toLowerCase()) + "</div></div></div>" +
        '<span class="badge badge-green">พบผู้ใช้ — กด "เพิ่มเพื่อน" เพื่อส่งคำขอ</span></div>';
    }
    searchInput.addEventListener("input", showSearchResult);
    document.getElementById("bxFriendAdd").addEventListener("click", function () {
      const result = BXFriends.sendRequest(searchInput.value.trim());
      if (result.ok) BXUI.toast(result.autoAccepted ? "คุณกับ " + searchInput.value.trim() + " เป็นเพื่อนกันแล้ว!" : "ส่งคำขอเป็นเพื่อนถึง " + searchInput.value.trim() + " แล้ว!", "success");
      else BXUI.toast(result.error, "error");
      if (result.ok) BXRouter.render();
    });
  });

  window.BXFriendsPage = {
    accept(name) {
      BXFriends.accept(name);
      BXUI.toast("ยอมรับคำขอเป็นเพื่อนแล้ว!", "success");
      BXRouter.render();
    },
    reject(name) {
      BXFriends.reject(name);
      BXUI.toast("ปฏิเสธคำขอเป็นเพื่อนแล้ว", "success");
      BXRouter.render();
    },
    remove(name) {
      BXFriends.remove(name);
      BXUI.toast("ลบเพื่อนแล้ว", "success");
      BXRouter.render();
    }
  };

  // ---------- ข้อความ (Inbox) ----------
  BXRouter.register("messages", function (app) {
    const user = BXAuth.currentUser();
    if (!user) return BXRouter.navigate("login");
    const myKey = user.username.toLowerCase();
    const msgs = [];

    msgs.push({
      icon: "🤖",
      from: "ระบบ BLOX",
      cls: "sys",
      date: "วันนี้",
      text: "ยินดีต้อนรับสู่ BLOX! บัญชีของคุณถูกบันทึกไว้ถาวรแล้ว รีเฟรชหรือปิดเว็บเข้าใหม่ก็ไม่ต้องล็อกอินซ้ำ อย่าลืมไปรับโบนัสรายวัน 100 เหรียญที่เมนู Blox นะ!"
    });

    BXTrade.all()
      .filter((t) => t.to === myKey)
      .slice(-15)
      .reverse()
      .forEach((t) => {
        msgs.push({
          icon: "🪙",
          from: "โอนเหรียญ",
          cls: "trade",
          date: BXUI.dateStr(t.at),
          text: (t.fromName || "เพื่อน") + " โอน " + t.amount.toLocaleString() + " เหรียญให้คุณ"
        });
      });

    BXBlog.posts()
      .slice(-10)
      .reverse()
      .forEach((p) => {
        msgs.push({
          icon: "📢",
          from: "ข่าวจากเจ้าของระบบ",
          cls: "news",
          date: BXUI.dateStr(p.at),
          text: p.text
        });
      });

    app.innerHTML =
      '<div class="section">' +
      '<h1 class="page-title">💬 ข้อความ</h1>' +
      '<p class="page-sub">แจ้งเตือนจากระบบ เพื่อนที่โอนเหรียญ และข่าวจากเจ้าของระบบรวมกันที่นี่</p>' +
      msgs
        .map((m) =>
          '<div class="msg-card"><div class="msg-top"><div class="msg-icon">' + m.icon + "</div>" +
          '<span class="msg-from ' + m.cls + '">' + BXUI.escapeHtml(m.from) + "</span>" +
          '<span class="msg-date">' + BXUI.escapeHtml(m.date) + "</span></div>" +
          '<p class="msg-text">' + BXUI.escapeHtml(m.text) + "</p></div>"
        )
        .join("") +
      "</div>";

    BXTrade.markSeen();
    BXMain.renderHeader();
  });

  // ---------- การแลกเปลี่ยน (โอนเหรียญ) ----------
  BXRouter.register("trade", function (app) {
    const user = BXAuth.currentUser();
    if (!user) return BXRouter.navigate("login");
    const { record } = BXFriends.record(user.username);
    const users = BXAuth.users();

    const options = record.friends
      .map((fKey) => {
        const u = users[fKey];
        if (!u) return "";
        return '<option value="' + BXUI.escapeAttr(u.username) + '">' + BXUI.escapeHtml(u.display || u.username) + " (@" + BXUI.escapeHtml(u.username.toLowerCase()) + ")</option>";
      })
      .join("");

    const historyRows = BXTrade.myTrades()
      .map((t) => {
        const dir = t.from === user.username.toLowerCase() ? "ส่งให้" : "รับจาก";
        const other = t.from === user.username.toLowerCase() ? t.toName : t.fromName;
        const sign = t.from === user.username.toLowerCase() ? "-" : "+";
        const color = t.from === user.username.toLowerCase() ? "color:var(--bx-danger)" : "color:var(--bx-success)";
        return (
          '<div class="friend-row"><div class="text-muted" style="font-size:13.5px"><strong style="color:var(--bx-ink)">' + dir + "</strong> " + BXUI.escapeHtml(other) +
          '<div class="rank-handle">' + BXUI.dateStr(t.at) + '</div></div><div class="rank-coins" style="' + color + '">' + sign + t.amount.toLocaleString() + " เหรียญ</div></div>"
        );
      })
      .join("");

    app.innerHTML =
      '<div class="section">' +
      '<h1 class="page-title">🔄 การแลกเปลี่ยน</h1>' +
      '<p class="page-sub">โอนเหรียญให้เพื่อน (ต้องเป็นเพื่อนกันก่อน) — คุณมี <strong>◆ ' + BXUI.formatNum(user.balance) + "</strong> เหรียญ</p>" +
      '<div class="panel">' +
      "<h3>โอนเหรียญให้เพื่อน</h3>" +
      (record.friends.length
        ? '<div class="form-field"><label>เลือกเพื่อน</label><select id="bxTradeFriend"><option value="">— เลือกเพื่อน —</option>' + options + "</select></div>" +
          '<div class="form-field"><label>จำนวนเหรียญ</label><input type="number" id="bxTradeAmount" min="1" placeholder="เช่น 100"></div>' +
          '<button class="btn btn-primary" id="bxTradeSend">ส่งเหรียญ</button>'
        : '<div class="empty-state" style="padding:24px"><div class="big">👥</div><p>ต้องมีเพื่อนก่อนถึงจะโอนเหรียญได้</p><a class="btn btn-primary btn-sm" href="#/friends">ไปเพิ่มเพื่อน</a></div>') +
      "</div>" +
      (BXTrade.myTrades().length
        ? '<div class="panel"><h3>ประวัติการโอนล่าสุด</h3>' + historyRows + "</div>"
        : "") +
      "</div>";

    const sendBtn = document.getElementById("bxTradeSend");
    if (sendBtn) {
      sendBtn.addEventListener("click", function () {
        const result = BXTrade.send(
          document.getElementById("bxTradeFriend").value,
          document.getElementById("bxTradeAmount").value
        );
        if (result.ok) BXUI.toast("โอนเหรียญสำเร็จ!", "success");
        else BXUI.toast(result.error, "error");
        if (result.ok) BXRouter.render();
      });
    }
  });

  // ---------- ชุมชน (กลุ่ม) ----------
  BXRouter.register("groups", function (app) {
    const user = BXAuth.currentUser();
    if (!user) return BXRouter.navigate("login");
    const groups = BXGroups.data();
    const users = BXAuth.users();
    const myKey = user.username.toLowerCase();
    const entries = Object.entries(groups);

    const rows = entries
      .map(([gKey, g]) => {
        const isMember = g.members.indexOf(myKey) !== -1;
        const ownerName = users[g.owner] ? users[g.owner].display || users[g.owner].username : g.owner;
        return (
          '<div class="friend-row">' +
          '<div><div class="rank-name">🏛️ ' + BXUI.escapeHtml(g.name) + '</div><div class="rank-handle">สร้างโดย ' + BXUI.escapeHtml(ownerName) + " · สมาชิก " + g.members.length + " คน</div></div>" +
          (isMember
            ? '<button class="btn btn-sm btn-gray" onclick="BXGroupsPage.leave(\'' + gKey + '\')">ออกจากกลุ่ม</button>'
            : '<button class="btn btn-sm btn-primary" onclick="BXGroupsPage.join(\'' + gKey + '\')">เข้าร่วม (' + BX_CONFIG.joinGroupCost + " เหรียญ)</button>") +
          "</div>"
        );
      })
      .join("");

    app.innerHTML =
      '<div class="section">' +
      '<h1 class="page-title">🏛️ ชุมชน</h1>' +
      '<p class="page-sub">สร้างกลุ่มของตัวเอง หรือเข้าร่วมกลุ่มคนอื่น (สร้าง/เข้าร่วม ' + BX_CONFIG.joinGroupCost + " เหรียญ)</p>" +
      '<div class="panel"><h3>สร้างกลุ่มใหม่</h3>' +
      '<div class="search-bar"><input type="text" id="bxGroupName" placeholder="ตั้งชื่อกลุ่ม เช่น นักวิ่งสายเถื่อน"><button class="btn btn-primary" id="bxGroupCreate">สร้างกลุ่ม</button></div>' +
      "</div>" +
      '<div class="panel"><h3>กลุ่มทั้งหมด</h3>' +
      (entries.length ? rows : '<div class="empty-state"><div class="big">🏛️</div><p>ยังไม่มีกลุ่มเลย — คุณเป็นคนแรกที่สร้างได้!</p></div>') +
      "</div></div>";

    document.getElementById("bxGroupCreate").addEventListener("click", function () {
      const result = BXGroups.create(document.getElementById("bxGroupName").value);
      if (result.ok) BXUI.toast("สร้างกลุ่ม " + result.name + " สำเร็จ!", "success");
      else BXUI.toast(result.error, "error");
      if (result.ok) BXRouter.render();
    });
  });

  window.BXGroupsPage = {
    join(gKey) {
      const result = BXGroups.join(gKey);
      if (result.ok) BXUI.toast("เข้าร่วมกลุ่ม " + result.name + " แล้ว!", "success");
      else BXUI.toast(result.error, "error");
      if (result.ok) BXRouter.render();
    },
    leave(gKey) {
      const result = BXGroups.leave(gKey);
      if (result.ok) BXUI.toast("ออกจากกลุ่มแล้ว", "success");
      else BXUI.toast(result.error, "error");
      BXRouter.render();
    }
  };

  // ---------- ห้องข่าว ----------
  BXRouter.register("blog", function (app) {
    const isOwner = BXAuth.isOwner();
    const posts = BXBlog.posts();

    app.innerHTML =
      '<div class="section">' +
      '<h1 class="page-title">📰 ห้องข่าว</h1>' +
      '<p class="page-sub">ประกาศและอัปเดตจากเจ้าของระบบ (BLOX)</p>' +
      (isOwner
        ? '<div class="panel" style="background:var(--bx-amber-bg)"><h3>✍️ เผยแพร่ข่าวใหม่ (เฉพาะเจ้าของระบบ)</h3>' +
          '<div class="form-field"><textarea id="bxBlogInput" placeholder="พิมพ์ข่าว/ประกาศที่จะบอกผู้เล่นทุกคน…"></textarea></div>' +
          '<button class="btn btn-amber" id="bxBlogPublish">📢 เผยแพร่ข่าว</button></div>'
        : "") +
      (posts.length
        ? posts
            .slice()
            .reverse()
            .map((p) =>
              '<div class="msg-card"><div class="msg-top"><span class="badge badge-amber">📢 ข่าวจากเจ้าของระบบ</span>' +
              '<span class="msg-date">' + BXUI.dateStr(p.at) + '</span></div><p class="msg-text">' + BXUI.escapeHtml(p.text) + "</p></div>"
            )
            .join("")
        : '<div class="empty-state"><div class="big">📰</div><p>ยังไม่มีข่าว — รอเจ้าของระบบประกาศแล้วจะมาโชว์ที่นี่</p></div>') +
      "</div>";

    const publishBtn = document.getElementById("bxBlogPublish");
    if (publishBtn) {
      publishBtn.addEventListener("click", function () {
        const result = BXBlog.publish(document.getElementById("bxBlogInput").value);
        if (result.ok) BXUI.toast("เผยแพร่ข่าวแล้ว!", "success");
        else BXUI.toast(result.error, "error");
        if (result.ok) BXRouter.render();
      });
    }
  });

  // ---------- อันดับ ----------
  BXRouter.register("charts", function (app) {
    const user = BXAuth.currentUser();
    if (!user) return BXRouter.navigate("login");
    const myKey = user.username.toLowerCase();
    const sorted = BXCharts.sorted();

    let podium = "";
    if (sorted.length >= 3) {
      const cls = ["p1", "p2", "p3"];
      const medals = ["🥇", "🥈", "🥉"];
      podium =
        '<div class="podium">' +
        sorted
          .slice(0, 3)
          .map((u, idx) =>
            '<div class="podium-card ' + cls[idx] + '"><div class="medal">' + medals[idx] + "</div>" +
            '<div class="p-avatar">' + BXUI.escapeHtml(u.avatarEmoji || (u.display || u.username).charAt(0).toUpperCase()) + "</div>" +
            '<p class="p-name">' + BXUI.escapeHtml(u.display || u.username) + "</p>" +
            '<p class="p-coins">' + (u.balance || 0).toLocaleString() + " เหรียญ</p></div>"
          )
          .join("") +
        "</div>";
    }

    const rows = sorted
      .map((u, idx) => {
        const isMe = u.username.toLowerCase() === myKey;
        const medal = idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : idx + 1;
        return (
          '<div class="rank-row' + (isMe ? " me" : "") + '">' +
          '<div class="rank-left"><span class="rank-medal">' + medal + "</span>" +
          '<span class="rank-avatar">' + BXUI.escapeHtml(u.avatarEmoji || (u.display || u.username).charAt(0).toUpperCase()) + "</span>" +
          "<div><div class='rank-name'>" + BXUI.escapeHtml(u.display || u.username) + (isMe ? ' <span class="badge badge-blue">คุณ</span>' : "") +
          '</div><div class="rank-handle">@' + BXUI.escapeHtml(u.username.toLowerCase()) + "</div></div></div>" +
          '<div class="rank-coins">' + (u.balance || 0).toLocaleString() + " เหรียญ</div></div>"
        );
      })
      .join("");

    app.innerHTML =
      '<div class="section">' +
      '<h1 class="page-title">🏆 อันดับ</h1>' +
      '<p class="page-sub">จัดอันดับผู้เล่นที่รวยเหรียญที่สุดในระบบ</p>' +
      podium +
      rows +
      "</div>";
  });
})();
