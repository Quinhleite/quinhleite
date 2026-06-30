// JavaScript Document
/* =====================================================================
   account.js - Đăng nhập / Đăng ký (giao diện, lưu tạm localStorage)
   Lưu ý: đây là bản demo cho đồ án, KHÔNG mã hoá mật khẩu, KHÔNG dùng
   cho dữ liệu thật. Mục đích minh hoạ chức năng phía client.
   ===================================================================== */

const USERS_KEY = "qleite-users";
const SESSION_KEY = "qleite-session";

function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; }
  catch { return []; }
}
function saveUsers(list) { localStorage.setItem(USERS_KEY, JSON.stringify(list)); }
function setSession(email) { localStorage.setItem(SESSION_KEY, email); }
function getSession() { return localStorage.getItem(SESSION_KEY); }
function clearSession() { localStorage.removeItem(SESSION_KEY); }

function showFormMsg(el, text, ok) {
  el.textContent = text;
  el.className = "form-msg show " + (ok ? "ok" : "err");
}

document.addEventListener("DOMContentLoaded", () => {
  const tabLogin = document.getElementById("tabLogin");
  const tabRegister = document.getElementById("tabRegister");
  const formLogin = document.getElementById("formLogin");
  const formRegister = document.getElementById("formRegister");
  const authBox = document.getElementById("authBox");
  const welcomeBox = document.getElementById("welcomeBox");

  // ----- Chuyển tab -----
  function switchTab(which) {
    const login = which === "login";
    tabLogin.classList.toggle("active", login);
    tabRegister.classList.toggle("active", !login);
    formLogin.classList.toggle("active", login);
    formRegister.classList.toggle("active", !login);
  }
  tabLogin?.addEventListener("click", () => switchTab("login"));
  tabRegister?.addEventListener("click", () => switchTab("register"));

  // ----- Hiển thị trạng thái đăng nhập -----
  function renderState() {
    const email = getSession();
    if (email && welcomeBox && authBox) {
      const users = getUsers();
      const u = users.find((x) => x.email === email);
      const name = u ? u.name : email;
      authBox.style.display = "none";
      welcomeBox.style.display = "block";
      document.getElementById("welcomeName").textContent = name;
      document.getElementById("welcomeEmail").textContent = email;
      document.getElementById("avatarLetter").textContent = (name[0] || "Q").toUpperCase();
    } else if (authBox && welcomeBox) {
      authBox.style.display = "block";
      welcomeBox.style.display = "none";
    }
  }

  // ----- Đăng ký -----
  formRegister?.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = document.getElementById("registerMsg");
    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const pass = document.getElementById("regPass").value;
    const pass2 = document.getElementById("regPass2").value;

    if (name.length < 2) return showFormMsg(msg, "Tên phải có ít nhất 2 ký tự.", false);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return showFormMsg(msg, "Email không hợp lệ.", false);
    if (pass.length < 6) return showFormMsg(msg, "Mật khẩu cần tối thiểu 6 ký tự.", false);
    if (pass !== pass2) return showFormMsg(msg, "Mật khẩu nhập lại không khớp.", false);

    const users = getUsers();
    if (users.some((u) => u.email === email)) return showFormMsg(msg, "Email này đã được đăng ký.", false);

    users.push({ name, email, pass });
    saveUsers(users);
    setSession(email);
    showFormMsg(msg, "Đăng ký thành công! Đang đăng nhập...", true);
    setTimeout(renderState, 700);
  });

  // ----- Đăng nhập -----
  formLogin?.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = document.getElementById("loginMsg");
    const email = document.getElementById("logEmail").value.trim().toLowerCase();
    const pass = document.getElementById("logPass").value;
    const users = getUsers();
    const u = users.find((x) => x.email === email);
    if (!u || u.pass !== pass) return showFormMsg(msg, "Email hoặc mật khẩu chưa đúng.", false);
    setSession(email);
    showFormMsg(msg, "Đăng nhập thành công!", true);
    setTimeout(renderState, 600);
  });

  // ----- Đăng xuất -----
  document.getElementById("logoutBtn")?.addEventListener("click", () => {
    clearSession();
    renderState();
  });

  renderState();
});