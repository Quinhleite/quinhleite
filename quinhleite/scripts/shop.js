// JavaScript Document
/* =====================================================================
   shop.js - Lọc / tìm kiếm / sắp xếp sản phẩm cho trang sanpham.html
   ===================================================================== */
(function () {
  var grid = document.getElementById("productGrid");
  if (!grid) return;

  var tabsWrap = document.getElementById("filterTabs");
  var searchInput = document.getElementById("searchInput");
  var sortSelect = document.getElementById("sortSelect");
  var resultCount = document.getElementById("resultCount");
  var emptyState = document.getElementById("emptyState");

  var state = { cat: "all", q: "", sort: "default" };

  /* ---- Tạo nút lọc từ danh sách phân loại ---- */
  tabsWrap.innerHTML = CATEGORIES.map(function (c) {
    return '<button class="filter-tab" data-cat="' + c.key + '">' + c.label + "</button>";
  }).join("");

  function setActiveTab() {
    tabsWrap.querySelectorAll(".filter-tab").forEach(function (b) {
      b.classList.toggle("active", b.dataset.cat === state.cat);
    });
  }

  /* ---- Lọc + sắp xếp rồi render ---- */
  function render() {
    var list = PRODUCTS.filter(function (p) {
      var okCat = state.cat === "all" || p.cat === state.cat;
      var okQ = !state.q || p.name.toLowerCase().indexOf(state.q) > -1;
      return okCat && okQ;
    });

    if (state.sort === "asc") list.sort(function (a, b) { return a.price - b.price; });
    else if (state.sort === "desc") list.sort(function (a, b) { return b.price - a.price; });
    else if (state.sort === "name") list.sort(function (a, b) { return a.name.localeCompare(b.name, "vi"); });

    grid.innerHTML = list.map(productCardHTML).join("");
    initImages(grid);
    initReveal();

    var cat = CATEGORIES.find(function (c) { return c.key === state.cat; });
    resultCount.textContent = "Hiển thị " + list.length + " sản phẩm" +
      (state.cat !== "all" ? " trong \"" + cat.label + "\"" : "");
    emptyState.hidden = list.length > 0;
  }

  /* ---- Sự kiện ---- */
  tabsWrap.addEventListener("click", function (e) {
    var btn = e.target.closest(".filter-tab");
    if (!btn) return;
    state.cat = btn.dataset.cat;
    setActiveTab();
    render();
  });

  searchInput.addEventListener("input", function () {
    state.q = searchInput.value.trim().toLowerCase();
    render();
  });

  sortSelect.addEventListener("change", function () {
    state.sort = sortSelect.value;
    render();
  });

  /* ---- Đọc hash từ trang chủ: sanpham.html#hoa ---- */
  var hash = (location.hash || "").replace("#", "");
  if (hash && CATEGORIES.some(function (c) { return c.key === hash; })) {
    state.cat = hash;
  }

  setActiveTab();
  render();
})();