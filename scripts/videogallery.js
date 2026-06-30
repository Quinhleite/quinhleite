// JavaScript Document
document.addEventListener("DOMContentLoaded", function () {
  var clips = [
    { title: "Cắm hoa tươi",       src: "video/hoa.mp4" },
    { title: "Hoa lụa decor",      src: "video/mockhoa.mp4" },
    { title: "Pha trà thảo mộc",   src: "video/phatra.mp4" },
    { title: "Làm bánh sừng bò",   src: "video/banhsungbo.mp4" }
  ];

  var gallery = document.getElementById("videoGallery");
  if (!gallery) return; // trang nào không có gallery thì bỏ qua

  var player = document.getElementById("videoPlayer");
  var source = player.querySelector("source");
  var tabsWrap = document.getElementById("videoTabs");
  var current = 0;

  function renderTabs() {
    tabsWrap.innerHTML = clips.map(function (c, i) {
      return '<button class="video-tab' + (i === current ? ' active' : '') + '" data-i="' + i + '">' + c.title + '</button>';
    }).join("");
  }

  function loadClip(i) {
    current = (i + clips.length) % clips.length;
    source.src = clips[current].src;
    player.load();
    renderTabs();
  }
function loadClip(i) {
  current = (i + clips.length) % clips.length;
  source.src = clips[current].src;
  player.load();
  player.play().catch(function () {}); // thêm dòng này
  renderTabs();
}
  tabsWrap.addEventListener("click", function (e) {
    var btn = e.target.closest(".video-tab");
    if (btn) loadClip(Number(btn.dataset.i));
  });

  document.getElementById("videoPrev").addEventListener("click", function () { loadClip(current - 1); });
  document.getElementById("videoNext").addEventListener("click", function () { loadClip(current + 1); });

  loadClip(0);
});