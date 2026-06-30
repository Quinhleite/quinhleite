// JavaScript Document
/* =====================================================================
   main.js - Logic dùng chung cho toàn bộ website Quinh Leite
   Gồm: dark mode, menu mobile, slider, giỏ hàng, mã giảm giá,
        chatbot, hiệu ứng cuộn (reveal), toast thông báo.
   ===================================================================== */
 
/* ===================== 0. TIỆN ÍCH ===================== */
function $(sel, ctx = document) { return ctx.querySelector(sel); }
function $all(sel, ctx = document) { return Array.from(ctx.querySelectorAll(sel)); }
 
let toastTimer;
function showToast(msg) {
  let t = $("#toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast";
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}
 
/* ===================== 1. DARK MODE ===================== */
const THEME_KEY = "qleite-theme";
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  /* Icon mặt trời/mặt trăng được ẩn-hiện bằng CSS theo data-theme */
}
function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || "light";
  applyTheme(saved);
  const btn = $("#themeToggle");
  if (btn) {
    btn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  }
}
 
/* ===================== 2. MENU MOBILE + NAV ACTIVE ===================== */
function initNav() {
  const toggle = $("#menuToggle");
  const links = $("#navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", () => links.classList.toggle("open"));
    $all("a", links).forEach((a) => a.addEventListener("click", () => links.classList.remove("open")));
  }
  // Đánh dấu trang hiện tại
  const page = location.pathname.split("/").pop() || "index.html";
  $all("#navLinks a").forEach((a) => {
    const href = a.getAttribute("href");
    if (href === page || (page === "" && href === "index.html")) a.classList.add("active");
  });
}
 
/* ===================== 3. SLIDER BANNER ===================== */
function initSlider() {
  const slider = $("#heroSlider");
  if (!slider) return;
  const slides = $all(".slide", slider);
  const dotsWrap = $("#sliderDots");
  let idx = 0, timer;
 
  if (dotsWrap) {
    slides.forEach((_, i) => {
      const b = document.createElement("button");
      if (i === 0) b.classList.add("active");
      b.addEventListener("click", () => go(i, true));
      dotsWrap.appendChild(b);
    });
  }
  const dots = dotsWrap ? $all("button", dotsWrap) : [];
 
  function go(n, manual) {
    slides[idx].classList.remove("active");
    if (dots[idx]) dots[idx].classList.remove("active");
    idx = (n + slides.length) % slides.length;
    slides[idx].classList.add("active");
    if (dots[idx]) dots[idx].classList.add("active");
    if (manual) restart();
  }
  function next() { go(idx + 1); }
  function start() { timer = setInterval(next, 5000); }
  function restart() { clearInterval(timer); start(); }
 
  const prevBtn = $("#sliderPrev"), nextBtn = $("#sliderNext");
  if (prevBtn) prevBtn.addEventListener("click", () => go(idx - 1, true));
  if (nextBtn) nextBtn.addEventListener("click", () => go(idx + 1, true));
  start();
}
 
/* ===================== 4. GIỎ HÀNG ===================== */
const CART_KEY = "qleite-cart";
function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}
function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((s, i) => s + i.qty, 0);
  $all(".cart-count").forEach((el) => {
    el.textContent = count;
    el.style.display = count > 0 ? "flex" : "none";
  });
}
function getCartSubtotal(cart) {
  cart = cart || getCart();
  return cart.reduce((s, i) => s + i.price * i.qty, 0);
}
function addToCart(id) {
  if (typeof PRODUCTS === "undefined") return;
  const product = PRODUCTS.find((p) => p.id === Number(id));
  if (!product) return;
  const cart = getCart();
  const found = cart.find((i) => i.id === product.id);
  if (found) found.qty += 1;
  else cart.push({ id: product.id, name: product.name, price: product.price, img: product.img, qty: 1 });
  saveCart(cart);
  showToast("Đã thêm \"" + product.name + "\" vào giỏ hàng");
  renderCart();
  openCart();
}
function changeQty(id, delta) {
  const cart = getCart();
  const item = cart.find((i) => i.id === Number(id));
  if (!item) return;
  item.qty += delta;
  const filtered = item.qty <= 0 ? cart.filter((i) => i.id !== item.id) : cart;
  saveCart(filtered);
  renderCart();
}
function removeFromCart(id) {
  saveCart(getCart().filter((i) => i.id !== Number(id)));
  renderCart();
}
function renderCart() {
  const wrap = $("#cartItems");
  if (!wrap) return;
  const cart = getCart();
  if (cart.length === 0) {
    wrap.innerHTML = '<div class="cart-empty">Giỏ hàng đang trống<br>Hãy chọn vài món xinh xắn nhé!</div>';
  } else {
    wrap.innerHTML = cart.map((i) => `
      <div class="cart-item">
        <img data-img="images/${i.img}" alt="${i.name}">
        <div class="ci-info">
          <h4>${i.name}</h4>
          <div class="ci-price">${formatPrice(i.price)}</div>
          <div class="qty">
            <button data-act="dec" data-id="${i.id}">−</button>
            <span>${i.qty}</span>
            <button data-act="inc" data-id="${i.id}">+</button>
          </div>
        </div>
        <button class="ci-remove" data-act="rm" data-id="${i.id}">✕</button>
      </div>`).join("");
    if (typeof initImages === "function") initImages(wrap);
  }
  const total = getCartSubtotal(cart);
  const totalEl = $("#cartTotal");
  if (totalEl) totalEl.textContent = formatPrice(total);
}
function openCart() { $("#cartDrawer")?.classList.add("open"); $("#cartOverlay")?.classList.add("open"); }
function closeCart() { $("#cartDrawer")?.classList.remove("open"); $("#cartOverlay")?.classList.remove("open"); }
 
function initCart() {
  // Mở/đóng
  $("#cartBtn")?.addEventListener("click", openCart);
  $("#cartClose")?.addEventListener("click", closeCart);
  $("#cartOverlay")?.addEventListener("click", closeCart);
  // Thêm vào giỏ (event delegation toàn trang)
  document.addEventListener("click", (e) => {
    const add = e.target.closest(".add-cart");
    if (add) { addToCart(add.dataset.id); return; }
    const act = e.target.closest("[data-act]");
    if (act) {
      const id = act.dataset.id;
      if (act.dataset.act === "inc") changeQty(id, 1);
      if (act.dataset.act === "dec") changeQty(id, -1);
      if (act.dataset.act === "rm") removeFromCart(id);
    }
  });
  // Nút "Thanh toán" trong giỏ hàng nhỏ -> sang trang giỏ hàng đầy đủ
  $("#checkoutBtn")?.addEventListener("click", () => {
    if (getCart().length === 0) { showToast("Giỏ hàng đang trống nhé!"); return; }
    window.location.href = "giohang.html";
  });
  renderCart();
  updateCartCount();
}
 
/* ===================== 5. MÃ GIẢM GIÁ (dùng chung giohang/thanhtoan) ===================== */
const COUPON_KEY = "qleite-coupon";
const COUPONS = {
  QUINH10:  { type: "percent", value: 10, label: "Giảm 10% tổng đơn", desc: "Áp dụng cho mọi đơn hàng." },
  FREESHIP: { type: "shipping", value: 20000, label: "Miễn phí vận chuyển", desc: "Giảm 20.000đ phí ship." },
  QUINH50K: { type: "amount", value: 50000, label: "Giảm 50.000đ", desc: "Áp dụng cho đơn từ 300.000đ.", minSubtotal: 300000 },
};
function getAppliedCoupon() {
  try { return JSON.parse(localStorage.getItem(COUPON_KEY)) || null; }
  catch { return null; }
}
function saveAppliedCoupon(code) {
  if (!code) localStorage.removeItem(COUPON_KEY);
  else localStorage.setItem(COUPON_KEY, JSON.stringify(code));
}
const SHIPPING_FEE = 20000;
/* Tính toán tổng kết đơn hàng dựa trên giỏ + mã đang áp dụng */
function computeOrderSummary() {
  const cart = getCart();
  const subtotal = getCartSubtotal(cart);
  let shipping = subtotal > 0 ? SHIPPING_FEE : 0;
  let discount = 0;
  const code = getAppliedCoupon();
  const coupon = code ? COUPONS[code] : null;
  let couponError = null;
 
  if (coupon) {
    if (coupon.minSubtotal && subtotal < coupon.minSubtotal) {
      couponError = "Mã " + code + " cần đơn tối thiểu " + formatPrice(coupon.minSubtotal);
    } else if (coupon.type === "percent") {
      discount = Math.round(subtotal * coupon.value / 100);
    } else if (coupon.type === "amount") {
      discount = coupon.value;
    } else if (coupon.type === "shipping") {
      discount = Math.min(coupon.value, shipping);
    }
  }
  const total = Math.max(0, subtotal + shipping - discount);
  return { cart, subtotal, shipping, discount, total, code: coupon ? code : null, coupon, couponError };
}
 
/* ===================== 6. CHATBOT ===================== */
/* Mỗi chủ đề có NHIỀU câu trả lời -> bot chọn ngẫu nhiên để đỡ lặp lại */
const BOT_REPLIES = [
  { k: ["ship", "giao hàng", "vận chuyển", "phí ship", "phí giao"],
    a: [
      "Bên mình giao nội thành trong 2-4 giờ, phí ship từ 20.000đ tuỳ khu vực nha!",
      "Giao hàng nhanh lắm luôn á, nội thành chỉ 2-4 tiếng là tới tay bạn rồi. Phí ship tầm 20k thôi nè.",
      "Có mã FREESHIP để miễn phí vận chuyển luôn đó, bạn nhập ở trang giỏ hàng nha!",
    ] },
  { k: ["giờ", "mở cửa", "đóng cửa", "thời gian làm việc"],
    a: [
      "Quán mở cửa 8:00 - 21:00 tất cả các ngày trong tuần ạ.",
      "Bên mình mở cửa từ 8 giờ sáng đến 9 giờ tối mỗi ngày, kể cả cuối tuần luôn nha!",
    ] },
  { k: ["địa chỉ", "ở đâu", "chỗ nào", "cửa hàng nằm"],
    a: [
      "Quinh Leite ở 134 Đường Hoa Trà, Quận 1, TP.HCM. Xem bản đồ ở trang Liên hệ nhé!",
      "Bọn mình ở 134 Đường Hoa Trà, Quận 1 đó ạ, ghé chơi nha!",
    ] },
  { k: ["combo", "hộp quà", "set quà"],
    a: [
      "Các hộp combo quà rất hợp để tặng người thương đó ạ! Có Dream Garden, Healing Day, Sweet Love nè.",
      "Combo quà bên mình gồm hoa, trà, bánh và nến thơm gói chung siêu xinh, ghé mục Sản phẩm > Hộp combo quà xem thử nha!",
    ] },
  { k: ["khuyến mãi", "giảm giá", "mã giảm", "voucher", "coupon"],
    a: [
      "Hiện có mã QUINH10 giảm 10%, FREESHIP miễn phí ship và QUINH50K giảm 50k cho đơn từ 300k nha!",
      "Bạn nhập mã ở trang Giỏ hàng nè: QUINH10 (giảm 10%), FREESHIP (free ship) hoặc QUINH50K (giảm 50k cho đơn từ 300k) ạ.",
    ] },
  { k: ["thanh toán", "trả tiền", "cod", "chuyển khoản", "ví điện tử", "momo", "zalopay"],
    a: [
      "Bên mình hỗ trợ thanh toán khi nhận hàng (COD), chuyển khoản ngân hàng và ví điện tử Momo/ZaloPay nha!",
      "Bạn có thể chọn COD, chuyển khoản hoặc ví điện tử ở bước thanh toán đó ạ, tuỳ ý mình thoải mái nha.",
    ] },
  { k: ["đổi trả", "hoàn tiền", "bảo hành", "lỗi", "hư", "hỏng"],
    a: [
      "Nếu sản phẩm có vấn đề khi nhận hàng, bạn liên hệ hotline 0900 134 134 trong vòng 24h để được hỗ trợ đổi trả nha!",
      "Bên mình hỗ trợ đổi sản phẩm nếu giao sai hoặc hư hỏng, bạn chụp ảnh gửi qua hotline hoặc Facebook giúp mình nha.",
    ] },
  { k: ["liên hệ", "hotline", "số điện thoại", "gọi"],
    a: [
      "Bạn gọi hotline 0900 134 134 hoặc email hello@quinhleite.vn nha, mình phản hồi nhanh lắm!",
      "Liên hệ mình qua hotline 0900 134 134 hoặc ghé trang Liên hệ để nhắn tin nha.",
    ] },
  { k: ["tài khoản", "đăng nhập", "đăng ký"],
    a: [
      "Bạn vào mục Tài khoản ở thanh menu để đăng nhập hoặc đăng ký nha, chỉ mất vài giây thôi!",
    ] },
  { k: ["sinh nhật", "tặng quà", "valentine", "kỷ niệm", "8/3", "20/10", "20/11"],
    a: [
      "Dịp đặc biệt thì mình gợi ý bó hoa Pastel Dịu Dàng hoặc Combo Sweet Love nha, tặng ai cũng thích mê!",
      "Tặng người thương thì bộ Combo Dream Garden hoặc bó hoa Mẫu Đơn sang xịn lắm đó ạ.",
    ] },
  { k: ["xin chào", "hello", "hi ", "chào"],
    a: [

      "Xin chào bạn! Mình có thể giúp gì cho bạn nè? 🌸",
      "Chào bạn, rất vui được gặp bạn ở Quinh Leite nha!",
    ] },
  { k: ["cảm ơn", "thanks", "thank"],
    a: [
      "Dạ không có gì ạ, chúc bạn một ngày thật dịu dàng.",
      "Hihi không có chi nha, hẹn gặp lại bạn ở Quinh Leite nhé!",
    ] },
];
 
/* Nhóm từ khoá để gợi ý sản phẩm theo phân loại, dùng khi không khớp tên cụ thể */
const CATEGORY_KEYWORDS = {
  hoa: ["hoa", "bó hoa", "bông"],
  tra: ["trà"],
  banh: ["bánh", "bánh ngọt", "cake"],
  qua: ["quà lưu niệm", "móc khóa", "nến thơm", "thiệp"],
  combo: ["combo", "hộp quà", "set quà"],
};
 
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
 
/* Tìm sản phẩm theo tên xuất hiện trong câu hỏi -> trả lời kèm giá thật */
function findProductMention(text) {
  if (typeof PRODUCTS === "undefined") return null;
  const t = text.toLowerCase();
  let best = null;
  PRODUCTS.forEach((p) => {
    const name = p.name.toLowerCase();
    // so khớp theo từng từ chính của tên sản phẩm (bỏ qua từ quá ngắn)
    const words = name.split(" ").filter((w) => w.length > 2);
    const matchCount = words.filter((w) => t.includes(w)).length;
    if (matchCount >= 2 && (!best || matchCount > best.matchCount)) {
      best = { product: p, matchCount };
    }
  });
  return best ? best.product : null;
}
 
/* Gợi ý theo phân loại khi người dùng hỏi chung chung (vd: "có hoa gì", "trà nào ngon") */
function findCategoryMention(text) {
  const t = text.toLowerCase();
  for (const cat in CATEGORY_KEYWORDS) {
    if (CATEGORY_KEYWORDS[cat].some((k) => t.includes(k))) return cat;
  }
  return null;
}
 
function botAnswer(text) {
  const t = text.toLowerCase();
 
  // 1) Hỏi đúng tên 1 sản phẩm cụ thể -> trả lời kèm giá + mô tả thật
  const product = findProductMention(t);
  if (product) {
    return `"${product.name}" giá ${formatPrice(product.price)} ạ. ${product.desc} Bạn ghé trang Sản phẩm để thêm vào giỏ hàng nha!`;
  }
 
  // 2) Hỏi theo từ khoá cố định (ship, giờ mở cửa, khuyến mãi...)
  for (const r of BOT_REPLIES) {
    if (r.k.some((k) => t.includes(k))) return pick(r.a);
  }
 
  // 3) Hỏi chung chung theo phân loại (vd: "có hoa nào đẹp không")
  const cat = findCategoryMention(t);
  if (cat && typeof PRODUCTS !== "undefined") {
    const items = PRODUCTS.filter((p) => p.cat === cat).slice(0, 3);
    if (items.length) {
      const names = items.map((p) => p.name + " (" + formatPrice(p.price) + ")").join(", ");
      return "Bên mình có " + names + "... Bạn xem thêm ở trang Sản phẩm nha!";
    }
  }
 
  // 4) Không hiểu -> hỏi lại gợi ý
  const fallback = [
    "Mình chưa hiểu ý bạn lắm. Bạn có thể hỏi về hoa, trà, bánh, combo quà, ship, giờ mở cửa, khuyến mãi hoặc thanh toán nhé!",
    "Bạn hỏi rõ hơn được không nè? Mình có thể tư vấn sản phẩm, mã giảm giá, phí ship hoặc cách thanh toán đó ạ.",
  ];
  return pick(fallback);
}
function addChatMsg(text, who) {
  const body = $("#chatBody");
  if (!body) return;
  const div = document.createElement("div");
  div.className = "chat-msg " + who;
  div.textContent = text;
  body.appendChild(div);
  body.scrollTop = body.scrollHeight;
}
function sendChat(text) {
  if (!text.trim()) return;
  addChatMsg(text, "user");
  setTimeout(() => addChatMsg(botAnswer(text), "bot"), 450);
}
function initChat() {
  const fab = $("#chatFab"), panel = $("#chatPanel");
  if (!fab || !panel) return;
  fab.addEventListener("click", () => panel.classList.toggle("open"));
  $("#chatCloseBtn")?.addEventListener("click", () => panel.classList.remove("open"));
  const input = $("#chatInput");
  $("#chatSend")?.addEventListener("click", () => { sendChat(input.value); input.value = ""; });
  input?.addEventListener("keydown", (e) => { if (e.key === "Enter") { sendChat(input.value); input.value = ""; } });
  $all(".chat-quick button").forEach((b) =>
    b.addEventListener("click", () => sendChat(b.textContent))
 
  );
}
 
/* ===================== 7. HIỆU ỨNG CUỘN (REVEAL) ===================== */
function initReveal() {
  const els = $all(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("visible")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  els.forEach((e) => io.observe(e));
}
 
/* ===================== 8. NĂM FOOTER ===================== */
function initYear() {
  const y = $("#year");
  if (y) y.textContent = new Date().getFullYear();
}
 
/* ===================== 9. TOAST CẢM ƠN SAU KHI ĐẶT HÀNG ===================== */
function checkOrderSuccess() {
  if (sessionStorage.getItem("qleite-order-success") === "1") {
    sessionStorage.removeItem("qleite-order-success");
    setTimeout(() => showToast("Cảm ơn bạn đã đặt hàng tại Quinh Leite! 🌸"), 400);
  }
}
 
/* ===================== KHỞI CHẠY ===================== */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNav();
  initSlider();
  if (typeof initImages === "function") initImages();
  initCart();
  initChat();
  initReveal();
  initYear();
  checkOrderSuccess();
});