// JavaScript Document
/* =====================================================================
   products2.js - Dữ liệu sản phẩm cho trang sanpham.html
   Hoa & Trà Quinh Leite
   ---------------------------------------------------------------------
   GHI CHÚ ẢNH:
   - Trường "img" chỉ ghi TÊN ẢNH, KHÔNG có đuôi file.
   - Script tự thử lần lượt: .jpg .png .jpeg .webp
   - Tên ảnh phải TRÙNG KHỚP với tên file trong thư mục images/
     (kể cả khoảng trắng, viết hoa)
   ===================================================================== */
 
const CATEGORIES = [
  { key: "all",   label: "Tất cả",        emoji: "🌿" },
  { key: "hoa",   label: "Hoa tươi",      emoji: "🌸" },
  { key: "tra",   label: "Trà",           emoji: "🍵" },
  { key: "banh",  label: "Bánh ngọt",     emoji: "🍰" },
  { key: "qua",   label: "Quà lưu niệm",  emoji: "🎁" },
  { key: "combo", label: "Hộp combo quà", emoji: "🎀" },
];
 
const PRODUCTS = [
 
  // ── HOA TƯƠI ──────────────────────────────────────────────────────
  {
    id: 1,
    name: "Bó hoa Pastel Dịu Dàng",
    cat: "hoa",
    price: 250000,
    img: "bouquet1",
    badge: "Bán chạy",
    desc: "Bó hoa tông pastel nhẹ nhàng, hợp tặng dịp sinh nhật."
  },
  {
    id: 2,
    name: "Bó hoa Hồng Phấn",
    cat: "hoa",
    price: 280000,
    img: "bouquet2",
    desc: "Hồng phấn ngọt ngào gói trong giấy kraft mộc mạc."
  },
  {
    id: 3,
    name: "Bó hoa Trắng Tinh Khôi",
    cat: "hoa",
    price: 320000,
    img: "bouquet3",
    desc: "Sắc trắng thanh lịch cho những lời chúc trang trọng."
  },
  {
    id: 4,
    name: "Bó hoa Đồng Nội",
    cat: "hoa",
    price: 240000,
    img: "bouquet4",
    desc: "Hoa cỏ tự nhiên mang hơi thở mùa hè dịu dàng."
  },
  {
    id: 5,
    name: "Bó hoa Mẫu Đơn",
    cat: "hoa",
    price: 350000,
    img: "bouquet5",
    badge: "Cao cấp",
    desc: "Mẫu đơn bung nở sang trọng cho dịp đặc biệt."
  },
  {
    id: 6,
    name: "Bó hoa Nắng Mai",
    cat: "hoa",
    price: 300000,
    img: "bouquet6",
    desc: "Sắc vàng cam ấm áp như tia nắng ban mai."
  },
  {
    id: 7,
    name: "Bó hoa Pastel Voan Nhẹ",
    cat: "hoa",
    price: 310000,
    img: "bouquet7",
    badge: "Mới",
    desc: "Bó hoa pastel bọc voan nhẹ, lãng mạn và tinh tế."
  },
  {
    id: 8,
    name: "Bó hoa Hồng Mix Trắng",
    cat: "hoa",
    price: 290000,
    img: "bouquet8",
    desc: "Kết hợp hồng và trắng thanh thoát, phù hợp mọi dịp."
  },
 
  // ── TRÀ ────────────────────────────────────────────────────────────
  {
    id: 9,
    name: "Trà Hoa Cúc Chamomile",
    cat: "tra",
    price: 120000,
    img: "chamomile",
    badge: "Mới",
    desc: "Trà hoa cúc thư giãn, hỗ trợ giấc ngủ ngon."
  },
  {
    id: 10,
    name: "Trà Lài Jasmine",
    cat: "tra",
    price: 110000,
    img: "jasmine",
    desc: "Hương lài thanh mát, dịu nhẹ cho buổi chiều."
  },
  {
    id: 11,
    name: "Trà Oải Hương Lavender",
    cat: "tra",
    price: 135000,
    img: "lavender",
    desc: "Oải hương Provence thơm dịu, giúp an thần."
  },
  {
    id: 12,
    name: "Trà Đào Peach",
    cat: "tra",
    price: 125000,
    img: "peach-tea",
    badge: "Bán chạy",
    desc: "Trà đào ngọt thanh, thơm lừng vị trái cây."
  },
  {
    id: 13,
    name: "Trà Hoa Hồng Rose",
    cat: "tra",
    price: 140000,
    img: "rose-tea",
    desc: "Nụ hồng sấy thơm nồng, đẹp da, dịu lòng."
  },
  {
    id: 14,
    name: "Trà Sakura",
    cat: "tra",
    price: 150000,
    img: "sakura-tea",
    desc: "Hương anh đào Nhật Bản tinh tế, hiếm có."
  },
  {
    id: 15,
    name: "Trà Vải Lychee",
    cat: "tra",
    price: 130000,
    img: "Lychee tea",
    badge: "Mới",
    desc: "Vị vải thiều ngọt thanh, thơm mát ngày hè."
  },
  {
    id: 16,
    name: "Trà Táo Quế Apple Cinnamon",
    cat: "tra",
    price: 128000,
    img: "Apple Cinnamon Tea",
    desc: "Táo và quế kết hợp ấm nồng, ấm áp mùa lạnh."
  },
 
  // ── BÁNH NGỌT ──────────────────────────────────────────────────────
  {
    id: 17,
    name: "Bento Cake Mini",
    cat: "banh",
    price: 180000,
    img: "Bento Cake",
    badge: "Bán chạy",
    desc: "Bánh bento cá nhân xinh xắn, viết chữ theo yêu cầu."
  },
  {
    id: 18,
    name: "Croissant Hạnh Nhân",
    cat: "banh",
    price: 45000,
    img: "Croissant",
    desc: "Bánh sừng bò bơ thơm phủ hạnh nhân giòn rụm."
  },
  {
    id: 19,
    name: "Macaron Thỏ Bông",
    cat: "banh",
    price: 95000,
    img: "Macaron",
    desc: "Set macaron pastel tạo hình thỏ bông đáng yêu."
  },
  {
    id: 20,
    name: "Mousse Cam Sả Đào",
    cat: "banh",
    price: 75000,
    img: "Mousse peach orange lemongrass",
    desc: "Mousse cam sả đào chua ngọt, mát lạnh sảng khoái."
  },
  {
    id: 21,
    name: "Mousse Dâu Tây",
    cat: "banh",
    price: 75000,
    img: "Mousse strawberry",
    desc: "Mousse dâu tây tươi mềm mịn, ngọt dịu."
  },
  {
    id: 22,
    name: "Mousse Đào Mùa Hè",
    cat: "banh",
    price: 78000,
    img: "peach summer Mousse",
    desc: "Vị đào mùa hè tươi mát cho ngày nắng."
  },
  {
    id: 23,
    name: "Wagashi Hoa Sen",
    cat: "banh",
    price: 130000,
    img: "Wagashi lotus",
    badge: "Cao cấp",
    desc: "Bánh wagashi tạo hình hoa sen tinh xảo kiểu Nhật."
  },
  {
    id: 24,
    name: "Canelé Pháp",
    cat: "banh",
    price: 55000,
    img: "Canelé",
    badge: "Mới",
    desc: "Bánh canelé Bordeaux vỏ giòn, nhân mềm thơm vani rum."
  },
 
  // ── QUÀ LƯU NIỆM ──────────────────────────────────────────────────
  {
    id: 25,
    name: "Móc Khóa Hoa Len",
    cat: "qua",
    price: 65000,
    img: "mockhoa",
    desc: "Móc khóa hoa len handmade nhỏ xinh, nhiều màu."
  },
  {
    id: 26,
    name: "Túi Thơm Thảo Mộc Mini",
    cat: "qua",
    price: 55000,
    img: "herb bag mini",
    badge: "Mới",
    desc: "Túi thơm thảo mộc mini treo phòng, treo xe."
  },
  {
    id: 27,
    name: "Thiệp Viết Tay",
    cat: "qua",
    price: 35000,
    img: "letter card",
    desc: "Thiệp thiết kế riêng, viết tay theo yêu cầu."
  },
  {
    id: 28,
    name: "Nến Thơm Tealight",
    cat: "qua",
    price: 89000,
    img: "scented candles",
    desc: "Set nến thơm tealight hương hoa cỏ thư giãn."
  },
  {
    id: 29,
    name: "Thỏ Bông Mini",
    cat: "qua",
    price: 99000,
    img: "stuffed rabbit mini",
    desc: "Thỏ bông mini mềm mại, kèm phụ kiện dễ thương."
  },
  {
    id: 30,
    name: "Set Quà White Serenity",
    cat: "qua",
    price: 250000,
    img: "white serenity",
    desc: "Set quà tông trắng thanh khiết, sang trọng."
  },
  {
    id: 31,
    name: "Bath Bomb Thảo Mộc",
    cat: "qua",
    price: 75000,
    img: "Bath bomb",
    badge: "Mới",
    desc: "Viên tắm thảo mộc thơm dịu, thư giãn toàn thân."
  },
  {
    id: 32,
    name: "Bookmark Ép Hoa",
    cat: "qua",
    price: 30000,
    img: "Bookmark",
    desc: "Bookmark ép hoa khô handmade, xinh xắn cho sách."
  },
 
  // ── HỘP COMBO QUÀ ─────────────────────────────────────────────────
  {
    id: 33,
    name: "Combo Dream Garden",
    cat: "combo",
    price: 450000,
    img: "dream garden",
    badge: "Hot",
    desc: "Hộp quà khu vườn mơ ước: hoa, trà và nến thơm."
  },
  {
    id: 34,
    name: "Combo Healing Day",
    cat: "combo",
    price: 520000,
    img: "Healing day",
    desc: "Combo chữa lành: trà thảo mộc, nến và túi thơm."
  },
  {
    id: 35,
    name: "Combo Sweet Love",
    cat: "combo",
    price: 650000,
    img: "sweet love",
    badge: "Cao cấp",
    desc: "Hộp quà tình yêu ngọt ngào: hoa, bánh và trà."
  },
 {
    id: 36,
    name: "Combo summer peach",
    cat: "combo",
    price: 650000,
    img: "summer peach",
    badge: "Cao cấp",
    desc: "Hộp quà Mát mẻ vui tươi: hoa, bánh và trà."
  },
 
];
 
/* ── Định dạng tiền VND ───────────────────────────────────────────── */
function formatPrice(n) {
  return n.toLocaleString("vi-VN") + "đ";
}
 
/* ── Resolver ảnh: tự thử nhiều đuôi file ────────────────────────── */
const IMG_EXTS = ["jpg", "png", "jpeg", "webp", "JPG", "PNG"];
 
function resolveImg(imgEl) {
  const base = imgEl.dataset.img;
  if (!base) return;
  let i = 0;
  imgEl.onerror = function () {
    i++;
    if (i < IMG_EXTS.length) {
      imgEl.src = base + "." + IMG_EXTS[i];
    } else {
      imgEl.onerror = null;
      imgEl.classList.add("img-fallback");
      imgEl.src = placeholderSVG(imgEl.alt || "Quinh Leite");
    }
  };
  imgEl.src = base + "." + IMG_EXTS[0];
}
 
/* ── Ảnh dự phòng SVG pastel khi không tìm thấy file thật ─────────── */
function placeholderSVG(text) {
  const t = String(text).slice(0, 22);
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500">' +
    '<rect width="400" height="500" fill="#fdeee6"/>' +
    '<circle cx="200" cy="210" r="34" fill="#e08aa3"/>' +
    '<circle cx="200" cy="210" r="14" fill="#fdeee6"/>' +
    '<text x="50%" y="64%" font-family="Quicksand,sans-serif" font-size="16"' +
    ' fill="#9c8a80" text-anchor="middle">' +
    t.replace(/&/g, "&amp;").replace(/</g, "&lt;") +
    "</text></svg>";
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
 
/* ── Quét toàn bộ ảnh có data-img để áp resolver ─────────────────── */
function initImages(root) {
  (root || document).querySelectorAll("img[data-img]").forEach(resolveImg);
}
 
/* ── Render 1 thẻ sản phẩm ───────────────────────────────────────── */
function productCardHTML(p) {
  const catLabel = (CATEGORIES.find(function (c) { return c.key === p.cat; }) || {}).label || "";
  return (
    '<article class="product-card reveal" data-cat="' + p.cat + '" data-name="' + p.name.toLowerCase() + '">' +
      '<div class="product-media">' +
        (p.badge ? '<span class="product-badge">' + p.badge + "</span>" : "") +
        '<span class="product-tag">' + catLabel + "</span>" +
        '<a href="chitiet.html?id=' + p.id + '"><img data-img="images/' + p.img + '" alt="' + p.name + '" loading="lazy"></a>' +
      "</div>" +
      '<div class="product-body">' +
        '<a href="chitiet.html?id=' + p.id + '" style="text-decoration:none;color:inherit"><h3>' + p.name + "</h3></a>" +
        '<p class="desc">' + p.desc + "</p>" +
        '<div class="product-foot">' +
          '<span class="price">' + formatPrice(p.price) + "</span>" +
          '<button class="add-cart" data-id="' + p.id + '">Thêm vào giỏ</button>' +
        "</div>" +
      "</div>" +
    "</article>"
  );
}