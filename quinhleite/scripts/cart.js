// JavaScript Document
/* =====================================================================
   cart.js - Logic cho trang giỏ hàng đầy đủ (giohang.html)
   Render danh sách, sửa số lượng, áp mã giảm giá, chuyển sang thanh toán.
   ===================================================================== */
(function () {
  var listWrap = document.getElementById("cartFullList");
  if (!listWrap) return;
 
  var pageGrid = document.querySelector(".cart-page-grid");
  var emptyWrap = document.getElementById("cartFullEmpty");
  var summaryWrap = document.getElementById("cartSummary");
  var couponInput = document.getElementById("couponInput");
  var couponBtn = document.getElementById("couponApplyBtn");
  var couponMsg = document.getElementById("couponMsg");
  var couponAppliedRow = document.getElementById("couponAppliedRow");
  var goCheckoutBtn = document.getElementById("goCheckoutBtn");
 
  var elSubtotal = document.getElementById("sumSubtotal");
  var elShipping = document.getElementById("sumShipping");
  var elDiscount = document.getElementById("sumDiscount");
  var elDiscountRow = document.getElementById("sumDiscountRow");
  var elTotal = document.getElementById("sumTotal");
 
  function renderList() {
    var cart = getCart();
    if (cart.length === 0) {
      listWrap.hidden = true;
      summaryWrap.hidden = true;
      emptyWrap.hidden = false;
      pageGrid.classList.add("is-empty");
      return;
    }
    listWrap.hidden = false;
    summaryWrap.hidden = false;
    emptyWrap.hidden = true;
    pageGrid.classList.remove("is-empty");
 
    listWrap.innerHTML = cart.map(function (i) {
      return (
        '<div class="cart-row">' +
          '<img data-img="images/' + i.img + '" alt="' + i.name + '">' +
          '<div class="cart-row-info">' +
            '<h4>' + i.name + '</h4>' +
            '<div class="cart-row-price">' + formatPrice(i.price) + '</div>' +
          '</div>' +
          '<div class="qty">' +
            '<button data-act="dec" data-id="' + i.id + '">−</button>' +
            '<span>' + i.qty + '</span>' +
            '<button data-act="inc" data-id="' + i.id + '">+</button>' +
          '</div>' +
          '<div class="cart-row-total">' + formatPrice(i.price * i.qty) + '</div>' +
          '<button class="ci-remove" data-act="rm" data-id="' + i.id + '" aria-label="Xoá">✕</button>' +
        '</div>'
      );
    }).join("");
    if (typeof initImages === "function") initImages(listWrap);
  }
 
  function renderSummary() {
    var s = computeOrderSummary();
    elSubtotal.textContent = formatPrice(s.subtotal);
    elShipping.textContent = s.shipping > 0 ? formatPrice(s.shipping) : "Miễn phí";
    elTotal.textContent = formatPrice(s.total);
 
    if (s.code && !s.couponError) {
      elDiscountRow.hidden = false;
      elDiscount.textContent = "−" + formatPrice(s.discount);
      couponAppliedRow.hidden = false;
      couponAppliedRow.querySelector(".coupon-applied-code").textContent = s.code;
      couponAppliedRow.querySelector(".coupon-applied-desc").textContent = s.coupon.label;
      couponInput.value = "";
    } else {
      elDiscountRow.hidden = true;
      couponAppliedRow.hidden = true;
    }
 
    if (s.couponError) {
      couponMsg.textContent = s.couponError;
      couponMsg.className = "coupon-msg err show";
    }
  }
 
  function refresh() {
    renderList();
    renderSummary();
  }
 
  listWrap.addEventListener("click", function (e) {
    var act = e.target.closest("[data-act]");
    if (!act) return;
    var id = act.dataset.id;
    if (act.dataset.act === "inc") changeQty(id, 1);
    if (act.dataset.act === "dec") changeQty(id, -1);
    if (act.dataset.act === "rm") removeFromCart(id);
    refresh();
  });
 
  couponBtn.addEventListener("click", applyCoupon);
  couponInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") applyCoupon();
  });
 
  function applyCoupon() {
    var code = couponInput.value.trim().toUpperCase();
    couponMsg.className = "coupon-msg";
    couponMsg.textContent = "";
    if (!code) {
      couponMsg.textContent = "Bạn chưa nhập mã giảm giá.";
      couponMsg.className = "coupon-msg err show";
      return;
    }
    var coupon = COUPONS[code];
    if (!coupon) {
      couponMsg.textContent = "Mã \"" + code + "\" không tồn tại hoặc đã hết hạn.";
      couponMsg.className = "coupon-msg err show";
      return;
    }
    var subtotal = getCartSubtotal();
    if (coupon.minSubtotal && subtotal < coupon.minSubtotal) {
      couponMsg.textContent = "Mã " + code + " cần đơn hàng tối thiểu " + formatPrice(coupon.minSubtotal) + ".";
      couponMsg.className = "coupon-msg err show";
      return;
    }
    saveAppliedCoupon(code);
    couponMsg.textContent = "Áp dụng mã \"" + code + "\" thành công: " + coupon.label + "!";
    couponMsg.className = "coupon-msg ok show";
    showToast("Đã áp dụng mã " + code);
    refresh();
  }
 
  couponAppliedRow.querySelector(".coupon-remove").addEventListener("click", function () {
    saveAppliedCoupon(null);
    couponMsg.textContent = "";
    couponMsg.className = "coupon-msg";
    refresh();
  });
 
  goCheckoutBtn.addEventListener("click", function () {
    if (getCart().length === 0) { showToast("Giỏ hàng đang trống nhé!"); return; }
    window.location.href = "thanhtoan.html";
  });
 
  refresh();
})();