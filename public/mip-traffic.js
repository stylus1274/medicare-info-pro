/* MedicareInfoPro first-party traffic tracker. No cookies, names, IPs, query strings or click IDs are sent. */
(function () {
  'use strict';
  try {
    if (window.__mipTraffic) return;
    window.__mipTraffic = true;
    if (navigator.webdriver) return;

    var ENDPOINT = 'https://mip-cms.abacusai.app/api/collect';
    var TIMEOUT = 30 * 60 * 1000;
    var SKIP = /^\/(api|_next|admin|traffic)(\/|$)/i;
    var store = window.sessionStorage;

    function rid() {
      if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
      return Date.now().toString(36) + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
    }
    function get(k) { try { return store.getItem(k); } catch (e) { return null; } }
    function set(k, v) { try { store.setItem(k, v); } catch (e) {} }
    function clip(v) { return v ? String(v).slice(0, 150) : null; }

    function device() {
      var ua = navigator.userAgent || '';
      if (/iPad|Tablet|PlayBook|Silk/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua))) return 'tablet';
      if (/Mobi|iPhone|iPod|Android/i.test(ua)) return 'mobile';
      return 'desktop';
    }

    function attribution() {
      var p = new URLSearchParams(location.search);
      var ref = null;
      try {
        if (document.referrer) {
          var h = new URL(document.referrer).hostname.replace(/^www\./, '');
          if (h && h !== location.hostname.replace(/^www\./, '')) ref = h;
        }
      } catch (e) {}
      var click = null;
      if (p.get('gclid') || p.get('gbraid') || p.get('wbraid')) click = 'google';
      else if (p.get('msclkid')) click = 'microsoft';
      return {
        ref: ref,
        utmSource: clip(p.get('utm_source')),
        utmMedium: clip(p.get('utm_medium')),
        utmCampaign: clip(p.get('utm_campaign')),
        clickId: click
      };
    }

    function session() {
      var now = Date.now();
      var sid = get('mip_t_sid');
      var last = Number(get('mip_t_last') || 0);
      var attr = null;
      try { attr = JSON.parse(get('mip_t_attr') || 'null'); } catch (e) {}
      var fresh = attribution();
      var hasNewCampaign = (fresh.utmSource || fresh.utmCampaign || fresh.clickId) && JSON.stringify(fresh) !== JSON.stringify(attr);
      if (!sid || !attr || now - last > TIMEOUT || hasNewCampaign) {
        sid = rid();
        attr = fresh;
        set('mip_t_sid', sid);
        set('mip_t_attr', JSON.stringify(attr));
      }
      set('mip_t_last', String(now));
      return { sid: sid, attr: attr };
    }

    function send(ev) {
      try {
        fetch(ENDPOINT, {
          method: 'POST',
          mode: 'cors',
          credentials: 'omit',
          keepalive: true,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ events: [ev] })
        }).catch(function () {});
      } catch (e) {}
    }

    // Shared fields for every event.
    function base(path) {
      var s = session();
      return {
        eventId: rid(),
        sessionId: s.sid,
        path: path.slice(0, 500),
        device: device(),
        ref: s.attr.ref,
        utmSource: s.attr.utmSource,
        utmMedium: s.attr.utmMedium,
        utmCampaign: s.attr.utmCampaign,
        clickId: s.attr.clickId
      };
    }

    // ---- CTA boxes: data-cta="<id>" with optional data-cta-placement="<where>" ----
    var pageVisitId = rid();
    var seen = {}; // CTA impressions already sent during this page visit
    function ctaOf(el) {
      var box = el && el.closest ? el.closest('[data-cta]') : null;
      if (!box) return null;
      var cta = String(box.getAttribute('data-cta') || '').trim().slice(0, 80);
      if (!cta) return null;
      return { box: box, cta: cta, placement: String(box.getAttribute('data-cta-placement') || '').trim().slice(0, 80) || null };
    }
    function impression(c) {
      var path = location.pathname || '/';
      if (SKIP.test(path)) return;
      var k = c.cta + '|' + (c.placement || '');
      if (seen[k]) return;
      seen[k] = 1;
      var ev = base(path);
      ev.type = 'cta_impression';
      ev.cta = c.cta;
      ev.placement = c.placement;
      ev.pageVisitId = pageVisitId;
      send(ev);
    }
    function clearTimer(el) { if (el.__mipT) { clearTimeout(el.__mipT); el.__mipT = null; } }
    var io = null;
    if ('IntersectionObserver' in window) {
      var th = [];
      for (var i = 0; i <= 20; i++) th.push(i / 20);
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          var el = en.target;
          var vh = window.innerHeight || 0;
          // At least half the box on screen (or, for boxes taller than 2 screens, half the screen filled by it).
          var ok = en.isIntersecting && (en.intersectionRatio >= 0.5 || (vh > 0 && en.intersectionRect.height >= vh * 0.5));
          if (!ok || document.visibilityState === 'hidden') { clearTimer(el); return; }
          if (el.__mipT) return;
          el.__mipT = setTimeout(function () {
            el.__mipT = null;
            if (document.visibilityState === 'hidden') return;
            var c = ctaOf(el);
            if (c) impression(c);
          }, 1000);
        });
      }, { threshold: th });
    }
    function scan(reset) {
      if (!io) return;
      var list = document.querySelectorAll('[data-cta]');
      for (var j = 0; j < list.length; j++) {
        var el = list[j];
        if (el.__mipO && !reset) continue;
        clearTimer(el);
        if (el.__mipO) io.unobserve(el);
        io.observe(el); // observing fires a fresh visibility check
        el.__mipO = 1;
      }
    }
    var scanQueued = false;
    if ('MutationObserver' in window) {
      new MutationObserver(function () {
        if (scanQueued) return;
        scanQueued = true;
        setTimeout(function () { scanQueued = false; scan(false); }, 200);
      }).observe(document.documentElement, { childList: true, subtree: true });
    }
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') scan(true);
    });

    var lastPath = null;
    function track() {
      var path = location.pathname || '/';
      if (path === lastPath) return;
      if (lastPath !== null) {
        // New page visit: CTAs may be counted again.
        pageVisitId = rid();
        seen = {};
        setTimeout(function () { scan(true); }, 0);
      }
      lastPath = path;
      if (SKIP.test(path)) return;
      var s = session();
      var ev = {
        eventId: rid(),
        sessionId: s.sid,
        path: path.slice(0, 500),
        device: device(),
        ref: s.attr.ref,
        utmSource: s.attr.utmSource,
        utmMedium: s.attr.utmMedium,
        utmCampaign: s.attr.utmCampaign,
        clickId: s.attr.clickId
      };
      send(ev);
    }

    // Button clicks: any element marked data-track="<name>". Records the name, page and link path only.
    document.addEventListener('click', function (e) {
      try {
        var t = e.target;
        var el = t && t.closest ? t.closest('[data-track]') : null;
        if (!el) return;
        var path = location.pathname || '/';
        if (SKIP.test(path)) return;
        var name = String(el.getAttribute('data-track') || '').slice(0, 100);
        if (!name) return;
        var href = null;
        try {
          var raw = el.getAttribute('href');
          if (raw) { var u = new URL(raw, location.href); href = u.origin === location.origin ? u.pathname : u.protocol + '//' + u.hostname + u.pathname; }
        } catch (err) {}
        var c = ctaOf(el);
        // A click proves the box was seen, so make sure it has an impression.
        if (c) impression(c);
        var ev = base(path);
        ev.type = 'click';
        ev.name = name;
        ev.href = href ? href.slice(0, 500) : null;
        ev.pageVisitId = pageVisitId;
        if (c) {
          ev.cta = c.cta;
          ev.placement = c.placement;
          set('mip_t_lastcta', JSON.stringify({ sid: ev.sessionId, cta: c.cta, placement: c.placement, path: ev.path }));
        }
        send(ev);
      } catch (err) {}
    }, true);

    // Successful form submissions. The website calls this only after the form was delivered:
    //   window.dispatchEvent(new CustomEvent('mip:form-success', { detail: { form: 'contact' } }));
    var lastForm = { k: '', t: 0 };
    function formSuccess(form) {
      try {
        var path = location.pathname || '/';
        if (SKIP.test(path)) return;
        form = String(form || 'form').slice(0, 80);
        var now = Date.now();
        if (lastForm.k === form + path && now - lastForm.t < 3000) return; // double-fire guard
        lastForm = { k: form + path, t: now };
        var ev = base(path);
        ev.type = 'form_submit';
        ev.form = form;
        var last = null;
        try { last = JSON.parse(get('mip_t_lastcta') || 'null'); } catch (e) {}
        if (last && last.sid === ev.sessionId && last.cta) {
          ev.cta = last.cta;
          ev.placement = last.placement || null;
          ev.ctaPath = last.path || null;
        }
        send(ev);
      } catch (e) {}
    }
    window.addEventListener('mip:form-success', function (e) {
      formSuccess(e && e.detail && e.detail.form);
    });
    window.mipTrack = { formSuccess: formSuccess };

    ['pushState', 'replaceState'].forEach(function (m) {
      var orig = history[m];
      history[m] = function () {
        var r = orig.apply(this, arguments);
        setTimeout(track, 0);
        return r;
      };
    });
    window.addEventListener('popstate', track);
    track();
    scan(false);
  } catch (e) {}
})();
