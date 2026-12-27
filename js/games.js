// =============================================================
// BLOX — games.js
// ระบบเกม: รายการเกม การ์ด แบนเนอร์ฮีต หน้าโหลดก่อนเข้าเกม
// เครื่องเล่นในเว็บ (iframe) และดาวน์โหลดเกมไฟล์เดียวออฟไลน์เล่นได้
// =============================================================

const BXGames = {
  list: [
    {
      id: "metro-dash",
      name: "METRO DASH",
      desc: "วิ่งหลบผ่านอุโมงค์รถไฟใต้ดิน สลับเลนให้ไว เก็บเหรียญ และทำคะแนนให้ได้มากที่สุด! เลือกนักวิ่งได้ 4 ตัว มีโหมดท้าทาย Floor Is Lava",
      thumb: "blox-thumb.jpg",
      playing: 1247,
      rating: 96,
      genre: "Runner & Obby",
      creator: "@BLOX",
      hot: true
    }
  ],
  loadSteps: [
    "กำลังเชื่อมต่อเข้าเซิร์ฟเวอร์เกม...",
    "กำลังโหลดแผนที่และฉากเกม...",
    "กำลังเตรียมตัวละครของคุณ...",
    "กำลังเริ่มเกม..."
  ],
  loadTimer: null,
  currentGame: null,

  byId(gameId) {
    return this.list.find((g) => g.id === gameId) || null;
  },
  playingCount(g) {
    // จำนวนผู้เล่นจำลอง เปลี่ยนเบา ๆ ตามเวลาให้ฟีลเหมือนจริง
    return g.playing + (Math.floor(Date.now() / 60000) % 97);
  },

  cardHtml(g) {
    const hot = g.hot ? '<span class="hot-tag">HOT 🔥</span>' : "";
    return (
      '<div class="game-card" onclick="BXGames.open(\'' + g.id + '\')">' +
      '<div class="game-thumb">' +
      '<img src="' + g.thumb + '" alt="' + BXUI.escapeHtml(g.name) + '">' +
      hot +
      '<span class="play-tag">▶ เล่น</span>' +
      '<button class="dl-tag" onclick="event.stopPropagation(); BXGames.download(\'' + g.id + '\')">⬇ ดาวน์โหลด</button>' +
      "</div>" +
      '<div class="game-body">' +
      "<h3>" + BXUI.escapeHtml(g.name) + "</h3>" +
      '<div class="game-meta">' +
      '<span class="playing">● ' + BXUI.formatPlaying(this.playingCount(g)) + " กำลังเล่น</span>" +
      '<span class="rating">👍 ' + g.rating + "%</span>" +
      "</div>" +
      '<p class="genre">' + BXUI.escapeHtml(g.genre) + " • " + BXUI.escapeHtml(g.creator) + "</p>" +
      "</div>" +
      "</div>"
    );
  },

  // ---------- หน้าโหลดก่อนเข้าเกม ----------
  open(gameId) {
    const g = this.byId(gameId);
    if (!g) return;
    this.currentGame = g;
    const ov = document.getElementById("bxGameLoad");
    document.getElementById("bxGameLoadTitle").textContent = g.name;
    const bar = document.getElementById("bxGameLoadBar");
    const st = document.getElementById("bxGameLoadStatus");
    bar.style.width = "0%";
    st.textContent = this.loadSteps[0];
    ov.classList.add("show");
    let p = 0;
    let step = 0;
    clearInterval(this.loadTimer);
    this.loadTimer = setInterval(() => {
      p += 4 + Math.random() * 7;
      if (p >= 100) {
        p = 100;
        clearInterval(this.loadTimer);
        this.loadTimer = null;
        bar.style.width = "100%";
        st.textContent = "โหลดเสร็จแล้ว! กำลังพาคุณเข้าเกม...";
        setTimeout(() => {
          ov.classList.remove("show");
          this.showPlayer(g);
        }, 600);
        return;
      }
      bar.style.width = p + "%";
      const ns = Math.min(this.loadSteps.length - 1, Math.floor(p / 25));
      if (ns !== step) {
        step = ns;
        st.textContent = this.loadSteps[step];
      }
    }, 110);
  },
  cancelLoading() {
    clearInterval(this.loadTimer);
    this.loadTimer = null;
    const ov = document.getElementById("bxGameLoad");
    if (ov) ov.classList.remove("show");
  },

  // ---------- เครื่องเล่นในเว็บ (iframe) ----------
  showPlayer(g) {
    this.currentGame = g;
    document.getElementById("bxGamePlayerTitle").textContent = g.name;
    const frame = document.getElementById("bxGamePlayerFrame");
    frame.setAttribute("src", BX_CONFIG.gameFile);
    document.getElementById("bxGamePlayer").classList.add("show");
  },
  toggleFullscreen() {
    const el = document.getElementById("bxGamePlayer");
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else if (el.requestFullscreen) {
      el.requestFullscreen();
    }
  },
  openNewTab() {
    window.open(BX_CONFIG.gameOnlineUrl, "_blank");
  },
  closePlayer() {
    const player = document.getElementById("bxGamePlayer");
    if (player && player.classList.contains("show")) {
      document.getElementById("bxGamePlayerFrame").setAttribute("src", "about:blank");
      player.classList.remove("show");
      if (document.fullscreenElement) document.exitFullscreen();
    }
  },

  // ---------- ดาวน์โหลดเกมไฟล์เดียว (ออฟไลน์เล่นได้) ----------
  download(gameId) {
    const status = document.getElementById("gameDownloadStatus");
    if (status) status.textContent = "กำลังเตรียมไฟล์เกม (ทั้งเว็บเกมในไฟล์เดียว)...";
    fetch(BX_CONFIG.gameFile)
      .then((r) => {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.blob();
      })
      .then((blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "METRO-DASH.html";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 3000);
        if (status) status.textContent = "✅ ดาวน์โหลดสำเร็จ! เปิดไฟล์ METRO-DASH.html ได้เลย แม้ไม่มีอินเทอร์เน็ต";
      })
      .catch(() => {
        // ถ้าไม่มีไฟล์ในเครื่อง/เซิร์ฟเวอร์ เปิดเวอร์ชันออนไลน์แทน
        window.open(BX_CONFIG.gameOnlineUrl, "_blank");
        if (status) status.textContent = "ℹ️ เปิดเวอร์ชันออนไลน์ของเกมในแท็บใหม่แล้ว";
      });
  }
};
