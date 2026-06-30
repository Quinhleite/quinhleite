// JavaScript Document
/* =====================================================================
   checkout.js - Logic cho trang thanh toán (thanhtoan.html)
   Hiển thị giỏ hàng (giữ nguyên giá đã áp mã), chọn phương thức thanh
   toán, validate form, đặt hàng xong thì xoá giỏ + chuyển về trang chủ.
   ===================================================================== */
(function () {
  var orderList = document.getElementById("checkoutOrderList");
  if (!orderList) return;
 
  var elSubtotal = document.getElementById("coSubtotal");
  var elShipping = document.getElementById("coShipping");
  var elDiscount = document.getElementById("coDiscount");
  var elDiscountRow = document.getElementById("coDiscountRow");
  var elCouponRow = document.getElementById("coCouponRow");
  var elTotal = document.getElementById("coTotal");
  var form = document.getElementById("checkoutForm");
  var payMethods = document.querySelectorAll("input[name='payMethod']");
  var bankFields = document.getElementById("bankFields");
  var walletFields = document.getElementById("walletFields");
  var placeOrderBtn = document.getElementById("placeOrderBtn");
 
  // Giỏ trống -> không cho thanh toán, đẩy về giỏ hàng
  if (getCart().length === 0) {
    window.location.href = "giohang.html";
    return;
  }
 
  function renderOrder() {
    var cart = getCart();
    orderList.innerHTML = cart.map(function (i) {
      return (
        '<div class="co-item">' +
          '<img data-img="images/' + i.img + '" alt="' + i.name + '">' +
          '<div class="co-item-info"><h4>' + i.name + '</h4><span>x' + i.qty + '</span></div>' +
          '<div class="co-item-price">' + formatPrice(i.price * i.qty) + '</div>' +
        '</div>'
      );
    }).join("");
    if (typeof initImages === "function") initImages(orderList);
 
    var s = computeOrderSummary();
    elSubtotal.textContent = formatPrice(s.subtotal);
    elShipping.textContent = s.shipping > 0 ? formatPrice(s.shipping) : "Miễn phí";
    elTotal.textContent = formatPrice(s.total);
    if (s.code && !s.couponError) {
      elDiscountRow.hidden = false;
      elDiscount.textContent = "−" + formatPrice(s.discount);
      elCouponRow.hidden = false;
      elCouponRow.querySelector(".co-coupon-code").textContent = s.code;
    } else {
      elDiscountRow.hidden = true;
      elCouponRow.hidden = true;
    }
  }
 
  function togglePayFields() {
    var checked = document.querySelector("input[name='payMethod']:checked");
    var val = checked ? checked.value : "cod";
    bankFields.hidden = val !== "bank";
    walletFields.hidden = val !== "wallet";
    document.querySelectorAll(".pay-option").forEach(function (el) {
      el.classList.toggle("active", el.querySelector("input").value === val);
    });
  }
  payMethods.forEach(function (r) { r.addEventListener("change", togglePayFields); });
  togglePayFields();
 
  function showFieldError(input, msg) {
    var grp = input.closest(".form-group");
    var err = grp ? grp.querySelector(".field-err") : null;
    input.classList.add("invalid");
    if (err) err.textContent = msg;
  }
  function clearFieldError(input) {
    var grp = input.closest(".form-group");
    var err = grp ? grp.querySelector(".field-err") : null;
    input.classList.remove("invalid");
    if (err) err.textContent = "";
  }
 
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var valid = true;
 
    [
      { id: "custName", msg: "Vui lòng nhập họ tên." },
      { id: "custPhone", msg: "Vui lòng nhập số điện thoại hợp lệ.", pattern: /^[0-9]{9,11}$/ },
      { id: "custAddress", msg: "Vui lòng nhập địa chỉ giao hàng." },
    ].forEach(function (f) {
      var input = document.getElementById(f.id);
      var val = input.value.trim();
      if (!val || (f.pattern && !f.pattern.test(val))) {
        showFieldError(input, f.msg);
        valid = false;
      } else {
        clearFieldError(input);
      }
    });
 
    var payVal = document.querySelector("input[name='payMethod']:checked").value;

    if (payVal === "bank") {
      ["bankName", "bankAccountNumber"].forEach(function (id) {
        var input = document.getElementById(id);
        if (!input.value.trim()) {
          showFieldError(input, "Vui lòng điền đầy đủ thông tin ngân hàng.");
          valid = false;
        } else {
          clearFieldError(input);
        }
      });
    }
    if (payVal === "wallet") {
      var walletPhone = document.getElementById("walletPhone");
      if (!walletPhone.value.trim()) {
        showFieldError(walletPhone, "Vui lòng nhập số điện thoại ví điện tử.");
        valid = false;
      } else {
        clearFieldError(walletPhone);
      }
    }
 
    if (!valid) {
      showToast("Vui lòng kiểm tra lại thông tin nhé!");
      return;
    }
 
    // Đặt hàng thành công: dọn giỏ hàng + mã giảm giá, về trang chủ
    saveCart([]);
    saveAppliedCoupon(null);
    sessionStorage.setItem("qleite-order-success", "1");
    window.location.href = "index.html";
  });
 
  renderOrder();
})();
 