/* ============================================================
   GameShop — pages/calculator.js
   หน้าคำนวณ: คำนวณรายได้ของผู้ขาย (ค่าคอม 100%) และตารางตัวอย่าง
   ============================================================ */
"use strict";

GSRouter.register("calculator", {
  title: "คำนวณ",
  render(app) {
    app.innerHTML =
      '<section class="section">' +
        '<h1 class="page-title">คำนวณรายได้ผู้ขาย</h1>' +
        '<p class="page-sub">กรอกราคาที่ตั้งขาย ระบบจะคำนวณเงินที่คุณได้รับจริง — GameShop คิดค่าคอมแค่ ' +
          '<b>' + (100 - GS_CONFIG.commissionRate) + '%</b> คุณรับเต็ม <b>' + GS_CONFIG.commissionRate + '%</b></p>' +

        '<div class="form-card wide">' +
          '<div class="form-field">' +
            '<label for="calcPrice">ราคาที่ตั้งขาย (บาท)</label>' +
            '<input type="number" id="calcPrice" min="0" placeholder="เช่น 500" value="500">' +
          '</div>' +
          '<div class="form-field">' +
            '<label for="calcQty">จำนวนชิ้นที่คาดว่าจะขายได้</label>' +
            '<input type="number" id="calcQty" min="1" value="10">' +
          '</div>' +
          '<div class="calc-result">' +
            '<div class="result-row"><span>ราคาขายต่อชิ้น</span><b id="rPerPiece">-</b></div>' +
            '<div class="result-row"><span>ค่าธรรมเนียมแพลตฟอร์ม (' + (100 - GS_CONFIG.commissionRate) + '%)</span><b id="rFee">-</b></div>' +
            '<div class="result-row"><span>รับต่อชิ้น</span><b id="rNet">-</b></div>' +
            '<div class="result-row total"><span>รายได้รวมที่ได้รับ</span><b id="rTotal">-</b></div>' +
          '</div>' +
        '</div>' +

        '<div class="panel" style="margin-top:20px;">' +
          '<h3>ตัวอย่างรายได้ยอดนิยม</h3>' +
          '<div class="table-wrap"><table class="gs-table">' +
            '<thead><tr><th>ราคาขาย/ชิ้น</th><th>ขายได้ 10 ชิ้น</th><th>ขายได้ 50 ชิ้น</th><th>ขายได้ 100 ชิ้น</th></tr></thead>' +
            '<tbody id="calcTableBody"></tbody>' +
          '</table></div>' +
          '<p class="text-muted" style="font-size:13px;margin-top:12px;">* ตัวเลขเป็นการคำนวณเชิงตัวอย่าง ยอดจริงขึ้นกับยอดขายของคุณ</p>' +
        '</div>' +
      '</section>';

    const priceInput = document.getElementById("calcPrice");
    const qtyInput = document.getElementById("calcQty");

    function calc() {
      const price = Math.max(0, Number(priceInput.value) || 0);
      const qty = Math.max(1, Number(qtyInput.value) || 1);
      const feePerPiece = price * (100 - GS_CONFIG.commissionRate) / 100;
      const net = price - feePerPiece;
      const total = net * qty;

      document.getElementById("rPerPiece").textContent = GSUI.formatPrice(price);
      document.getElementById("rFee").textContent = GSUI.formatPrice(feePerPiece);
      document.getElementById("rNet").textContent = GSUI.formatPrice(net);
      document.getElementById("rTotal").textContent = GSUI.formatPrice(total);
    }

    function renderTable() {
      const rows = [50, 100, 259, 500, 1000, 2000].map(function (price) {
        function cell(q) { return GSUI.formatPrice(price * GS_CONFIG.commissionRate / 100 * q); }
        return '<tr><td>' + GSUI.formatPrice(price) + '</td><td>' + cell(10) + '</td><td>' + cell(50) + '</td><td>' + cell(100) + '</td></tr>';
      }).join("");
      document.getElementById("calcTableBody").innerHTML = rows;
    }

    priceInput.addEventListener("input", calc);
    qtyInput.addEventListener("input", calc);
    calc();
    renderTable();
  }
});
