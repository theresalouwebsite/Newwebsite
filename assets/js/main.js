/* Theresa Lou – Komfortfunktionen. Die Seite funktioniert auch ohne dieses Skript. */
(function () {
  var body = document.body;

  /* Kopfzeile hell auf dem Titelbild, sonst schwarz (nur Startseite) */
  var hero = document.querySelector('.hero');
  function ink() {
    if (hero) body.classList.toggle('onphoto', window.scrollY < hero.offsetHeight - 64);
  }

  /* Feste Texte unten auf der Startseite ausblenden, sobald der Footer kommt */
  var tags = document.querySelectorAll('.tag');
  var foot = document.querySelector('.site-footer');
  function tagInk() {
    if (!tags.length || !foot) return;
    var off = foot.getBoundingClientRect().top < window.innerHeight - 40;
    tags.forEach(function (t) { t.classList.toggle('off', off); });
  }

  window.addEventListener('scroll', function () { ink(); tagInk(); }, { passive: true });
  window.addEventListener('resize', tagInk);
  ink(); tagInk();

  /* Menü: Schließen ohne Sprung nach oben (ohne JS springt der Link auf die Seite zurück) */
  var close = document.querySelector('.menu .close');
  if (close) close.addEventListener('click', function (e) {
    e.preventDefault();
    var y = window.scrollY;
    location.hash = '';
    history.replaceState(null, '', location.pathname + location.search);
    window.scrollTo(0, y);
  });

  /* Raster: durch Bilder blättern, Zähler, am Ende zur Projektseite */
  document.querySelectorAll('.st').forEach(function (st) {
    var tr = st.querySelector('.track');
    var cnt = st.querySelector('.count');
    var n = tr.querySelectorAll('img').length;
    var href = st.getAttribute('data-href');
    var t;
    if (n < 2 || !cnt) return;
    tr.addEventListener('scroll', function () {
      var k = Math.round(tr.scrollLeft / tr.clientWidth);
      cnt.textContent = Math.min(k + 1, n) + ' / ' + n;
      cnt.style.opacity = k >= n ? 0 : 1;
      clearTimeout(t);
      if (k >= n && href) t = setTimeout(function () { location.href = href; }, 350);
    }, { passive: true });
    st.querySelector('.arr.l').addEventListener('click', function () { tr.scrollBy({ left: -tr.clientWidth, behavior: 'smooth' }); });
    st.querySelector('.arr.r').addEventListener('click', function () { tr.scrollBy({ left: tr.clientWidth, behavior: 'smooth' }); });
  });

  /* Projektseite am Desktop: Mausrad und Pfeiltasten bewegen die Strecke seitlich */
  var hw = document.querySelector('.story .hw');
  var pr = document.querySelector('.hbar .prog i');
  if (hw && pr) {
    var desk = function () { return window.innerWidth >= 900; };
    var prog = function () {
      var m = hw.scrollWidth - hw.clientWidth;
      pr.style.width = (m > 0 ? hw.scrollLeft / m * 100 : 0) + '%';
    };
    hw.addEventListener('scroll', prog, { passive: true });
    window.addEventListener('wheel', function (e) {
      if (!desk() || window.scrollY > 0) return;
      var dy = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : 0;
      if (!dy) return;
      var m = hw.scrollWidth - hw.clientWidth;
      if ((dy > 0 && hw.scrollLeft < m - 1) || (dy < 0 && hw.scrollLeft > 0)) {
        e.preventDefault();
        hw.scrollLeft += dy;
      }
    }, { passive: false });
    window.addEventListener('keydown', function (e) {
      if (!desk()) return;
      if (e.key === 'ArrowRight') hw.scrollBy({ left: hw.clientWidth * 0.6, behavior: 'smooth' });
      if (e.key === 'ArrowLeft') hw.scrollBy({ left: -hw.clientWidth * 0.6, behavior: 'smooth' });
    });
    prog();
  }

  /* Newsletter: Anmeldung an Brevo senden, Ergebnis im Block anzeigen */
  document.querySelectorAll('form.nl').forEach(function (f) {
    var msg = f.querySelector('.msg');
    f.addEventListener('submit', function (e) {
      if (!f.action || f.getAttribute('action') === '#') {
        e.preventDefault();
        msg.textContent = 'Newsletter sign-up opens soon.';
        return;
      }
      e.preventDefault();
      if (!f.checkValidity()) { f.reportValidity(); return; }
      fetch(f.action, { method: 'POST', body: new FormData(f), mode: 'no-cors' })
        .then(function () {
          f.classList.add('sent');
          msg.textContent = 'Thank you! Please check your inbox to confirm.';
        })
        .catch(function () {
          msg.textContent = 'Something went wrong. Please try again.';
        });
    });
  });
})();
