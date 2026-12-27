/* ============================================================
   GameShop — storage.js
   ตัวช่วยอ่าน/เขียนข้อมูลลง localStorage อย่างปลอดภัย
   ============================================================ */
"use strict";

const GSStorage = {
  /* อ่านค่า — ถ้าไม่มีหรือข้อมูลเสีย คืนค่า fallback */
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  },

  /* เขียนค่า (เก็บเป็น JSON) */
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error("GameShop: บันทึกข้อมูลไม่สำเร็จ", e);
    }
  },

  /* ลบคีย์ */
  remove(key) {
    localStorage.removeItem(key);
  },

  /* สร้างไอดีไม่ซ้ำ เช่น prod_lx2k9a1f3b */
  uid(prefix) {
    return prefix + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }
};
