/* البحث عن الأحكام في «أرِحنا بها»
   النتائج من نص المراجعة المعتمد فقط (البنود و«تذكّر»)، والحكم يُعرض كاملًا بقيوده.
   البيانات D يكتبها المولّد src/safahat/gen.js من الصفحتين الأم، فلا يتكرر نص معتمد. */
(function () {
  var D = __DATA__;
  var me = document.currentScript, BASE = new URL('./', me.src).href;
  var AD = function (s) { return String(s).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };

  // ===== التطبيع: لا أثر للتشكيل ولا للهمزات ولا للتاء المربوطة والألف المقصورة =====
  var DIA = /[ً-ٰٟـۖ-ۭ]/;
  function nmap(s) {
    var o = '', m = [];
    for (var i = 0; i < s.length; i++) {
      var c = s[i], r = c;
      if (DIA.test(c)) r = '';
      else if (c === 'أ' || c === 'إ' || c === 'آ' || c === 'ٱ') r = 'ا';
      else if (c === 'ؤ') r = 'و';
      else if (c === 'ئ' || c === 'ى') r = 'ي';
      else if (c === 'ء') r = '';
      else if (c === 'ة') r = 'ه';
      else if (!/[ء-ي0-9a-zA-Z]/.test(c)) r = ' ';
      if (r) { o += r; m.push(i); }
    }
    return { s: o, m: m };
  }
  var nz = function (s) { return nmap(s).s; };
  var STOP = {};
  'في من على عن الي ما ماذا هل متى وش ايش انا وانا انت هو هي او ثم مع لا لم لن قد اذا ان اني يا لو كان ابي ابغى حكم غير لغير بغير بدون'.split(' ').forEach(function (w) { STOP[w] = 1; });
  function toks(s) { return nz(s).split(/\s+/).filter(Boolean); }
  function core(q) {
    if (q.length >= 5 && /^(وال|بال|فال|كال|لل)/.test(q)) return q.slice(3);
    if (q.length >= 4 && q.slice(0, 2) === 'ال') return q.slice(2);
    return q;
  }
  function stem(q) { return q.length >= 4 && /ت$/.test(q) && !/ات$/.test(q) ? q.slice(0, -1) : ''; }

  // ===== الفهرس =====
  var ROWS = [];
  D.e.forEach(function (e, ei) {
    e.I.forEach(function (t, k) { ROWS.push({ ei: ei, k: 'i' + k, t: t, w: toks(t) }); });
    e.N.forEach(function (t, k) { ROWS.push({ ei: ei, k: 'n' + k, t: t, w: toks(t) }); });
  });
  var PH = [];
  D.p.forEach(function (p) {
    p[0].forEach(function (ph) {
      var w = toks(ph).filter(function (x) { return !STOP[x]; });
      PH.push({ w: w, tg: p[1] });
    });
  });

  // العبارة تُطابق بكلماتها نفسها، فلا تُحمل «نسيت في الصلاة» على «نسيت صلاة»
  var SAME = { 'اصلي': { 'اصلي': 1, 'الصلاه': 1, 'صلاتي': 1 } };
  var COMMON = { 'صلاه': 1, 'الصلاه': 1, 'اصلي': 1, 'صليت': 1 };
  function phraseHits(qw) {
    var best = null, bestN = 0;
    PH.forEach(function (p) {
      var ok = p.w.length && p.w.every(function (pw) {
        return qw.some(function (q, qi) {
          return q === pw || (SAME[pw] && SAME[pw][q]) || (qi === qw.length - 1 && q.length >= 2 && pw.indexOf(q) === 0);
        });
      });
      var n = p.w.reduce(function (a, w) { return a + (COMMON[w] ? 1 : 1.5); }, 0);
      if (ok && n > bestN) { best = p; bestN = n; }
    });
    return best ? best.tg : [];
  }
  // الكلمة تُطابق من أولها بعد «ال» أو «و» ونحوهما، فلا تُطابق «نية» ما في وسط «الثانية»
  var PRE = ['', 'ال', 'و', 'ف', 'ب', 'ل', 'وال', 'بال', 'فال', 'كال', 'لل'];
  function starts(t, c) {
    return PRE.some(function (p) { return t.slice(0, p.length) === p && t.slice(p.length, p.length + c.length) === c && t.length - p.length >= c.length; });
  }
  function quality(t, q) {
    var c = core(q), st = stem(q);
    if (t === q || t === c) return 1.2;
    if (c.length >= 3 && starts(t, c)) return 1;
    if (c.length < 3 && (t === 'ال' + c || t === 'و' + c)) return 1;
    if (st && st.length >= 3 && starts(t, core(st))) return .6;
    return 0;
  }
  function search(q) {
    var all = toks(q), qs = all.filter(function (x) { return !STOP[x]; });
    if (!qs.length) qs = all;
    var pins = phraseHits(all.length ? all : qs), seen = {}, pinned = [];
    pins.forEach(function (tg) { var key = tg[0] + ':' + tg[1]; if (!seen[key]) { seen[key] = 1; pinned.push(tg); } });
    // وزن الكلمة بندرتها: «الأذان» أثقل من «قبل»
    var Q = ROWS.map(function (r) { return qs.map(function (x) { return r.w.reduce(function (m, t) { return Math.max(m, quality(t, x)); }, 0); }); });
    var strong = qs.map(function (x, j) { return Q.some(function (v) { return v[j] >= 1; }); });
    Q.forEach(function (v) { v.forEach(function (x, j) { if (strong[j] && x < 1) v[j] = 0; else if (!strong[j] && x) v[j] = 1; }); });
    var df = qs.map(function (x, j) { var d = 0; Q.forEach(function (v) { if (v[j]) d++; }); return d; });
    var live = qs.map(function (x, j) { return df[j] > 0; }), nLive = live.filter(Boolean).length;
    var use = qs.map(function (x, j) { return live[j] && !(nLive > 1 && df[j] > ROWS.length * .1); });
    if (!use.some(Boolean)) use = live;
    var idf = df.map(function (d) { return Math.log(1 + ROWS.length / (1 + d)); });
    var res = [];
    ROWS.forEach(function (r, i) {
      if (seen[r.ei + ':' + r.k]) return;
      var sc = 0, hit = 0;
      Q[i].forEach(function (v, j) { if (v && use[j]) { sc += v * idf[j]; hit++; } });
      if (sc) res.push({ r: r, sc: sc / Math.sqrt(r.w.length + 6), hit: hit });
    });
    var mx = res.reduce(function (a, x) { return Math.max(a, x.hit); }, 0);
    // الكلمة المطابقة تمامًا مقدَّمة، والتقريب من الفعل (صليت ← يصلي) لا يُعرض إلا إذا لم يوجد غيره
    if (mx >= 1) res = res.filter(function (x) { return x.hit === mx; });
    res.sort(function (a, b) { return b.sc - a.sc || a.r.ei - b.r.ei; });
    // لا تتكرر في الحلقة الواحدة نتيجتان متقاربتا اللفظ (كبند و«تذكّر» بالمعنى نفسه)
    var out = [], byEp = {};
    res.forEach(function (x) {
      var L = byEp[x.r.ei] || (byEp[x.r.ei] = []);
      var dup = L.some(function (y) {
        var A = {}, n = 0, inter = 0; x.r.w.forEach(function (t) { A[t] = 1; });
        var B = {}; y.w.forEach(function (t) { B[t] = 1; });
        for (var t in A) { n++; if (B[t]) inter++; } for (var u in B) if (!A[u]) n++;
        return n && inter / n >= .6;
      });
      if (!dup) { L.push(x.r); out.push(x.r); }
    });
    var onlyCommon = use.every(function (u, j) { return !u || df[j] > ROWS.length * .1; });
    if (pinned.length && onlyCommon) out = [];
    return { pinned: pinned, rows: out, qs: qs.filter(function (x, j) { return use[j]; }) };
  }

  // ===== التظليل على النص الأصلي بتشكيله =====
  function hl(text, qs) {
    var N = nmap(text), R = [];
    qs.forEach(function (q) {
      [core(q), stem(q) && core(stem(q))].forEach(function (c, j) {
        if (!c || c.length < 2 || (j && c.length < 3)) return;
        var i = -1;
        while ((i = N.s.indexOf(c, i + 1)) > -1) {
          var ws = N.s.lastIndexOf(' ', i - 1) + 1, pre = N.s.slice(ws, i);
          if (PRE.indexOf(pre) < 0 || (c.length < 3 && pre !== '' && pre !== 'ال' && pre !== 'و')) continue;
          var a = N.m[i], b = N.m[i + c.length - 1] + 1;
          while (b < text.length && DIA.test(text[b])) b++;
          R.push([a, b]);
        }
      });
    });
    R.sort(function (x, y) { return x[0] - y[0]; });
    var M = []; R.forEach(function (x) { var l = M[M.length - 1]; if (l && x[0] <= l[1]) l[1] = Math.max(l[1], x[1]); else M.push(x.slice()); });
    var o = '', p = 0;
    M.forEach(function (x) { o += esc(text.slice(p, x[0])) + '<mark>' + esc(text.slice(x[0], x[1])) + '</mark>'; p = x[1]; });
    return (o + esc(text.slice(p))).replace(/ﷺ/g, '<span class="saw">ﷺ</span>');
  }

  // ===== البطاقات =====
  var EYE = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#fff" opacity=".22"/><path d="M15.8 12 9.6 15.9V8.1z" fill="#fff"/></svg>';
  var SH = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3" fill="currentColor"/><circle cx="6" cy="12" r="3" fill="currentColor"/><circle cx="18" cy="19" r="3" fill="currentColor"/><path d="M8.6 10.7l6.8-4M8.6 13.3l6.8 4" stroke="currentColor" stroke-width="2"/></svg>';
  var REV = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4"/></svg>';
  function bullet(e, k, qs) {
    if (k === '*') return '<p class="sx-tag">' + (e.c ? 'الحلقة كلها · ' + esc(e.c) : 'الحلقة كلها') + '</p><ol class="sx-ol">' +
      e.I.map(function (t, i) { return '<li><b>' + AD(i + 1) + '</b><span>' + hl(t, qs) + '</span></li>'; }).join('') + '</ol>';
    var isN = k[0] === 'n', t = (isN ? e.N : e.I)[+k.slice(1)];
    return '<p class="sx-tag">' + (isN ? 'تذكّر' : (e.c ? 'من «' + esc(e.c) + '»' : 'من بنود الحلقة')) + '</p><p class="sx-t">' + hl(t, qs) + '</p>' +
      '<button class="sx-sh" type="button" data-sh="' + e.id + ':' + k + '">' + SH + 'شارك هذه المسألة</button>';
  }
  // بطاقة لكل حلقة، وفيها ما وُجد من بنودها مرتبًا
  function cards(list, qs) {
    var G = [], at = {};
    list.forEach(function (x) { var g = at[x[0]]; if (!g) { g = at[x[0]] = { ei: x[0], ks: [] }; G.push(g); } g.ks.push(x[1]); });
    return G.map(function (g) {
      var e = D.e[g.ei], url = BASE + e.u;
      return '<article class="sx-c" style="--c:' + e.a + ';--cb:' + e.b + '">' +
        '<div class="sx-h"><b>' + AD(e.n) + '</b><span><strong>' + esc(e.t) + '</strong><small>' + esc(e.l) + '</small></span></div>' +
        g.ks.map(function (k) { return '<div class="sx-i">' + bullet(e, k, qs) + '</div>'; }).join('') +
        (e.s ? '<p class="sx-s">' + esc(e.s) + '</p>' : '') +
        '<div class="sx-a"><a class="sx-w" href="' + url + '" data-ep="' + e.u + '">' + EYE + 'شاهد الحلقة</a><a class="sx-r" href="' + url + '#' + e.id + '-review" data-ep="' + e.u + '" data-rev="' + e.id + '">' + REV + 'راجعها</a></div></article>';
    }).join('');
  }
  var IDX = {}; D.e.forEach(function (e, i) { IDX[e.id] = i; });
  function words(n) { return n === 1 ? 'نتيجة واحدة' : n === 2 ? 'نتيجتان' : n <= 10 ? AD(n) + ' نتائج' : AD(n) + ' نتيجة'; }

  // ===== النافذة =====
  var X = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var LENS = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>';
  var box = document.createElement('div');
  box.className = 'sx'; box.id = 'sx'; box.hidden = true;
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'ابحث عن حكم');
  box.innerHTML = '<div class="sx-bar"><label class="sx-f">' + LENS + '<input id="sxq" type="search" enterkeyhint="search" autocomplete="off" spellcheck="false" placeholder="اكتب مسألتك بكلماتك" aria-label="اكتب مسألتك"><button class="sx-clr" type="button" aria-label="امسح ما كتبت" hidden>' + X + '</button></label><button class="sx-x" type="button" data-sxclose>' + X + 'إغلاق</button></div>' +
    '<div class="sx-body"><p class="sx-hint" id="sxhint">اكتب ما يشغلك كما تقوله، مثل: سهيت في الصلاة، أو نمت عن الفجر</p><p class="sx-n" id="sxn" aria-live="polite"></p><div id="sxr"></div></div>';
  document.body.appendChild(box);
  var clr = box.querySelector('.sx-clr');
  var inp = box.querySelector('#sxq'), out = box.querySelector('#sxr'), cnt = box.querySelector('#sxn'), hint = box.querySelector('#sxhint');
  var sy = 0, last = null, tm = 0;

  function run() {
    var q = inp.value.trim();
    clr.hidden = !inp.value;
    if (nz(q).replace(/\s/g, '').length < 2) { out.innerHTML = ''; cnt.textContent = ''; hint.hidden = false; return; }
    hint.hidden = true;
    var r = search(q), h = '', rows = r.rows.slice(0, 30), n = r.pinned.length + rows.length;
    if (r.pinned.length) h += '<p class="sx-lab">الأقرب لسؤالك</p>' + cards(r.pinned, r.qs);
    if (rows.length) {
      if (r.pinned.length) h += '<p class="sx-lab">نتائج أخرى فيها كلماتك</p>';
      h += cards(rows.map(function (x) { return [x.ei, x.k]; }), r.qs);
    }
    if (!n) h = '<p class="sx-none">لم نجد هذه الكلمات في نص الحلقات المنشورة.<br>جرّب كلمة أخرى، أو اكتب المسألة باختصار</p>';
    out.innerHTML = h;
    cnt.textContent = n ? words(n) + (r.rows.length > 30 ? '، زد كلمة لتضييق البحث' : '') : '';
  }
  // معرّفات الحلقات في البيانات تُحوَّل إلى أرقامها
  D.p.forEach(function (p) { p[1].forEach(function (tg) { if (typeof tg[0] === 'string') tg[0] = IDX[tg[0]]; }); });

  function open(ev) {
    last = document.activeElement; sy = scrollY;
    box.hidden = false; document.body.style.overflow = 'hidden';
    document.querySelectorAll('[data-sx]').forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
    inp.focus();
  }
  function close() {
    clearTimeout(tm); inp.value = ''; run();
    box.hidden = true; document.body.style.overflow = ''; scrollTo(0, sy);
    document.querySelectorAll('[data-sx]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    if (last && last.focus) last.focus({ preventScroll: true });
  }
  document.querySelectorAll('[data-sx]').forEach(function (b) { b.addEventListener('click', open); });
  box.querySelector('[data-sxclose]').addEventListener('click', close);
  addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !box.hidden) close(); });
  clr.addEventListener('click', function (ev) { ev.preventDefault(); clearTimeout(tm); inp.value = ''; run(); inp.focus(); });
  inp.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(run, 120); });
  inp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { clearTimeout(tm); run(); inp.blur(); } });
  // الحلقة نفسها: تُغلق النافذة ويُنتقل إلى المقطع أو المراجعة في الصفحة دون إعادة تحميل
  // شارك هذه المسألة: النص المعتمد كما هو، ورابط الحلقة إلى موضع البند
  function share(id, k) {
    var e = D.e[IDX[id]], isN = k[0] === 'n', i = +k.slice(1), t = (isN ? e.N : e.I)[i];
    var msg = 'من حلقة «' + e.t + '» في سلسلة «أرِحنا بها»:\n\n' + t + '\n\nالتفصيل ومصدره في الحلقة:\n' + BASE + e.u + '#' + (isN ? 't' : 'b') + (i + 1);
    if (navigator.share) navigator.share({ text: msg }).catch(function () {});
    else window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    try { if (location.protocol !== 'file:' && !/\/tajriba\//.test(location.pathname) && window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: 'musharaka/' + id + '/' + (isN ? 't' : 'b') + (i + 1), title: 'مشاركة مسألة: ' + e.t, event: true }); } catch (_) {}
  }
  out.addEventListener('click', function (ev) {
    var sh = ev.target.closest('[data-sh]');
    if (sh) { var pp = sh.dataset.sh.split(':'); share(pp[0], pp[1]); return; }
    var a = ev.target.closest('a[data-ep]'); if (!a) return;
    if (new URL(a.href).pathname !== location.pathname) return;
    ev.preventDefault(); close();
    if (a.dataset.rev) { location.hash = a.dataset.rev + '-review'; return; }
    var w = document.getElementById('watch'); if (w) w.scrollIntoView({ block: 'start', behavior: 'smooth' });
  });
})();
