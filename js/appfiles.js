// =============================================================
// BLOX — appfiles.js
// แท็บแอปดาวน์โหลด: BLOX-Updater.exe (Windows) และ BLOX.apk (Android)
// ดาวน์โหลดจาก GitHub Releases ของโปรเจกต์
// =============================================================

const BXAppFiles = {
  download(url, filename, statusId, sizeText) {
    const status = document.getElementById(statusId);
    if (status) status.textContent = "กำลังดาวน์โหลด " + filename + " จาก GitHub...";
    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.blob();
      })
      .then((blob) => {
        const dlUrl = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = dlUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(dlUrl), 5000);
        if (status) status.textContent = "✅ ดาวน์โหลดสำเร็จ! เปิดไฟล์ " + filename + " ใช้งานได้เลย";
      })
      .catch((e) => {
        if (status) {
          status.textContent =
            "❌ ดาวน์โหลดไม่สำเร็จ (" + e.message + ") — เปิดลิงก์นี้โหลดตรงได้: " + url;
        }
        window.open(url, "_blank");
      });
  },
  downloadExe() {
    this.download(BX_CONFIG.exeAppUrl, "BLOX-Updater.exe", "exeDownloadStatus", BX_CONFIG.exeAppSize);
  },
  downloadApk() {
    this.download(BX_CONFIG.apkAppUrl, "BLOX.apk", "apkDownloadStatus", BX_CONFIG.apkAppSize);
  }
};
