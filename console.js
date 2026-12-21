/* Console shell for the gym page: the app's brand line and title become the same
   sticky header the other two client pages use, the share notice becomes the same
   strip above it, and on a laptop the page's own navigation moves into a sticky
   rail like theirs. Presentation only: no storage, no keys, no sending. */
(function () {
  'use strict';
  function q(sel, root) { return (root || document).querySelector(sel); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function ar(e, text) { e.lang = 'ar'; e.dir = 'rtl'; if (text != null) e.textContent = text; return e; }

  var HDR = null;

  function wrap() {
    var page = q('#root .page');
    if (!page) return;
    var brand = q(':scope > .brand', page);
    var title = q(':scope > .h-title', page);
    var back = q(':scope > .back', page);
    if (!title && !back) return;
    var hdr = q(':scope > .ghdr', page);
    if (!hdr) { hdr = el('header', 'ghdr'); page.insertBefore(hdr, page.firstChild); }
    if (title) {
      if (brand && brand.parentElement !== hdr) hdr.appendChild(brand);
      if (title && title.parentElement !== hdr) hdr.appendChild(title);
      rail(page, hdr); nav(page, hdr); meta(page, hdr);
      if (q('.h-title', hdr)) HDR = hdr.cloneNode(true);
      return;
    }
    /* inner views keep the same program header; the back chip moves into the page */
    if (back) {
      if (HDR) { hdr.className = 'ghdr'; if (hdr.innerHTML !== HDR.innerHTML) hdr.innerHTML = HDR.innerHTML; }
      var head = q(':scope > .pagehead', page);
      var sheet = q(':scope > .sheet-h', page);
      if (sheet) {
        if (!head) { head = el('div', 'pagehead'); sheet.parentElement.insertBefore(head, sheet); }
        if (back.parentElement !== head) head.appendChild(back);
      } else if (back.parentElement !== hdr && !q('.back', hdr)) {
        hdr.appendChild(back);
      }
    }
  }

  function rail(page, hdr) {
    var aside = q(':scope > .gside', page);
    if (!aside) { aside = el('aside', 'gside'); hdr.after(aside); }
    if (!q('.gside-h', aside)) {
      var h = el('p', 'gside-h');
      h.appendChild(el('span', null, 'This program'));
      h.appendChild(ar(el('span', 'gside-h-ar'), 'البرنامج'));
      aside.appendChild(h);
    }
    var nav = q('.gside-nav', aside);
    if (!nav) { nav = el('nav', 'gside-nav'); aside.appendChild(nav); }
    var acts = [];
    [].slice.call(page.querySelectorAll(':scope > .links [data-act]')).forEach(function (b) {
      acts.push(b.getAttribute('data-act'));
    });
    var sig = acts.join(',');
    if (nav.dataset.sig !== sig) {
      nav.innerHTML = '';
      [].slice.call(page.querySelectorAll(':scope > .links [data-act]')).forEach(function (b) {
        var c = b.cloneNode(true);
        c.className = 'gside-item';
        nav.appendChild(c);
      });
      nav.dataset.sig = sig;
    }
    var facts = q('.hero-facts', page);
    var holder = q('.gside-facts', aside);
    if (facts && !holder) { holder = el('div', 'gside-facts'); aside.appendChild(holder); }
    if (facts && holder && holder.dataset.src !== '1') {
      holder.innerHTML = '';
      var copy = facts.cloneNode(true);
      copy.removeAttribute('class');
      holder.appendChild(copy);
      holder.dataset.src = '1';
    }
  }

  function nav(page, hdr) {
    var box = q(':scope > .gnav', page);
    if (!box) { box = el('div', 'gnav'); hdr.after(box); }
    var src = page.querySelectorAll(':scope > .links [data-act]');
    var sig = [].map.call(src, function (b) { return b.getAttribute('data-act'); }).join(',');
    if (box.dataset.sig !== sig) {
      box.innerHTML = '';
      [].slice.call(src).forEach(function (b) {
        var c = b.cloneNode(true);
        c.className = 'lnk gnav-item';
        box.appendChild(c);
      });
      box.dataset.sig = sig;
    }
  }
  function meta(page, hdr) {
    if (q('.gmeta', hdr)) return;
    var facts = page.querySelectorAll(':scope > .hero-facts .fact b');
    if (!facts.length) return;
    var parts = [].map.call(facts, function (b) { return (b.textContent || '').trim(); });
    hdr.appendChild(el('p', 'gmeta', parts.join(' \u00b7 ')));
  }

  function notice() {
    var n = q('.ms-personal');
    var h = n ? Math.ceil(n.getBoundingClientRect().height) : 0;
    document.documentElement.style.setProperty('--ms-nh', h + 'px');
  }
  function all() { wrap(); notice(); }
  var root = document.getElementById('root');
  if (root) new MutationObserver(wrap).observe(root, { childList: true, subtree: true });
  all();
  addEventListener('resize', notice);
  addEventListener('load', all);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(notice);
  setTimeout(notice, 300);
  setTimeout(notice, 1200);
})();
