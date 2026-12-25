/* Coming-soon gate (Spec 006). Set ON = false at launch. */
(function () {
  var ON = true;
  var K = 'tl-preview';
  var q = location.search;
  try {
    if (/[?&]preview=off\b/.test(q)) localStorage.removeItem(K);
    else if (/[?&]preview\b/.test(q)) localStorage.setItem(K, '1');
    if (!ON || localStorage.getItem(K)) return;
  } catch (e) { if (!ON) return; }
  var s = document.currentScript;
  location.replace(new URL('../../soon.html', s ? s.src : location.href).href);
})();
