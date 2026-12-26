/* Theresa Lou – Cookie-Einwilligung für Google Analytics 4 und Meta Pixel.
   Beide Dienste laden erst nach „Accept". Die Wahl wird im Browser gespeichert
   und lässt sich über „Cookie settings" im Footer jederzeit ändern.

   IDs hier eintragen (öffentlich, kein Geheimnis). Leer = Dienst bleibt aus.
   Wichtig (Spec 007): Vor dem Einschalten die Content-Security-Policy in allen
   Seiten um die Google- und Meta-Adressen erweitern, sonst blockt der Browser sie. */
var TL_GA4_ID = '';        // z. B. 'G-XXXXXXXXXX'
var TL_META_PIXEL_ID = ''; // z. B. '123456789012345'

(function () {
  var KEY = 'tl-consent';
  var box = document.getElementById('consent');
  if (!box) return;

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function addScript(src) {
    var s = document.createElement('script');
    s.async = true; s.src = src;
    document.head.appendChild(s);
  }

  var loaded = false;
  function loadTracking() {
    if (loaded) return;
    loaded = true;
    if (TL_GA4_ID) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' });
      window.gtag('js', new Date());
      window.gtag('config', TL_GA4_ID);
      addScript('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(TL_GA4_ID));
    }
    if (TL_META_PIXEL_ID) {
      var n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!window._fbq) window._fbq = n;
      n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
      addScript('https://connect.facebook.net/en_US/fbevents.js');
      window.fbq('init', TL_META_PIXEL_ID);
      window.fbq('track', 'PageView');
    }
  }

  /* Bei Widerruf: Cookies von Google Analytics und Meta löschen */
  function clearCookies() {
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (/^(_ga|_gid|_gat|_fbp|_fbc)/.test(name)) {
        ['', '; domain=' + host, '; domain=.' + host].forEach(function (d) {
          document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
      }
    });
  }

  function show() { box.hidden = false; }
  function hide() { box.hidden = true; }

  box.querySelector('[data-consent=accept]').addEventListener('click', function () {
    set('granted'); hide(); loadTracking();
  });
  box.querySelector('[data-consent=decline]').addEventListener('click', function () {
    var was = get();
    set('denied'); hide(); clearCookies();
    if (was === 'granted' && loaded) location.reload(); // geladene Skripte stoppen
  });
  document.querySelectorAll('[data-consent=open]').forEach(function (b) {
    b.addEventListener('click', show);
  });

  var c = get();
  if (c === 'granted') loadTracking();
  else if (c !== 'denied' && (TL_GA4_ID || TL_META_PIXEL_ID)) show(); // ohne IDs kein Banner nötig
})();
