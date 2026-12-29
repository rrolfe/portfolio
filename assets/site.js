/* Visit counter (GoatCounter, no cookies). Off while SITE_CODE is empty; holds the
   account name from <name>.goatcounter.com. It runs only
   on robrolfeportfolio.com. A link ending in ?v=abc also counts as "link-abc". */
(() => {
  'use strict';
  const SITE_CODE = 'robrolfe';
  if (!/^[a-z0-9-]+$/.test(SITE_CODE)) return;
  if (!/(^|\.)robrolfeportfolio\.com$/.test(location.hostname)) return;
  const tag = (new URLSearchParams(location.search).get('v') || '').toLowerCase();
  const counter = document.createElement('script');
  counter.async = true;
  counter.src = 'https://gc.zgo.at/count.js';
  counter.dataset.goatcounter = `https://${SITE_CODE}.goatcounter.com/count`;
  if (/^[a-z0-9-]{1,20}$/.test(tag)) {
    counter.addEventListener('load', () => {
      window.goatcounter?.count?.({ event: true, path: `link-${tag}`, title: `Link ${tag}` });
    });
  }
  document.head.append(counter);
  const note = document.createElement('span');
  note.textContent = 'THIS SITE COUNTS VISITS, WITHOUT COOKIES';
  document.querySelector('.footer')?.lastElementChild?.before(note);
})();

/* Project filter, search and media lightbox. Pages work without this file. */
(() => {
  'use strict';
  const filters = [...document.querySelectorAll('[data-filter]')];
  const search = document.querySelector('#project-search');
  const cards = [...document.querySelectorAll('[data-project]')];
  let category = 'All';
  const applyFilters = () => {
    const term = (search?.value || '').toLocaleLowerCase().trim();
    let count = 0;
    cards.forEach(card => {
      const visible = (category === 'All' || (card.dataset.categories || card.dataset.category).split('|').includes(category)) && card.dataset.search.includes(term);
      card.hidden = !visible;
      if (visible) count++;
    });
    const result = document.querySelector('#result-count');
    if (result) result.textContent = `${String(count).padStart(2, '0')} projects${category === 'All' ? '' : ' · ' + category}`;
    const empty = document.querySelector('#empty-results');
    if (empty) empty.hidden = count !== 0;
  };
  filters.forEach(button => button.addEventListener('click', () => {
    category = button.dataset.filter;
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    applyFilters();
  }));
  search?.addEventListener('input', applyFilters);
  const dialog = document.querySelector('#media-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const content = dialog.querySelector('.lightbox-content');
  const controls = dialog.querySelector('.lightbox-controls');
  const counter = dialog.querySelector('[data-counter]');
  const gallery = [...document.querySelectorAll('[data-image]')];
  let active = 0;
  let returnFocus;
  const displayImage = index => {
    active = (index + gallery.length) % gallery.length;
    const trigger = gallery[active];
    const img = document.createElement('img');
    img.src = trigger.dataset.image;
    img.alt = trigger.querySelector('img')?.alt || 'Campaign image';
    content.replaceChildren(img);
    controls.hidden = gallery.length < 2;
    counter.textContent = `${active + 1} / ${gallery.length}`;
  };
  const openDialog = trigger => {
    returnFocus = trigger;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
  };
  gallery.forEach((trigger,index) => trigger.addEventListener('click', event => {
    event.preventDefault();
    displayImage(index);
    openDialog(trigger);
  }));
  document.querySelectorAll('[data-video]').forEach(trigger => trigger.addEventListener('click', event => {
    event.preventDefault();
    const frame = document.createElement('iframe');
    frame.src = trigger.dataset.video;
    frame.title = trigger.dataset.title || 'Campaign film';
    frame.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.setAttribute('allowfullscreen','');
    content.replaceChildren(frame);
    controls.hidden = true;
    openDialog(trigger);
  }));
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-prev]').addEventListener('click', () => displayImage(active - 1));
  dialog.querySelector('[data-next]').addEventListener('click', () => displayImage(active + 1));
  dialog.addEventListener('click', event => { if (event.target === dialog) { const box=dialog.getBoundingClientRect(); if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)dialog.close(); } });
  dialog.addEventListener('keydown', event => {
    if (!controls.hidden && event.key === 'ArrowLeft') { event.preventDefault(); displayImage(active - 1); }
    if (!controls.hidden && event.key === 'ArrowRight') { event.preventDefault(); displayImage(active + 1); }
  });
  dialog.addEventListener('close', () => {
    content.replaceChildren();
    document.body.style.overflow = '';
    returnFocus?.focus();
  });
})();

// Resume link alerts for robrolfeportfolio.com (version 3, plain JavaScript for assets/site.js).
// Emails Rob (via his Google Apps Script) when someone arrives from a coded resume link (?v=...),
// with the pages they viewed and their active time on each. Put the Apps Script web app URL
// (ends in /exec) between the quotes on the ENDPOINT line.
(function () {
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbx3-ORQ4TZZnuo-9-XZ5qP0tEbL0tqdk0TE4Dy1gCbMAEpEQe6xfPR4AiRe_JMy8W7h/exec';
  var IDLE_MS = 10 * 60 * 1000;             // 10 quiet minutes = a new visit
  var REMEMBER_MS = 30 * 24 * 3600 * 1000;  // remember a resume code for 30 days
  var ACTIVE_MS = 2 * 60 * 1000;            // time counts only within 2 minutes of a scroll, tap or click
  var CHECKPOINT_MS = 60 * 1000;            // update once a minute while they are active
  try {
    // storage that never throws (some in-app and private browsers block localStorage)
    var mem = {};
    var ls = (function () {
      try { var t = '__rr'; window.localStorage.setItem(t, t); window.localStorage.removeItem(t); return window.localStorage; }
      catch (e) { return { getItem: function (k) { return k in mem ? mem[k] : null; }, setItem: function (k, v) { mem[k] = String(v); }, removeItem: function (k) { delete mem[k]; } }; }
    })();
    var qs = new URLSearchParams(location.search);
    if (qs.has('notrack')) ls.setItem('rr_notrack', '1');   // your own browsers
    if (qs.has('track')) ls.removeItem('rr_notrack');
    if (ls.getItem('rr_notrack')) return;

    var now = Date.now();
    var code = (qs.get('v') || '').toLowerCase();
    var known = JSON.parse(ls.getItem('rr_code') || 'null');
    if (/^[a-z0-9]{2,12}$/.test(code)) {
      known = { code: code, at: now };
      ls.setItem('rr_code', JSON.stringify(known));
    } else {
      code = '';
      if (!known || now - known.at > REMEMBER_MS) return;   // not from a resume link
    }

    var visit = JSON.parse(ls.getItem('rr_visit') || 'null');
    var page = null, segStart = null, lastActive = now, activeSinceSend = true;

    function newVisit(returning) {
      visit = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
        code: known.code,
        start: new Date().toISOString(),
        returning: returning,
        tz: (Intl.DateTimeFormat().resolvedOptions().timeZone || ''),
        // iPads, and iPhones asking for the desktop site, call themselves a Mac; no Mac has a touch screen
        device: /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1) ? 'phone or tablet' : 'computer',
        ref: document.referrer && document.referrer.indexOf(location.host) === -1 ? document.referrer : '',
        pages: [],
        last: Date.now()
      };
    }
    function visible() { return document.visibilityState === 'visible'; }
    function save() { visit.last = Date.now(); ls.setItem('rr_visit', JSON.stringify(visit)); }
    // add the time since the last tick, but only up to 2 minutes after their last activity
    function tick() {
      var n = Date.now();
      if (segStart !== null) {
        var end = Math.min(n, lastActive + ACTIVE_MS);
        if (end > segStart) { page.ms += end - segStart; page.secs = Math.round(page.ms / 1000); }
        segStart = n;
      }
    }
    function startPage() {
      page = { path: location.pathname + location.hash, title: document.title || '', secs: 0, ms: 0 };
      visit.pages.push(page);
      if (visit.pages.length > 40) visit.pages.shift();
      lastActive = Date.now();
      segStart = visible() ? Date.now() : null;
      save();
    }
    // left = they closed, hid or moved off the page, so the summary email need not wait as long
    function send(left) {
      visit.left = !!left;
      save();
      var body = JSON.stringify(visit);
      try { if (navigator.sendBeacon && navigator.sendBeacon(ENDPOINT, body)) return; } catch (e) {}
      try { fetch(ENDPOINT, { method: 'POST', body: body, mode: 'no-cors', keepalive: true }); } catch (e) {}
    }
    function activity() {
      tick();
      lastActive = Date.now();
      activeSinceSend = true;
    }

    if (!visit || visit.code !== known.code || now - visit.last > IDLE_MS) newVisit(!code);
    startPage();
    setTimeout(function () { tick(); send(); }, 1500);   // report the arrival right away, in case the browser never says goodbye

    ['scroll', 'wheel', 'pointerdown', 'pointermove', 'keydown', 'touchstart'].forEach(function (ev) {
      window.addEventListener(ev, activity, { passive: true, capture: true });
    });
    document.addEventListener('visibilitychange', function () {
      if (!visible()) { tick(); segStart = null; send(true); }
      else if (Date.now() - visit.last > IDLE_MS) { newVisit(true); startPage(); send(); }
      else { lastActive = Date.now(); segStart = Date.now(); activeSinceSend = false; send(); }
    });
    window.addEventListener('pagehide', function () { tick(); segStart = null; send(true); });
    window.addEventListener('hashchange', function () { tick(); startPage(); activeSinceSend = true; });
    setInterval(function () {
      tick();
      if (activeSinceSend && visible()) { activeSinceSend = false; send(); }
    }, CHECKPOINT_MS);
  } catch (e) {}
})();
