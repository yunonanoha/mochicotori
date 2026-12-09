/* MOCHICOTORI カラーテーマ切り替え（theme.js）
   - 選んだテーマを localStorage に保存し、全ページで引き継ぐ
   - マスコット画像もテーマごとに差し替える
   画像は /img/ に以下の名前で置くこと:
     通常      img/MOCHICOTORI.png（既存）
     紅葉      img/MOCHICOTORI_koyo.png
     星夜月    img/MOCHICOTORI_starryNight.png（本体のみ版）
     お姫様    img/MOCHICOTORI_ohimesama.png
*/
(function () {
  // ブラウザ専用。server.js（Node）に貼ると window が無くてサーバーが起動しなくなるので、
  // 万一貼ってしまってもここで何もせず終了する（サーバーは落ちない）。
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  var MASCOTS = {
    white: '/img/MOCHICOTORI.png',
    koyo: '/img/MOCHICOTORI_koyo.png',
    starryNight: '/img/MOCHICOTORI_starryNight.png',
    ohimesama: '/img/MOCHICOTORI_ohimesama.png'
  };

  function applyTheme(name) {
    if (!MASCOTS[name]) name = 'white';
    document.documentElement.setAttribute('data-theme', name);
    try { localStorage.setItem('mochicotori-theme', name); } catch (e) {}
    var src = MASCOTS[name];
    document.querySelectorAll('.logo-Mochicotori, .ss-logo-img, #topLogo, footer img')
      .forEach(function (img) { img.src = src; });
    document.querySelectorAll('.theme-select')
      .forEach(function (sel) { sel.value = name; });
  }
  window.applyTheme = applyTheme;

  document.addEventListener('DOMContentLoaded', function () {
    var saved = 'white';
    try { saved = localStorage.getItem('mochicotori-theme') || 'white'; } catch (e) {}
    applyTheme(saved);
    document.querySelectorAll('.theme-select').forEach(function (sel) {
      sel.addEventListener('change', function () { applyTheme(sel.value); });
    });
  });
})();
