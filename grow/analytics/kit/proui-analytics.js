/* ProUI analytics kit: consent-first measurement of what visitors actually do.
   Events (sent only after consent): generate_lead, form_start, form_abandon, form_error, click_phone, click_email,
   click_map, click_social, cta_click, section_time, scroll_depth. Every event carries device_type
   (mobile / tablet / desktop), page and section. See grow/analytics/README.md and grow/analytics/EVENTS.md.

   Setup: set window.ProUIAnalytics = { ga4: 'G-…', clarity: '…' } before this script, or edit the defaults below.
   Test: add ?debug_analytics to the URL; events print to the console and collect in window.__prouiEvents. */
(() => {
  const CONFIG = Object.assign({
    ga4: '',                      // Google Analytics 4 Measurement ID, 'G-…'; empty = GA4 off
    clarity: '',                  // Microsoft Clarity project ID; empty = Clarity off
    consentKey: 'cookiePreferences', // localStorage key holding {"analytics": true|false}
    leadEndpoints: [/formspree\.io/, /getform\.io/, /web3forms\.com/, /\/api\/(contact|lead|enquiry)/], // fetch URLs whose success = a lead
    sections: 'section[id], [data-track-section], footer', // what section_time measures
    cta: /(^|\/)(contact|kontakt|book|booking)(\.html)?([?#]|$)/, // hrefs counted as cta_click
    ctaText: /book|contact|schůzk|konzultac|kontakt|get in touch|quote/i,
    banner: { save: 'saveCookieBtn', allow: 'allowAllBtn', toggle: 'analyticsToggle', overlay: 'cookieModalOverlay', opener: 'cookieBtnFixed', rejectLabel: 'Reject' },
  }, window.ProUIAnalytics || {});
  if (window.self !== window.top) return; // inside an editor preview

  const debug = /[?&]debug_analytics\b/.test(location.search);
  const log = (...a) => { if (debug) console.log('%c[analytics]', 'color:#c49b7e', ...a); };
  window.__prouiEvents = window.__prouiEvents || [];

  /* ---------- consent ---------- */
  const consentGiven = () => {
    if (typeof CONFIG.consent === 'function') return !!CONFIG.consent();
    try { return !!JSON.parse(localStorage.getItem(CONFIG.consentKey) || 'null')?.analytics; } catch (_) { return false; }
  };

  // Google: everything denied until the visitor agrees (Consent Mode v2, basic). Nothing is sent; the script is not even loaded.
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', wait_for_update: 500 });

  let loaded = false, granted = false;
  const queue = [];
  const addScript = (src) => { const s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s); };

  function start() {
    if (granted) return;
    granted = true;
    gtag('consent', 'update', { analytics_storage: 'granted' }); // ad storage stays denied
    if (!loaded) {
      loaded = true;
      if (CONFIG.ga4) {
        window['ga-disable-' + CONFIG.ga4] = false;
        addScript('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(CONFIG.ga4));
        gtag('js', new Date());
        gtag('config', CONFIG.ga4, { device_type: deviceType(), debug_mode: debug || undefined });
      }
      if (CONFIG.clarity) {
        window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
        addScript('https://www.clarity.ms/tag/' + encodeURIComponent(CONFIG.clarity));
      }
    }
    if (CONFIG.clarity) window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
    log('consent granted, measuring');
    queue.splice(0).forEach(([n, p]) => send(n, p));
  }

  function stop() {
    if (!granted && !loaded) return;
    granted = false;
    gtag('consent', 'update', { analytics_storage: 'denied' });
    if (CONFIG.ga4) window['ga-disable-' + CONFIG.ga4] = true;
    if (CONFIG.clarity && window.clarity) window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
    // remove analytics cookies already set (_ga, _ga_*, _clck, _clsk), also on the parent domain
    const host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => /^(_ga|_gid|_gat|_clck|_clsk|CLID|MUID)/.test(n)).forEach((n) => {
      ['', '; domain=' + host, '; domain=.' + host].forEach((d) => { document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d; });
    });
    log('consent withdrawn, measuring stopped, cookies removed');
  }

  const syncConsent = () => (consentGiven() ? start() : stop());

  /* ---------- sending events ---------- */
  function deviceType() {
    const w = Math.min(window.innerWidth, screen.width || window.innerWidth);
    const touch = matchMedia('(pointer: coarse)').matches;
    return w < 768 ? 'mobile' : touch && w < 1100 ? 'tablet' : 'desktop';
  }
  const page = () => location.pathname.replace(/\/$/, '/index.html').split('/').pop() || 'index.html';
  const sectionOf = (el) => el?.closest?.('section[id], [data-track-section], header, footer, nav');
  const sectionName = (el) => { const s = sectionOf(el); return s ? (s.dataset.trackSection || s.id || s.tagName.toLowerCase()) : 'page'; };

  function send(name, params) {
    if (CONFIG.ga4) gtag('event', name, params);
    if (CONFIG.clarity && window.clarity) { window.clarity('event', name); }
  }
  function track(name, params = {}) {
    const p = { device_type: deviceType(), page: page(), ...params };
    window.__prouiEvents.push({ name, ...p, t: Date.now() });
    log(name, p);
    if (granted) send(name, p); else queue.push([name, p]); // before consent: kept in this page's memory only, nothing stored or sent
  }
  window.prouiTrack = track;
  // any banner can report a choice: dispatchEvent(new CustomEvent('proui:consent'))
  addEventListener('proui:consent', () => syncConsent());

  /* ---------- clicks: phone, e-mail, map, social, calls to action ---------- */
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]'); if (!a) return;
    const href = a.getAttribute('href') || '', text = (a.textContent || a.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 60);
    const base = { link_text: text, section: sectionName(a) };
    if (href.startsWith('tel:')) track('click_phone', { ...base, phone: href.slice(4) });
    else if (href.startsWith('mailto:')) track('click_email', { ...base });
    else if (/maps\.app\.goo\.gl|google\.[a-z.]+\/maps|mapy\.cz/.test(href)) track('click_map', { ...base, link_url: href });
    else if (/linkedin\.com|instagram\.com|facebook\.com/.test(href)) track('click_social', { ...base, network: (href.match(/(linkedin|instagram|facebook)/) || [])[1] });
    else if (CONFIG.cta.test(href) || CONFIG.ctaText.test(text) || a.hasAttribute('data-track-cta')) track('cta_click', { ...base, cta_target: href });
  }, { capture: true, passive: true });

  /* ---------- forms ---------- */
  const forms = new WeakMap();
  const formName = (f) => f.getAttribute('name') || f.id || 'form';
  const fieldName = (el) => el.name || el.id || el.type || el.tagName.toLowerCase();
  let lastSubmitted = null;

  document.addEventListener('focusin', (e) => {
    const el = e.target; const f = el.closest?.('form'); if (!f || !/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return;
    const st = forms.get(f) || { started: false, sent: false, last: '', t0: 0 };
    if (!st.started) { st.started = true; st.t0 = performance.now(); track('form_start', { form_name: formName(f), first_field: fieldName(el), section: sectionName(f) }); }
    st.last = fieldName(el); forms.set(f, st);
  });
  document.addEventListener('submit', (e) => {
    const f = e.target; if (f.tagName !== 'FORM') return; lastSubmitted = f;
    // a form that posts by page navigation (no fetch) counts when the browser accepts it: mark it data-track-lead="submit"
    if (f.dataset.trackLead === 'submit') setTimeout(() => { if (!e.defaultPrevented) { const st = forms.get(f); if (st) st.sent = true; track('generate_lead', { form_name: formName(f), method: 'post', section: sectionName(f) }); } }, 0);
  }, true);

  // a lead counts when the form service answers OK, not when the button is pressed
  if (window.fetch) {
    const origFetch = window.fetch;
    window.fetch = function (input, init) {
      const url = typeof input === 'string' ? input : input?.url || '';
      const p = origFetch.apply(this, arguments);
      if (CONFIG.leadEndpoints.some((re) => re.test(url))) {
        const f = lastSubmitted, st = f && forms.get(f);
        p.then((r) => {
          const secs = st?.t0 ? Math.round((performance.now() - st.t0) / 1000) : undefined;
          if (r.ok) { if (st) st.sent = true; track('generate_lead', { form_name: f ? formName(f) : 'contact', method: 'fetch', fill_seconds: secs, section: f ? sectionName(f) : undefined }); }
          else track('form_error', { form_name: f ? formName(f) : 'contact', status: r.status });
        }).catch(() => track('form_error', { form_name: f ? formName(f) : 'contact', status: 'network' }));
      }
      return p;
    };
  }

  /* ---------- time in sections, scroll depth ---------- */
  const secTime = new Map(); // element -> { ms, since }
  const visible = new Set();
  const now = () => performance.now();
  const tickAll = () => { const t = now(); visible.forEach((el) => { const s = secTime.get(el); if (s.since != null) { s.ms += t - s.since; s.since = t; } }); };

  function watchSections() {
    const els = [...document.querySelectorAll(CONFIG.sections)];
    if (!els.length || !('IntersectionObserver' in window)) return;
    els.forEach((el) => secTime.set(el, { ms: 0, since: null }));
    // a section counts as read while it fills 40 % of the window or is 60 % visible
    const io = new IntersectionObserver((entries) => {
      const t = now();
      entries.forEach((en) => {
        const s = secTime.get(en.target);
        const on = en.isIntersecting && (en.intersectionRatio >= 0.6 || en.intersectionRect.height >= window.innerHeight * 0.4);
        if (on && !visible.has(en.target)) { visible.add(en.target); s.since = document.hidden ? null : t; }
        else if (!on && visible.has(en.target)) { if (s.since != null) s.ms += t - s.since; s.since = null; visible.delete(en.target); }
      });
    }, { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] });
    els.forEach((el) => io.observe(el));
  }

  let flushed = false;
  function flushSections() {
    if (flushed) return; tickAll();
    let any = false;
    secTime.forEach((s, el) => {
      const sec = Math.round(s.ms / 1000);
      if (sec >= 2) { any = true; track('section_time', { section: el.dataset.trackSection || el.id || el.tagName.toLowerCase(), seconds: sec, engagement_time_msec: Math.round(s.ms) }); s.ms = 0; }
    });
    if (any) flushed = true;
  }
  const marks = [25, 50, 75, 100], hit = new Set();
  function onScroll() {
    const h = document.documentElement.scrollHeight - window.innerHeight; if (h <= 0) return;
    const pct = Math.min(100, Math.round((window.scrollY / h) * 100));
    marks.forEach((m) => { if (pct >= m - 1 && !hit.has(m)) { hit.add(m); track('scroll_depth', { percent: m }); } });
  }

  function onLeave() {
    // a form started and left without sending
    document.querySelectorAll('form').forEach((f) => { const st = forms.get(f); if (st?.started && !st.sent && !st.abandoned) { st.abandoned = true; track('form_abandon', { form_name: formName(f), last_field: st.last }); } });
    flushSections();
  }
  document.addEventListener('visibilitychange', () => {
    const t = now();
    if (document.hidden) { visible.forEach((el) => { const s = secTime.get(el); if (s.since != null) { s.ms += t - s.since; s.since = null; } }); onLeave(); }
    else { flushed = false; visible.forEach((el) => { secTime.get(el).since = t; }); }
  });
  addEventListener('pagehide', onLeave);

  /* ---------- cookie banner ---------- */
  function wireBanner() {
    const B = CONFIG.banner, toggle = document.getElementById(B.toggle);
    // never pre-ticked: the switch shows only what the visitor saved
    if (toggle) toggle.classList.toggle('enabled', consentGiven());
    const opener = document.getElementById(B.opener);
    opener?.addEventListener('click', () => toggle?.classList.toggle('enabled', consentGiven()), true);
    [B.save, B.allow].forEach((id) => document.getElementById(id)?.addEventListener('click', () => setTimeout(syncConsent, 0)));
    // Reject as easy as Accept
    const allow = document.getElementById(B.allow);
    if (allow && !document.getElementById('rejectAllBtn')) {
      const rej = document.createElement('button');
      rej.type = 'button'; rej.id = 'rejectAllBtn'; rej.className = 'cookie-btn secondary'; rej.textContent = B.rejectLabel;
      rej.setAttribute('data-textdb-ignore', 'true');
      rej.addEventListener('click', () => {
        try { localStorage.setItem(CONFIG.consentKey, JSON.stringify({ technical: true, analytics: false })); } catch (_) {}
        document.cookie = 'analytics_accepted=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
        toggle?.classList.remove('enabled');
        document.getElementById(B.overlay)?.classList.remove('show');
        syncConsent();
      });
      allow.parentElement.insertBefore(rej, allow);
    }
  }
  addEventListener('storage', (e) => { if (e.key === CONFIG.consentKey) syncConsent(); }); // another tab

  const init = () => { wireBanner(); watchSections(); syncConsent(); addEventListener('scroll', onScroll, { passive: true }); onScroll(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true }); else init();
})();
