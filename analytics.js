/* ============================================================
   nirodya.com — visitor analytics
   ------------------------------------------------------------
   Privacy-first by design: no cookies, no cross-site tracking,
   no personal data. That means no consent banner is needed,
   which matters for a site with EU and UK readers.

   TO TURN IT ON: set `provider` and paste your key below.
   Nothing loads until you do.
   ============================================================ */

var ANALYTICS = {
  // 'cloudflare' | 'goatcounter' | '' to stay off
  provider: 'cloudflare',

  // Cloudflare Web Analytics → the token from your site's snippet
  cloudflareToken: 'fa7960b7c3ba4d92afb6002d0a8a0b88',

  // GoatCounter → just your subdomain, e.g. 'nirodya' for nirodya.goatcounter.com
  goatcounterSite: ''
};

(function () {
  'use strict';
  var a = window.ANALYTICS || {};
  if (!a.provider) return;

  // never count your own local previews
  var h = location.hostname;
  if (h === 'localhost' || h === '127.0.0.1' || h === '' || h.endsWith('.local')) return;

  // honour Do Not Track, even though neither provider needs consent
  if (navigator.doNotTrack === '1' || window.doNotTrack === '1') return;

  var s = document.createElement('script');
  s.defer = true;

  if (a.provider === 'cloudflare' && a.cloudflareToken) {
    s.type = 'module';
    s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    s.setAttribute('data-cf-beacon', JSON.stringify({ token: a.cloudflareToken }));
  } else if (a.provider === 'goatcounter' && a.goatcounterSite) {
    s.src = 'https://gc.zgo.at/count.js';
    s.setAttribute('data-goatcounter', 'https://' + a.goatcounterSite + '.goatcounter.com/count');
  } else {
    return;
  }

  document.head.appendChild(s);
})();
