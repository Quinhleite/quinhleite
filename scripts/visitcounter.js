// JavaScript Document
(function () {
  var COUNTER_KEY = "t25-tkdh2-quinhleite-tongluot"; // tên riêng, tránh trùng người khác
  var API = "https://countapi.mileshilliard.com/api/v1";
  var SESSION_FLAG = "ql_session_counted";

  function showCount(value) {
    document.querySelectorAll(".visit-count-num").forEach(function (el) {
      el.textContent = Number(value).toLocaleString("vi-VN");
    });
  }

  var daDem = sessionStorage.getItem(SESSION_FLAG);

  if (daDem) {
    // Phiên này đã tính rồi (đang lướt sang trang khác) -> chỉ hiện lại, KHÔNG tăng nữa
    showCount(daDem);
  } else {
    // Lần đầu vào site trong phiên này -> tăng thêm 1
    fetch(API + "/hit/" + COUNTER_KEY)
      .then(function (res) { return res.json(); })
      .then(function (data) {
        sessionStorage.setItem(SESSION_FLAG, data.value);
        showCount(data.value);
      })
      .catch(function () {
        document.querySelectorAll(".visit-count-num").forEach(function (el) {
          el.textContent = "—";
        });
      });
  }
})();