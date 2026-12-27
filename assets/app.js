/* ============ Study Book shell ============
   One page, many subjects: sidebar -> subject -> chapter.
   Chapters are HTML fragments in content/<subject>/; question data in data.js.
   Progress (last place, scroll, answers) is saved automatically in localStorage. */
(function () {
  'use strict';

  var SITE = window.STUDY || { subjects: [] };
  var SUBJ = {}, CHAP = {}, TOPIC_OWNER = {};
  SITE.subjects.forEach(function (s) {
    SUBJ[s.id] = s;
    (s.chapters || []).forEach(function (c) {
      CHAP[s.id + '/' + c.id] = c;
      (c.topics || []).forEach(function (t) { TOPIC_OWNER['topic-' + t] = { s: s.id, c: c.id }; });
    });
  });

  var LETTER = 'ABCD';
  var view = document.getElementById('sb-view');
  var side = document.getElementById('sb-subj-list');
  var crumb = document.getElementById('sb-crumb');
  var cur = { s: null, c: null };
  var dataReady = {};      /* subject id -> true once its data.js is in */
  var fragCache = {};
  var Q = {}, E = {};

  /* ---------------- storage ---------------- */
  var K = 'sb:';
  function rd(k, d) { try { var v = localStorage.getItem(K + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function wr(k, v) { try { localStorage.setItem(K + k, JSON.stringify(v)); } catch (e) {} }

  /* ---------------- helpers ---------------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function chapterOf(sid, cid) { return CHAP[sid + '/' + cid] || null; }
  function firstChapter(sid) { var s = SUBJ[sid]; return s && s.chapters && s.chapters.length ? s.chapters[0] : null; }
  function chapters(sid) { return (SUBJ[sid] && SUBJ[sid].chapters) || []; }
  function idxOf(sid, cid) { var a = chapters(sid); for (var i = 0; i < a.length; i++) if (a[i].id === cid) return i; return -1; }

  /* ---------------- sidebar ---------------- */
  function renderSidebar() {
    var h = '';
    SITE.subjects.forEach(function (s) {
      var open = (s.id === cur.s) || SITE.subjects.length === 1;
      h += '<section class="sb-subj' + (open ? ' open' : '') + '" data-c="' + (s.accent || 'teal') + '" data-id="' + esc(s.id) + '">' +
        '<button class="sb-subj-h" data-subj="' + esc(s.id) + '" aria-expanded="' + open + '">' +
          '<span class="sb-subj-t" data-ini="' + esc((s.title || '').split(/\s+/).map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase()) + '">' + esc(s.title) + '</span>' +
          (s.ar ? '<span class="sb-subj-a">' + esc(s.ar) + '</span>' : '') +
          (s.meta ? '<span class="sb-subj-m">' + esc(s.meta) + '</span>' : '') +
        '</button><ol class="sb-chaps">';
      (s.chapters || []).forEach(function (c) {
        var active = (cur.s === s.id && cur.c === c.id);
        h += '<li><a class="sb-chap' + (active ? ' active' : '') + '" href="#/' + esc(s.id) + '/' + esc(c.id) + '"' +
          ' data-s="' + esc(s.id) + '" data-c="' + esc(c.id) + '">' +
          '<em>' + esc(c.num) + '</em><span class="sb-ct">' + esc(c.ar) + '</span>' +
          '<i class="sb-mk"></i><span class="sb-nq" data-nq="' + esc(s.id + '/' + c.id) + '"></span></a></li>';
      });
      h += '</ol></section>';
    });
    side.innerHTML = h;
    markSeen();
    fillCounts();
  }

  function markSeen() {
    var seen = rd('seen', []);
    $$('.sb-chap', side).forEach(function (a) {
      if (seen.indexOf(a.dataset.s + '/' + a.dataset.c) >= 0) a.classList.add('seen');
    });
  }

  function fillCounts() {
    $$('.sb-nq', side).forEach(function (el) {
      var key = el.dataset.nq, ch = CHAP[key];
      if (!ch || !ch.topics || !ch.topics.length) { el.textContent = ''; return; }
      if (!dataReady[ch && key.split('/')[0]]) return;
      var n = 0;
      ch.topics.forEach(function (t) { n += (Q[t] || []).length; });
      el.textContent = '';
    });
  }

  function setActive(sid, cid) {
    $$('.sb-chap', side).forEach(function (a) {
      var on = (a.dataset.s === sid && a.dataset.c === cid);
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    $$('.sb-subj', side).forEach(function (g) {
      var isCur = g.dataset.id === sid;
      g.classList.toggle('open', isCur || SITE.subjects.length === 1);
      var b = $('.sb-subj-h', g); if (b) b.setAttribute('aria-expanded', String(g.classList.contains('open')));
    });
  }

  /* ---------------- data ---------------- */
  function loadData(sid) {
    if (dataReady[sid]) return Promise.resolve();
    var s = SUBJ[sid];
    if (!s || !s.data) { dataReady[sid] = true; return Promise.resolve(); }
    return new Promise(function (res) {
      var urls = [s.data].concat(s.data2 ? [s.data2] : []);
      var k = 0;
      function next() {
        if (k >= urls.length) {
          dataReady[sid] = true;
          Q = {}; E = {};
          (window.QUESTIONS || []).forEach(function (q) { (Q[q.t] = Q[q.t] || []).push(q); });
          (window.ESSAYS || []).forEach(function (e) { (E[e.t] = E[e.t] || []).push(e); });
          fillCounts();
          res();
          return;
        }
        var sc = document.createElement('script');
        sc.src = urls[k++];
        sc.onload = next;
        sc.onerror = next;
        document.head.appendChild(sc);
      }
      next();
    });
  }

  function loadFrag(url) {
    if (fragCache[url]) return Promise.resolve(fragCache[url]);
    return fetch(url, { credentials: 'same-origin' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text();
    }).then(function (t) { fragCache[url] = t; return t; });
  }

  /* ---------------- quizzes ---------------- */
  function burst(el) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var wrap = document.createElement('span');
    wrap.className = 'q-burst';
    var cols = ['#2fbf71', '#f2b134', '#4a9df8', '#e8663d', '#9b6cf0'];
    for (var i = 0; i < 10; i++) {
      var s = document.createElement('i');
      var a = (Math.PI * 2 * i) / 10 + Math.random() * 0.4;
      var r = 34 + Math.random() * 26;
      s.style.setProperty('--dx', Math.cos(a) * r + 'px');
      s.style.setProperty('--dy', (Math.sin(a) * r - 12) + 'px');
      s.style.setProperty('--rot', (Math.random() * 360) + 'deg');
      s.style.background = cols[i % cols.length];
      s.style.animationDelay = (i % 3) * 20 + 'ms';
      wrap.appendChild(s);
    }
    el.appendChild(wrap);
    setTimeout(function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }, 700);
  }

  function reveal(qEl, pick) {
    var ans = +qEl.dataset.ans;
    qEl.dataset.done = '1';
    qEl.dataset.pick = String(pick);
    var picked = null;
    $$('.q-opt', qEl).forEach(function (o, j) {
      o.disabled = true;
      if (j === ans) o.classList.add('ok');
      if (j === pick) { o.classList.add('picked'); picked = o; }
    });
    if (pick !== ans && picked) picked.classList.add('no');
    if (picked) {
      if (pick === ans) { picked.classList.add('hit'); burst(picked); }
      else picked.classList.add('miss');
    }
    var fb = $('.q-fb', qEl); if (fb) fb.hidden = false;
  }

  function arNum(n) {
    return String(n).replace(/[0-9]/g, function (d) {
      return '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'[+d];
    });
  }

  function updateScore(box) {
    var sc = $('.q-score', box), ac = $('.q-acc', box);
    var qs = $$('.q', box), n = 0, m = 0;
    qs.forEach(function (q) {
      if (!q.dataset.done) return;
      m++;
      if (+q.dataset.pick === +q.dataset.ans) n++;
    });
    if (sc) sc.textContent = n + ' / ' + qs.length;
    if (ac) ac.textContent = arNum(n) + ' / ' + arNum(m);
  }

  function buildQuizzes(root) {
    var saved = rd('ans', {});
    $$('article.topic', root).forEach(function (art) {
      var t = art.dataset.topic, qs = Q[t] || [], es = E[t] || [];
      if (!qs.length && !es.length) return;
      var box = document.createElement('section');
      box.className = 'quiz';
      var h = '<div class="q-head"><b>Practice</b><span class="q-score">0 / ' + qs.length + '</span>' +
        '<span class="q-acc" title="correct / answered">\u0660 / \u0660</span>' +
        '<button type="button" class="q-reset">\u062a\u0635\u0641\u064a\u0631</button></div>';
      qs.forEach(function (q, i) {
        h += '<details class="q" data-ans="' + q.ans + '" data-qid="' + esc(q.id) + '">' +
          '<summary class="q-q"><i>' + (i + 1) + '</i><span>' + q.q + '</span></summary><div class="q-opts">';
        q.opts.forEach(function (o, j) {
          h += '<button type="button" class="q-opt" data-i="' + j + '"><span>' + LETTER[j] + '</span><span class="ot">' + o + '</span></button>';
        });
        h += '</div><div class="q-fb" hidden>' + q.why + '</div></details>';
      });
      es.forEach(function (e) {
        h += '<details class="essay"><summary><b>Essay question</b>' + e.q + '</summary><div class="essay-in"><h6>Plan</h6><ul>';
        (e.plan || []).forEach(function (p) { h += '<li><b>' + p.t + '</b>: ' + p.ar + '</li>'; });
        h += '</ul><h6>Model answer</h6>' + e.model + '</div></details>';
      });
      box.innerHTML = h;
      art.appendChild(box);
      $$('.q', box).forEach(function (qEl) {
        var pick = saved[qEl.dataset.qid];
        if (pick != null) reveal(qEl, +pick);
      });
      updateScore(box);
    });
  }

  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('.q-opt');
    if (!b) return;
    var q = b.closest('.q');
    if (!q || q.dataset.done) return;
    var pick = +b.dataset.i;
    reveal(q, pick);
    var saved = rd('ans', {});
    saved[q.dataset.qid] = pick;
    wr('ans', saved);
    updateScore(q.closest('.quiz'));
  });

  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('.q-reset');
    if (!b) return;
    var box = b.closest('.quiz');
    if (!box) return;
    var saved = rd('ans', {});
    $$('.q', box).forEach(function (q) {
      delete saved[q.dataset.qid];
      delete q.dataset.done;
      delete q.dataset.pick;
      $$('.q-opt', q).forEach(function (o) {
        o.disabled = false;
        o.classList.remove('ok', 'no', 'picked', 'hit', 'miss');
      });
      var fb = $('.q-fb', q); if (fb) fb.hidden = true;
    });
    wr('ans', saved);
    updateScore(box);
  });

  /* ---------------- inline quizzes (OS pages markup) ---------------- */
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('section.quiz .opt');
    if (!b) return;
    var q = b.closest('.q');
    if (!q || q.dataset.done) return;
    var ans = +(q.dataset.a || q.dataset.ans || 0);
    var pick = +(b.dataset.i || 0);
    q.dataset.done = '1';
    $$('.opt', q).forEach(function (o, i) {
      o.disabled = true;
      if (i === ans) o.classList.add('ok');
      else if (i === pick) o.classList.add('bad');
      else o.classList.add('dim');
    });
    q.classList.add(pick === ans ? 'okq' : 'badq');
    var w = $('.why', q); if (w) w.hidden = false;
    var box = q.closest('.quiz'), ring = $('.q-ring b', box);
    if (ring) {
      var total = $$('.q', box).length, ok = $$('.q.okq', box).length;
      ring.textContent = ok + '/' + total;
    }
  });

  /* ---------------- chapter decoration ---------------- */
  function topicTitle(art) {
    var h3 = $('h3', art);
    return h3 ? h3.textContent.trim() : '';
  }


  /* short Arabic name for a part, keyed by its English heading */
  var PART_AR = {
    'The exam, and the two red frames': '\u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646',
    'What an operating system is': '\u0625\u064a\u0647 \u0627\u0644\u0640 OS',
    'Computer-system organization': '\u062a\u0646\u0638\u064a\u0645 \u0627\u0644\u0643\u0645\u0628\u064a\u0648\u062a\u0631',
    'Storage hierarchy': '\u0627\u0644\u062a\u062e\u0632\u064a\u0646',
    'Computer-system architecture': '\u0627\u0644\u0645\u0639\u0645\u0627\u0631\u064a\u0629',
    'OS operations': '\u0639\u0645\u0644\u064a\u0627\u062a \u0627\u0644\u0640 OS',
    'Resource management': '\u0627\u0644\u0645\u0648\u0627\u0631\u062f \u0648\u0627\u0644\u0623\u0645\u0627\u0646',
    'Data structures and environments': '\u0627\u0644\u0628\u064a\u0626\u0627\u062a',
    'What these two chapters cover': '\u0627\u0644\u0644\u064a \u0628\u064a\u063a\u0637\u064a\u0647 \u0627\u0644\u0634\u0627\u0628\u062a\u0631\u064a\u0646',
    'The services an OS sells': '\u0627\u0644\u062e\u062f\u0645\u0627\u062a',
    'The door into the kernel': '\u0628\u0627\u0628 \u0627\u0644\u062f\u062e\u0648\u0644 \u0644\u0644\u0646\u0648\u0627\u0629',
    'A program that came alive': '\u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062c \u0627\u0644\u0644\u064a \u0628\u0642\u0649 \u0639\u0645\u0644\u064a\u0629',
    'Who gets the CPU, and what it costs to change your mind': '\u0645\u064a\u0646 \u064a\u0627\u062e\u062f \u0627\u0644\u0645\u0639\u0627\u0644\u062c',
    'Making a process, and killing one': '\u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u0639\u0645\u0644\u064a\u0629 \u0648\u0642\u062a\u0644\u0647\u0627',
    'Two processes, one conversation': '\u0639\u0645\u0644\u064a\u062a\u064a\u0646 \u0628\u064a\u062a\u0643\u0644\u0645\u0648\u0627'
  };

  /* ---------------- sticky section bar ----------------
     Every chapter gets a bar of its own sections, built from the page:
     a chapter with 3+ parts lists the parts; a shorter one lists its topics. */
  function sectionItems() {
    var parts = $$('section.part', view), items = [];
    function ar(s) { return /[\u0600-\u06FF]/.test(s); }
    if (parts.length >= 3) {
      parts.forEach(function (p) {
        if (!p.id) return;
        var num = $('.part-num', p), k = $('.part-k', p), h2 = $('h2', p);
        var segs = (k ? k.textContent : '').split('\u00b7').map(function (x) { return x.trim(); }).filter(Boolean);
        var arabic = segs.filter(ar).pop() || '';
        var en = h2 ? h2.textContent.replace(/\s+/g, ' ').trim() : '';
        items.push({ id: p.id, num: num ? num.textContent.trim() : '', label: PART_AR[en] || arabic || en });
      });
    } else {
      $$('article.topic', view).forEach(function (a) {
        if (!a.id) return;
        var num = $('.t-num', a), ta = $('.t-ar', a), h3 = $('h3', a);
        var label = ta ? ta.textContent.trim() : (h3 ? h3.textContent.trim() : '');
        if (!label) return;
        items.push({ id: a.id, num: num ? num.textContent.trim() : '', label: label });
      });
    }
    return items;
  }

  function buildSectionBar(s, c) {
    var old = $('.sb-secs', view); if (old) old.parentNode.removeChild(old);
    var items = sectionItems();
    var extra = [];
    if ($('#map', view)) extra.push({ id: 'map', label: 'Map' });
    if ($('#cheat', view)) extra.push({ id: 'cheat', label: '\u{1F4DA} \u062e\u0644\u0627\u0635\u0629 \u0627\u0644\u062e\u0644\u0627\u0635\u064a\u0635' });
    if (!items.length && !extra.length) return;
    var nav = document.createElement('nav');
    nav.className = 'sb-secs';
    nav.setAttribute('aria-label', '\u0623\u0642\u0633\u0627\u0645 \u0627\u0644\u062c\u0632\u0621');
    var html = '<div class="sb-secs-in">';
    items.concat(extra).forEach(function (it) {
      html += '<a href="#' + esc(it.id) + '" data-go="' + esc(it.id) + '">' +
        (it.num ? '<b>' + esc(it.num) + '</b>' : '') + '<span>' + esc(it.label) + '</span></a>';
    });
    html += '</div>';
    nav.innerHTML = html;
    view.insertBefore(nav, view.firstChild);
    nav.addEventListener('click', function (ev) {
      var a = ev.target.closest('a[data-go]'); if (!a) return;
      ev.preventDefault();
      var el = document.getElementById(a.getAttribute('data-go'));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* every question is a collapsed row: tap the question to open the options,
     answer, and the reason appears underneath */
  function collapseQuizRows(root) {
    $$('section.quiz .q', root).forEach(function (q) {
      if (q.tagName === 'DETAILS') return;
      var d = document.createElement('details');
      d.className = 'q';
      ['ans', 'qid', 'done', 'pick'].forEach(function (k) {
        if (q.dataset[k] != null) d.dataset[k] = q.dataset[k];
      });
      var sum = document.createElement('summary');
      sum.className = 'q-q';
      var qq = $('.q-q', q);
      sum.innerHTML = qq ? qq.innerHTML : '<span>' + esc(q.textContent.trim().slice(0, 160)) + '</span>';
      d.appendChild(sum);
      $$('.q-opts, .opts, .q-fb, .why', q).forEach(function (c) { d.appendChild(c); });
      q.parentNode.replaceChild(d, q);
    });
  }

  function decorate(s, c) {
    buildSectionBar(s, c);
    var part = $('.part', view);
    var topics = $$('article.topic', view);
    if (part && topics.length) {
      var chips = document.createElement('nav');
      chips.className = 'sb-chips';
      chips.setAttribute('aria-label', 'توبيكس الجزء');
      chips.innerHTML = '<div class="grid">' +
        topics.map(function (a) {
          var num = $('.t-num', a) ? $('.t-num', a).textContent.trim() : '';
          return '<a href="#/' + esc(s.id) + '/' + esc(c.id) + '/' + esc(a.id) + '"><b>' + esc(num) + '</b><span>' + esc(topicTitle(a)) + '</span></a>';
        }).join('') + '</div>';
      part.parentNode.insertBefore(chips, part.nextSibling);
    }
    buildQuizzes(view);
    collapseQuizRows(view);
    /* the reason line under a question stays hidden until the reader answers it */
    $$('section.quiz .q:not([data-done]) .why', view).forEach(function (w) { w.hidden = true; });
    if (c.id === 'contents' && s.footer) {
      var f = document.createElement('div');
      f.className = 'sb-foot';
      f.innerHTML = '<div class="sb-foot-in"><b>' + esc(s.footer.title || s.title) + '</b>' +
        '<p>' + esc(s.footer.en || '') + '</p>' +
        '<p dir="rtl">' + esc(s.footer.ar || '') + '</p></div>';
      view.appendChild(f);
    }
  }

  function chapterNav(s, c) {
    var i = idxOf(s.id, c.id), list = chapters(s.id);
    var prev = i > 0 ? list[i - 1] : null, next = i >= 0 && i < list.length - 1 ? list[i + 1] : null;
    var h = '<div class="sb-nav"><div class="sb-row">';
    h += prev
      ? '<a class="prev" href="#/' + esc(s.id) + '/' + esc(prev.id) + '"><small>اللي قبله</small><b>' + esc(prev.ar) + '</b></a>'
      : '<span></span>';
    h += next
      ? '<a class="next" href="#/' + esc(s.id) + '/' + esc(next.id) + '"><small>اللي بعده</small><b>' + esc(next.ar) + '</b></a>'
      : '<span></span>';
    h += '</div><div class="sb-navtools">';
    h += '<a class="sb-mini" href="#/' + esc(s.id) + '/contents">فهرس المادة</a>';
    if (c.topics && c.topics.length) h += '<button class="sb-mini" id="reset-ans" type="button">امسح إجاباتي في الجزء ده</button>';
    h += '</div></div>';
    return h;
  }

  /* ---------------- scroll memory ---------------- */
  var scrollT = null, restoreScroll = 0;
  function saveScroll() {
    if (!cur.s || !cur.c) return;
    wr('scroll:' + cur.s + '/' + cur.c, Math.round(window.scrollY));
  }
  window.addEventListener('scroll', function () {
    if (restoreScroll) return;
    if (scrollT) return;
    scrollT = setTimeout(function () { scrollT = null; saveScroll(); }, 450);
  }, { passive: true });
  window.addEventListener('pagehide', saveScroll);
  document.addEventListener('visibilitychange', function () { if (document.hidden) saveScroll(); });

  function scrollToEl(el) {
    if (!el) return;
    var y = el.getBoundingClientRect().top + window.scrollY - 78;
    window.scrollTo(0, Math.max(0, y));
  }

  /* ---------------- router ---------------- */
  function parseHash() {
    var h = (location.hash || '').replace(/^#/, '');
    if (!h) return null;
    if (h.charAt(0) === '/') {
      var p = h.slice(1).split('/');
      return { s: p[0] || null, c: p[1] || null, anchor: p[2] || null };
    }
    return { legacy: h };
  }

  function resolveTarget() {
    var p = parseHash();
    var def = rd('last', null);
    if (!p) {
      if (def && CHAP[def.s + '/' + def.c]) return { s: def.s, c: def.c, anchor: null, resume: true };
      var s0 = SITE.subjects[0];
      var c0 = s0 && firstChapter(s0.id);
      return s0 && c0 ? { s: s0.id, c: c0.id, anchor: null, resume: true } : null;
    }
    if (p.legacy) {
      var L = p.legacy;
      if (L === 'home') { var fs = SITE.subjects[0]; return { s: fs.id, c: firstChapter(fs.id).id }; }
      if (TOPIC_OWNER[L]) return { s: TOPIC_OWNER[L].s, c: TOPIC_OWNER[L].c, anchor: L };
      if (/^sheet-sec$/.test(L)) return { s: 'selected-topics', c: 'p1', anchor: 'sheet-sec' };
      if (/^map-sec$/.test(L)) return { s: 'selected-topics', c: 'contents' };
      if (L === 'cheat') return { s: 'selected-topics', c: 'cheat' };
      if (CHAP['selected-topics/' + L]) return { s: 'selected-topics', c: L };
      return { s: SITE.subjects[0].id, c: firstChapter(SITE.subjects[0].id).id };
    }
    var sid = SUBJ[p.s] ? p.s : SITE.subjects[0].id;
    var cid = chapterOf(sid, p.c) ? p.c : (def && def.s === sid && CHAP[def.s + '/' + def.c] ? def.c : firstChapter(sid).id);
    return { s: sid, c: cid, anchor: p.anchor || null };
  }

  var loading = null;
  function open(t) {
    if (!t) return;
    var s = SUBJ[t.s], c = chapterOf(t.s, t.c);
    if (!s || !c) return;
    cur.s = s.id; cur.c = c.id;
    setActive(s.id, c.id);
    document.body.classList.remove('sb-open');
    document.body.classList.remove('sb-lock');

    var pos = idxOf(s.id, c.id) + 1, total = chapters(s.id).length;
    crumb.innerHTML = '<a class="sb-cs" href="#/' + esc(s.id) + '/' + esc(c.id) + '">' + esc(s.title) + '</a>' +
      '<span class="sb-sep">›</span><span class="sb-cc">' + esc(c.ar) + '</span>' +
      '<span class="sb-pos" aria-label="الجزء ' + pos + ' من ' + total + '">' +
        String(pos).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) + ' من ' +
        String(total).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) + '</span>';
    document.title = c.ar + ' · ' + (s.short || s.title);

    var token = (loading = {});
    view.innerHTML = '<div class="sb-loading">لحظة…</div>';

    Promise.all([loadData(s.id), loadFrag(c.file)]).then(function (res) {
      if (loading !== token) return;
      view.innerHTML = '<div class="wrap">' + res[1] + '</div>' + chapterNav(s, c);
      decorate(s, c);
      wireReset(s, c);
      wr('last', { s: s.id, c: c.id });
      var seen = rd('seen', []);
      if (seen.indexOf(s.id + '/' + c.id) < 0) { seen.push(s.id + '/' + c.id); wr('seen', seen); }
      markSeen(); setActive(s.id, c.id);

      restoreScroll = 1;
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          if (t.anchor) {
            var el = document.getElementById(t.anchor);
            if (el) { scrollToEl(el); restoreScroll = 0; return; }
          }
          var y = t.resume ? (+rd('scroll:' + s.id + '/' + c.id, 0) || 0) : 0;
          window.scrollTo(0, y);
          restoreScroll = 0;
        });
      });
      prefetch(s, c);
      document.getElementById('top').classList.add('show');
    }).catch(function () {
      if (loading !== token) return;
      view.innerHTML = '<div class="sb-err"><b>الجزء ده مش راضي يفتح</b>' +
        '<p>يمكن النت فصل والجزء ده لسه ما اتحفظش على الجهاز.</p>' +
        '<button class="sb-mini" onclick="location.reload()">جرّب تاني</button></div>';
    });
  }

  function prefetch(s, c) {
    var i = idxOf(s.id, c.id), list = chapters(s.id);
    [list[i + 1], list[i - 1]].forEach(function (x) {
      if (x && x.file && !fragCache[x.file]) {
        var run = function () { fetch(x.file, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) { fragCache[x.file] = t; }).catch(function () {}); };
        if (window.requestIdleCallback) requestIdleCallback(run, { timeout: 2500 }); else setTimeout(run, 800);
      }
    });
  }

  function wireReset(s, c) {
    var b = document.getElementById('reset-ans');
    if (!b) return;
    var armed = false, t = null;
    b.addEventListener('click', function () {
      if (!armed) {
        armed = true; b.classList.add('arm'); b.textContent = 'متأكد؟ دوس تاني';
        t = setTimeout(function () { armed = false; b.classList.remove('arm'); b.textContent = 'امسح إجاباتي في الجزء ده'; }, 4000);
        return;
      }
      clearTimeout(t);
      var saved = rd('ans', {});
      (c.topics || []).forEach(function (tp) {
        (Q[tp] || []).forEach(function (q) { delete saved[q.id]; });
      });
      wr('ans', saved);
      open({ s: s.id, c: c.id });
    });
  }

  function route() {
    var t = resolveTarget();
    if (!t) return;
    if (cur.s === t.s && cur.c === t.c) {
      if (t.anchor) { var el = document.getElementById(t.anchor); if (el) scrollToEl(el); }
      return;
    }
    open(t);
  }

  window.addEventListener('hashchange', function () {
    var h = (location.hash || '').replace(/^#/, '');
    if (h && h.charAt(0) !== '/') {
      /* in-page anchor from inside a chapter: let the browser scroll, keep the route */
      var el = document.getElementById(h);
      if (el) { scrollToEl(el); return; }
    }
    route();
  });

  /* ---------------- sidebar + chrome events ---------------- */
  side.addEventListener('click', function (ev) {
    var h = ev.target.closest('.sb-subj-h');
    if (!h) return;
    var g = h.closest('.sb-subj');
    var openNow = g.classList.toggle('open');
    h.setAttribute('aria-expanded', String(openNow));
    if (!openNow) return;
    /* opening another subject jumps to its first chapter */
    if (g.dataset.id !== cur.s) location.hash = '#/' + g.dataset.id + '/' + firstChapter(g.dataset.id).id;
  });

  var burger = document.getElementById('sb-burger');
  var veil = document.getElementById('sb-veil');
  function closeSide() { document.body.classList.remove('sb-open'); document.body.classList.remove('sb-lock'); burger.setAttribute('aria-expanded', 'false'); }
  if (burger) burger.addEventListener('click', function () {
    var on = document.body.classList.toggle('sb-open');
    document.body.classList.toggle('sb-lock', on);
    burger.setAttribute('aria-expanded', String(on));
  });
  var sideX = document.getElementById('sb-side-x');
  if (sideX) sideX.addEventListener('click', closeSide);
  if (veil) veil.addEventListener('click', closeSide);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSide(); });
  side.addEventListener('click', function (e) { if (e.target.closest('.sb-chap')) closeSide(); });

  /* ---------------- collapsed sidebar rail ---------------- */
  var railBtn = document.getElementById('sb-rail');
  function setRail(on) {
    document.body.classList.toggle('sb-rail', on);
    try { localStorage.setItem('sb:rail', on ? '1' : '0'); } catch (e) {}
    if (railBtn) railBtn.setAttribute('aria-pressed', String(!!on));
  }
  if (railBtn) railBtn.addEventListener('click', function () {
    setRail(!document.body.classList.contains('sb-rail'));
  });
  try { if (localStorage.getItem('sb:rail') === '1') setRail(true); } catch (e) {}
  /* in the rail, tapping a subject opens the bar back up on that subject */
  side.addEventListener('click', function (e) {
    var h = e.target.closest('.sb-subj-h');
    if (h && document.body.classList.contains('sb-rail')) setRail(false);
  });

  /* ---------------- fullscreen reading ---------------- */
  var fsBtn = document.getElementById('sb-fs');
  var fsX = document.getElementById('sb-fs-x');
  var fsTimer = null;
  function fsOn() { return document.body.classList.contains('sb-full'); }
  function enterFs() {
    document.body.classList.add('sb-full');
    closeSide();
    try { if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen(); } catch (e) {}
    peekX();
  }
  function exitFs() {
    document.body.classList.remove('sb-full');
    document.body.classList.remove('show-x');
    try { if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen(); } catch (e) {}
  }
  function peekX() {
    if (!fsOn()) return;
    document.body.classList.add('show-x');
    clearTimeout(fsTimer);
    fsTimer = setTimeout(function () { document.body.classList.remove('show-x'); }, 2600);
  }
  if (fsBtn) fsBtn.addEventListener('click', enterFs);
  if (fsX) fsX.addEventListener('click', exitFs);
  document.addEventListener('mousemove', function (e) { if (fsOn() && e.clientY < 90) peekX(); });
  document.addEventListener('touchstart', function (e) {
    if (fsOn() && e.touches[0] && e.touches[0].clientY < 90) peekX();
  }, { passive: true });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && fsOn()) exitFs(); });
  document.addEventListener('fullscreenchange', function () {
    if (!document.fullscreenElement && fsOn()) { document.body.classList.remove('sb-full'); document.body.classList.remove('show-x'); }
  });

  var dark = document.getElementById('t-dark');
  try { if (localStorage.getItem('stsc-dark') === '1') { document.body.classList.add('dark'); if (dark) dark.textContent = '☀'; } } catch (e) {}
  if (dark) dark.addEventListener('click', function () {
    var on = document.body.classList.toggle('dark');
    document.documentElement.style.background = on ? '#15141A' : '';
    dark.textContent = on ? '☀' : '☾';
    try { localStorage.setItem('stsc-dark', on ? '1' : '0'); } catch (e) {}
  });

  var topBtn = document.getElementById('top');
  if (topBtn) topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* audio: only fetch a note when it is played (same as the single-page version) */
  var players = [];
  function fmtTime(t) {
    if (!isFinite(t) || t < 0) t = 0;
    t = Math.round(t);
    var m = Math.floor(t / 60), s = t % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  /* our own audio controls: the browser's own chrome is invisible in the night
     theme and its play button sits under the floating scroll-to-top button */
  function buildPlayer(a) {
    var row = a.closest('.listen-row') || a.parentNode;
    var durEl = row ? row.querySelector('.listen-t small') : null;
    var shown = durEl ? durEl.textContent.trim() : '0:00';

    var wrap = document.createElement('div');
    wrap.className = 'ap';
    wrap.innerHTML =
      '<button class="ap-b" type="button" aria-label="تشغيل">' +
        '<svg class="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6L19 12z"/></svg>' +
        '<svg class="i-pause" viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="5" width="3.6" height="14" rx="1.2"/><rect x="13.4" y="5" width="3.6" height="14" rx="1.2"/></svg>' +
      '</button>' +
      '<input class="ap-r" type="range" min="0" max="1000" value="0" step="1" aria-label="موضع التشغيل">' +
      '<span class="ap-t" dir="ltr">0:00 / ' + shown + '</span>';

    a.parentNode.insertBefore(wrap, a.nextSibling);
    /* hide the browser's own player for real: inline, so no stale stylesheet can bring it back */
    a.classList.add('ap-native');
    a.removeAttribute('controls');
    a.setAttribute('hidden', '');
    a.setAttribute('aria-hidden', 'true');
    a.tabIndex = -1;
    a.style.cssText = 'display:none!important;width:0!important;height:0!important;position:absolute!important;left:-9999px!important;pointer-events:none!important';

    var btn = wrap.querySelector('.ap-b');
    var range = wrap.querySelector('.ap-r');
    var label = wrap.querySelector('.ap-t');
    var total = 0;

    var load = function () { if (!a.getAttribute('src') && a.dataset.src) a.src = a.dataset.src; };

    var paint = function () {
      var cur = a.currentTime || 0;
      total = isFinite(a.duration) && a.duration > 0 ? a.duration : total;
      label.textContent = fmtTime(cur) + ' / ' + (total ? fmtTime(total) : shown);
      range.value = total ? String(Math.round((cur / total) * 1000)) : '0';
      wrap.classList.toggle('playing', !a.paused && !a.ended);
      btn.setAttribute('aria-label', a.paused ? 'تشغيل' : 'إيقاف مؤقت');
    };

    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      load();
      if (a.paused) {
        players.forEach(function (o) { if (o !== a && !o.paused) o.pause(); });
        var pr = a.play();
        if (pr && pr.catch) pr.catch(function () {});
      } else {
        a.pause();
      }
    });

    range.addEventListener('input', function () {
      if (!total) return;
      load();
      a.currentTime = (range.value / 1000) * total;
      paint();
    });

    a.addEventListener('loadedmetadata', function () { total = a.duration; paint(); });
    a.addEventListener('timeupdate', paint);
    a.addEventListener('play', paint);
    a.addEventListener('pause', paint);
    a.addEventListener('ended', function () { paint(); });
    paint();
  }

  function wireAudio(root) {
    $$('audio', root).forEach(function (a) {
      if (a.dataset.wired) return;
      a.dataset.wired = '1';
      players.push(a);
      buildPlayer(a);
    });
  }
  var origDecorate = decorate;
  decorate = function (s, c) { origDecorate(s, c); wireAudio(view); };

  /* ---------------- offline (service worker) ---------------- */
  var chip = document.getElementById('sb-off');
  function setChip(kind, text, act) {
    if (!chip) return;
    chip.hidden = false;
    chip.className = 'sb-off' + (kind ? ' ' + kind : '');
    chip.innerHTML = '<i></i><span>' + esc(text) + '</span>';
    chip.onclick = act || null;
  }
  var swReg = null, audioTotal = 14, audioDone = 0, warming = false;

  function askStatus() {
    if (swReg && swReg.active) swReg.active.postMessage({ type: 'audio-status' });
  }
  function warmAudio() {
    if (!swReg || !swReg.active || warming) return;
    var c = navigator.connection || navigator.mozConnection || {};
    if (c.saveData) { setChip('act', 'حمّل الصوت للأوفلاين', forceWarm); return; }
    if (/^(slow-2g|2g|3g)$/.test(c.effectiveType || '')) { setChip('act', 'حمّل الصوت للأوفلاين (بيانات أقل)', forceWarm); return; }
    forceWarm();
  }
  function forceWarm() {
    if (!swReg || !swReg.active) return;
    warming = true;
    setChip('pre', 'بحمّل الصوت للأوفلاين… ' + audioDone + '/' + audioTotal);
    swReg.active.postMessage({ type: 'warm-audio' });
  }

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    setChip('pre', 'بيجهّز النسخة الأوفلاين…');
    navigator.serviceWorker.addEventListener('message', function (e) {
      var d = e.data || {};
      if (d.type === 'audio-status') {
        audioDone = d.cached; audioTotal = d.total;
        if (audioDone >= audioTotal) { warming = false; setChip('', 'الموقع والصوت محفوظين — يفتح من غير نت'); }
        else { warming = false; setChip('', 'الموقع محفوظ — يفتح من غير نت'); warmAudio(); }
      } else if (d.type === 'audio-progress') {
        audioTotal = d.total; audioDone = d.done;
        setChip('pre', 'بحمّل الصوت للأوفلاين… ' + d.done + '/' + d.total);
      } else if (d.type === 'audio-done') {
        warming = false;
        setChip('', 'الموقع والصوت محفوظين — يفتح من غير نت');
      } else if (d.type === 'audio-fail') {
        warming = false;
        setChip('act', 'الصوت لسه ما اتحملش — دوس تحمّله', forceWarm);
      }
    });
    var hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      /* a new build took over: reload once so page and cached files never mix */
      if (!hadController) return;
      if (window.__sbReload) return;
      window.__sbReload = 1;
      location.reload();
    });
    navigator.serviceWorker.register('sw.js', { scope: './' }).then(function (reg) {
      swReg = reg;
      return navigator.serviceWorker.ready;
    }).then(function () {
      setChip('', 'الموقع محفوظ — يفتح من غير نت');
      setTimeout(askStatus, 900);
    }).catch(function () { setChip('bad', 'المتصفح ده مش بيدعم الحفظ للأوفلاين'); });

    window.addEventListener('offline', function () { setChip('off-now', 'أوفلاين · بتقرا النسخة المحفوظة'); });
    window.addEventListener('online', function () {
      setChip('', 'الموقع محفوظ — يفتح من غير نت');
      askStatus();
    });
  } else if (chip) {
    chip.hidden = true;
  }

  /* ---------------- boot ---------------- */
  renderSidebar();
  route();
})();
