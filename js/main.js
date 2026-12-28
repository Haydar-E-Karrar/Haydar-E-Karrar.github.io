/* Haydar E Karrar — site engine.
   You should not need to edit this file. Change content in js/config.js */
(function () {
  "use strict";
  var S = window.SITE || {};
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (id) { return document.getElementById(id); };

  /* ---- clickjacking guard: never run inside another site's frame ---- */
  try {
    var host = location.hostname;
    var ours = (S.domain && (host === S.domain || host === "www." + S.domain)) || /\.github\.io$/.test(host);
    if (ours && window.top !== window.self) { window.top.location = window.self.location.href; return; }
  } catch (e) { if (/\.github\.io$/.test(location.hostname)) { document.documentElement.textContent = ""; return; } }

  /* ---- tiny safe DOM helper (text only, never raw HTML) ---- */
  function h(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text != null) el.textContent = text;
    return el;
  }
  function safeUrl(u) { return /^https:\/\//i.test(u || "") ? u : ""; }
  function extLink(href, cls, text) {
    var a = h("a", cls, text);
    a.href = href; a.target = "_blank"; a.rel = "noopener noreferrer";
    return a;
  }
  var NS = "http://www.w3.org/2000/svg";
  function icon(paths) {
    var s = document.createElementNS(NS, "svg");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("fill", "none");
    s.setAttribute("stroke", "currentColor"); s.setAttribute("stroke-width", "1.6");
    s.setAttribute("stroke-linecap", "round"); s.setAttribute("stroke-linejoin", "round");
    paths.forEach(function (d) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", d); s.appendChild(p); });
    return s;
  }
  var ICONS = {
    lock: ["M6 10h12v10H6z", "M8.5 10V7a3.5 3.5 0 0 1 7 0v3", "M12 14v3"],
    mail: ["M3 6h18v12H3z", "M3 7l9 6 9-6"],
    link: ["M10 14a4 4 0 0 0 5.6 0l3-3a4 4 0 0 0-5.6-5.6l-1 1", "M14 10a4 4 0 0 0-5.6 0l-3 3a4 4 0 0 0 5.6 5.6l1-1"],
    book: ["M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z", "M4 19V5", "M8 7h7"],
    cart: ["M3 4h2l2.4 11h10.2L20 7H6.2", "M9 20h.01", "M17 20h.01"]
  };

  /* ================= CONTENT ================= */
  var B = (S.books || [])[0] || {};
  document.title = S.name || document.title;
  var nameUp = (S.name || "").toUpperCase();
  $("heroName").textContent = nameUp; $("heroName").setAttribute("data-text", nameUp);
  $("subline").textContent = S.subline || "";
  $("year").textContent = new Date().getFullYear();

  /* dossier */
  var ph = $("photo"); if (S.photo) ph.src = S.photo; ph.alt = S.name || "";
  $("fName").textContent = S.name || "";
  $("fOrigin").textContent = S.origin || "";
  (S.bio || []).forEach(function (p) { $("bio").appendChild(h("p", "", p)); });
  (S.skills || []).forEach(function (s) { $("skills").appendChild(h("li", "", s)); });

  /* published books: the first fills the section in index.html, every
     other book gets its own copy of that section further down the page */
  var views = [];
  (function () {
    var first = $("book"), after = $("trailer") || first;
    (S.books || []).forEach(function (bk, n) {
      if (!bk.title) return;
      var root = first;
      if (n > 0) {
        root = views.blank.cloneNode(true);
        root.id = "book-" + (n + 1);
        var sh = root.querySelector("#shelf"); if (sh) sh.remove();
        after.parentNode.insertBefore(root, after.nextSibling); after = root;
      } else { views.blank = first.cloneNode(true); }
      var q = function (id) { return root.querySelector('[data-id="' + id + '"]') || root.querySelector("#" + id); };
      var refs = {};
      ["bFront", "bBack", "bSpine", "bKicker", "bTitle", "bHook", "bBlurb", "bCloser", "bBuy", "bMeta", "excerpt", "book3d", "bookWrap"].forEach(function (id) {
        refs[id] = q(id); if (n > 0) refs[id].removeAttribute("id");
      });
      fillBook(bk, root, refs);
      views.push({ book: bk, root: root, refs: refs });
    });
    if (!views.length) return;
    /* the latest release goes straight under the first screen, the rest follow */
    var at = Math.max(0, views.findIndex(function (v) { return v.book === (S.books || [])[(S.latestBook | 0) - 1]; }));
    var top = views.splice(at, 1)[0]; views.unshift(top);
    if (top.root !== first) first.parentNode.insertBefore(top.root, first);
    top.root.classList.add("latest");
    var strip = h("a", "strip"); strip.href = "#" + top.root.id;
    strip.appendChild(h("b", "", "Latest release")); strip.appendChild(h("span", "", top.book.title)); strip.appendChild(h("i", "", "↓"));
    top.root.insertBefore(strip, top.root.firstChild);
    $("heroTitle").textContent = top.book.title; $("heroOpen").href = "#" + top.root.id;
  })();
  function fillBook(bk, root, r) {
    var K = bk.links || {};
    r.bFront.draggable = false; r.bBack.draggable = false;
    r.bFront.src = bk.front || ""; r.bFront.alt = bk.title + " front cover";
    r.bBack.src = bk.back || ""; r.bBack.alt = bk.title + " back cover";
    r.bSpine.textContent = (bk.title + "  ·  " + (S.name || "")).toUpperCase();
    if (bk.spineColor) root.querySelector(".spine").style.backgroundColor = bk.spineColor;
    r.bKicker.textContent = "> " + (bk.kicker || "").toLowerCase();
    r.bTitle.textContent = bk.title;
    r.bHook.textContent = bk.hook || bk.tagline || "";
    if (bk.time) root.querySelector(".itop span").textContent = "INTERCEPT " + bk.time;
    (bk.blurb || []).forEach(function (p, i) {
      var el = h("p", "", p);
      if (/didn't\.$/.test(p) || (i === 0 && (/^\d/.test(p) || p.length < 40))) el.className = "turnline";
      r.bBlurb.appendChild(el);
    });
    r.bCloser.textContent = bk.closer || "";
    var buy = r.bBuy;
    if (/^[a-z0-9-]+\.html$/i.test(bk.sample || "")) { var rd = h("a", "btn readbtn", "Decrypt chapters one & two"); rd.href = bk.sample; buy.appendChild(rd); }
    if (safeUrl(K.amazon)) buy.appendChild(extLink(K.amazon, "btn gold", /\/s\?/.test(K.amazon) ? "Find it on Amazon" : "Buy on Amazon"));
    if (safeUrl(K.hoc)) buy.appendChild(extLink(K.hoc, "btn ghost", "Buy in Pakistan (HOC)"));
    if (safeUrl(K.daastan)) buy.appendChild(extLink(K.daastan, "btn ghost", "Order on Daastan"));
    if (safeUrl(K.goodreads)) buy.appendChild(extLink(K.goodreads, "btn ghost", "Goodreads"));
    r.bMeta.textContent = [bk.genre, bk.isbn ? "ISBN " + bk.isbn : ""].filter(Boolean).join("   //   ");
  }

  /* menu: one entry per book, collapses behind a button on small screens */
  (function () {
    var nav = $("navLinks"), books = $("navBooks"), btn = $("navBtn"), bar = nav.parentNode;
    if (views.length && views.length <= 3) {
      views.forEach(function (v) { var a = h("a", "", v.book.title); a.href = "#" + v.root.id; nav.insertBefore(a, books); });
      books.remove();
    }
    bar.classList.add("menu");
    function open(on) { bar.classList.toggle("open", on); btn.setAttribute("aria-expanded", on ? "true" : "false"); btn.textContent = on ? "Close" : "Menu"; }
    btn.addEventListener("click", function () { open(!bar.classList.contains("open")); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) open(false); });
    document.addEventListener("click", function (e) { if (!bar.contains(e.target)) open(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && bar.classList.contains("open")) { open(false); btn.focus(); } });
    /* light up the section being read */
    if ("IntersectionObserver" in window) {
      var map = {}, spy = new IntersectionObserver(function (en) {
        en.forEach(function (e) { var a = map[e.target.id]; if (!a) return; if (e.isIntersecting) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
      }, { rootMargin: "-45% 0px -54% 0px" });
      nav.querySelectorAll("a").forEach(function (a) { var id = a.getAttribute("href").slice(1), sec = $(id); if (sec) { map[id] = a; spy.observe(sec); } });
    }
    /* links straight to a book that was built by this script */
    if (/^#book-\d+$/.test(location.hash)) { var to = $(location.hash.slice(1)); if (to) to.scrollIntoView(); }
  })();

  /* vault */
  (S.upcoming || []).forEach(function (u, i) {
    var c = h("article", "vcard");
    var top = h("div", "vn"); top.appendChild(h("span", "", "FILE " + String(i + 1).padStart(3, "0"))); top.appendChild(h("span", "", "SEALED"));
    c.appendChild(top);
    if (!u.cover && u.teaser) {
      var tz = h("div", "tease"), ti = h("img"); ti.src = u.teaser; ti.alt = ""; ti.loading = "lazy"; ti.draggable = false;
      var tb = h("span", "tease-bar"); tb.appendChild(icon(ICONS.lock)); tb.appendChild(h("span", "", "Cover sealed"));
      tz.appendChild(ti); tz.appendChild(tb); c.appendChild(tz);
    }
    else if (u.cover) { var im = h("img", "cv"); im.src = u.cover; im.alt = u.title + " cover"; im.loading = "lazy"; c.appendChild(im); }
    else { var lk = h("div", "lock"); lk.appendChild(icon(ICONS.lock)); lk.firstChild.style.color = "#d9a93d"; c.appendChild(lk); }
    c.appendChild(h("h3", "", u.title));
    if (u.note) c.appendChild(h("p", "note", u.note));
    var st = h("div", "st"); st.appendChild(h("span", "", "ACCESS DENIED")); st.appendChild(h("b", "", u.status || "Coming soon"));
    c.appendChild(st);
    var bar = h("div", "bar"); bar.appendChild(h("i")); c.appendChild(bar);
    tilt(c);
    $("vaultGrid").appendChild(c);
  });

  function tilt(el) {
    if (reduce) return;
    el.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = "rotateY(" + (x * 12) + "deg) rotateX(" + (-y * 12) + "deg) translateZ(10px)";
    });
    el.addEventListener("pointerleave", function () { el.style.transform = ""; });
  }

  /* contact */
  var C = S.contact || {};
  var lines = $("lines");
  function lineEl(tag, ic, small, big) {
    var el = h(tag, "line"); el.appendChild(icon(ic));
    var t = h("span"); t.appendChild(h("small", "", small)); t.appendChild(h("span", "enc", big)); el.appendChild(t);
    return el;
  }
  if (C.email && /^[^@\s<>"]+@[^@\s<>"]+\.[a-z]{2,}$/i.test(C.email)) {
    var em = lineEl("button", ICONS.mail, "Email", "[ encrypted ] tap to decrypt");
    em.type = "button";
    em.addEventListener("click", function once() {
      em.removeEventListener("click", once);
      scramble(em.querySelector(".enc"), C.email, function () {
        var a = lineEl("a", ICONS.mail, "Email", C.email); a.href = "mailto:" + C.email;
        em.replaceWith(a);
      });
    });
    lines.appendChild(em);
  }
  var socials = [["instagram", "Instagram"], ["x", "X"], ["facebook", "Facebook"], ["tiktok", "TikTok"], ["youtube", "YouTube"]];
  socials.forEach(function (s) {
    var u = safeUrl(C[s[0]]); if (!u) return;
    var a = lineEl("a", ICONS.link, s[1], u.replace(/^https:\/\/(www\.)?/, "")); a.href = u; a.target = "_blank"; a.rel = "noopener noreferrer";
    lines.appendChild(a);
  });
  if (safeUrl(C.goodreads)) { var g = lineEl("a", ICONS.book, "Goodreads", "Follow the author"); g.href = C.goodreads; g.target = "_blank"; g.rel = "noopener noreferrer"; lines.appendChild(g); }
  /* one card for every book in every shop that sells it */
  views.forEach(function (v) {
    var bk = v.book, K = bk.links || {};
    [["amazon", "Amazon"], ["hoc", "HOC, Pakistan"], ["daastan", "Daastan, Pakistan"]].forEach(function (s) {
      var u = safeUrl(K[s[0]]); if (!u) return;
      var a = lineEl("a", ICONS.cart, s[1], bk.title); a.href = u; a.target = "_blank"; a.rel = "noopener noreferrer";
      $("stores").appendChild(a);
    });
  });

  function scramble(el, finalText, done) {
    var chars = "ABCDEF0123456789#$%&@*", n = 0, max = reduce ? 1 : 22;
    var iv = setInterval(function () {
      n++;
      var out = "";
      for (var i = 0; i < finalText.length; i++) out += i < (n / max) * finalText.length ? finalText[i] : chars[(Math.random() * chars.length) | 0];
      el.textContent = out;
      if (n >= max) { clearInterval(iv); done(); }
    }, 45);
  }

  /* ================= BOOT ================= */
  var boot = $("boot");
  var seen = false;
  try { seen = sessionStorage.getItem("hek-boot") === "1"; } catch (e) {}
  if (S.bootSequence === false || seen || reduce) { boot.classList.add("done"); startHero(); }
  else {
    var log = $("bootLog");
    var steps = [
      ["", "> init secure_session --node PK"], ["", "\n> handshake ............ "], ["g", "OK"],
      ["", "\n> tls 1.3 // aes-256-gcm // forward secrecy ... "], ["g", "ON"],
      ["", "\n> scanning for trackers ... "], ["g", "0 found"],
      ["", "\n> resolving identity ... "], ["r", "REDACTED"],
      ["", "\n> override clearance: reader"], ["", "\n> decrypting file "], ["g", "██████████ 100%"],
      ["g", "\n\n  " + nameUp + "\n"]
    ];
    var k = 0, ended = false;
    var finish = function () {
      if (ended) return; ended = true;
      try { sessionStorage.setItem("hek-boot", "1"); } catch (e) {}
      boot.classList.add("done"); startHero();
    };
    (function next() {
      if (ended) return;
      if (k >= steps.length) { setTimeout(finish, 650); return; }
      var s = steps[k++], sp = h("span", s[0], s[1]); log.appendChild(sp);
      setTimeout(next, s[0] === "" ? 210 : 260);
    })();
    $("bootSkip").addEventListener("click", finish);
    document.addEventListener("keydown", function esc(e) { if (e.key === "Escape") { finish(); document.removeEventListener("keydown", esc); } });
  }

  /* ================= HERO ================= */
  function startHero() {
    var words = (S.tagline || []).join("  "), el = $("typed"), i = 0;
    if (reduce) { el.textContent = words; return; }
    (function type() { if (i <= words.length) { el.textContent = words.slice(0, i++); setTimeout(type, words[i - 1] === " " ? 60 : 85); } })();
  }
  function tick() {
    try { $("clock").textContent = new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Karachi", hour12: false }) + " PKT"; }
    catch (e) { $("clock").textContent = new Date().toLocaleTimeString(); }
  }
  tick(); setInterval(tick, 1000);

  /* ---- 3D signal globe (hand-written, no libraries) ---- */
  (function globe() {
    var cv = $("globe"), ctx = cv.getContext("2d"); if (!ctx) return;
    var W, H, R, dpr, pts = [], arcs = [], rot = 0, tiltX = -0.32, tx = -0.32, ty = 0, visible = true;
    var N = window.innerWidth < 700 ? 340 : 620;
    for (var i = 0; i < N; i++) {
      var y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.39996323;
      pts.push([Math.cos(th) * r, y, Math.sin(th) * r]);
    }
    function rnd() { return pts[(Math.random() * N) | 0]; }
    function slerp(a, b, t) {
      var d = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))), s = Math.sin(d) || 1;
      var k1 = Math.sin((1 - t) * d) / s, k2 = Math.sin(t * d) / s, lift = 1 + Math.sin(t * Math.PI) * 0.18;
      return [(a[0] * k1 + b[0] * k2) * lift, (a[1] * k1 + b[1] * k2) * lift, (a[2] * k1 + b[2] * k2) * lift];
    }
    for (var j = 0; j < 16; j++) arcs.push({ a: rnd(), b: rnd(), t: Math.random(), sp: 0.003 + Math.random() * 0.004 });
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); R = Math.min(W, H) * (W < 700 ? 0.42 : 0.4);
    }
    function proj(p) {
      var c = Math.cos(rot), s = Math.sin(rot), x = p[0] * c - p[2] * s, z = p[0] * s + p[2] * c;
      var cx = Math.cos(tiltX), sx = Math.sin(tiltX), y = p[1] * cx - z * sx; z = p[1] * sx + z * cx;
      var f = 2.6 / (2.6 + z);
      return [W / 2 + x * R * f, H / 2 + y * R * f, z];
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      var g = ctx.createRadialGradient(W / 2, H / 2, R * 0.2, W / 2, H / 2, R * 1.3);
      g.addColorStop(0, "rgba(217,169,61,0.10)"); g.addColorStop(1, "rgba(217,169,61,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(W / 2, H / 2, R * 1.3, 0, 7); ctx.fill();
      for (var i = 0; i < N; i++) {
        var q = proj(pts[i]), a = q[2] < 0 ? 0.85 : 0.16;
        ctx.fillStyle = q[2] < 0 ? "rgba(241,216,154," + a + ")" : "rgba(217,169,61," + a + ")";
        var sz = q[2] < 0 ? 1.6 : 1.1; ctx.fillRect(q[0] - sz / 2, q[1] - sz / 2, sz, sz);
      }
      ctx.strokeStyle = "rgba(217,169,61,0.18)"; ctx.lineWidth = 1;
      [0.0, 0.5, -0.5].forEach(function (lat) {
        ctx.beginPath();
        for (var k = 0; k <= 64; k++) {
          var t = k / 64 * Math.PI * 2, rr = Math.sqrt(1 - lat * lat), q = proj([Math.cos(t) * rr, lat, Math.sin(t) * rr]);
          k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]);
        }
        ctx.stroke();
      });
      arcs.forEach(function (ar) {
        ctx.beginPath();
        var head = ar.t, tail = Math.max(0, head - 0.35);
        for (var k = 0; k <= 24; k++) {
          var q = proj(slerp(ar.a, ar.b, tail + (head - tail) * k / 24));
          k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]);
        }
        ctx.strokeStyle = "rgba(241,216,154,0.38)"; ctx.lineWidth = 1; ctx.stroke();
        var hp = proj(slerp(ar.a, ar.b, head));
        ctx.fillStyle = "#fff1c8"; ctx.beginPath(); ctx.arc(hp[0], hp[1], 2.2, 0, 7); ctx.fill();
        ar.t += ar.sp; if (ar.t > 1.35) { ar.a = rnd(); ar.b = rnd(); ar.t = 0; }
      });
    }
    function loop() {
      if (visible) { rot += 0.0022 + ty * 0.01; tiltX += (tx - tiltX) * 0.05; draw(); }
      requestAnimationFrame(loop);
    }
    size(); window.addEventListener("resize", size);
    window.addEventListener("pointermove", function (e) { ty = (e.clientX / window.innerWidth - 0.5) * 0.6; tx = -0.32 + (e.clientY / window.innerHeight - 0.5) * 0.5; }, { passive: true });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(cv);
    if (reduce) draw(); else loop();
  })();

  /* ---- background code rain ---- */
  (function rain() {
    var cv = $("rain"); if (S.codeRain === false || reduce) { cv.remove(); return; }
    var ctx = cv.getContext("2d"), fs = 15, cols, drops, W, H, last = 0;
    var chars = "01ABCDEF<>/{}#$%&*=+HEKحیدر".split("");
    function size() {
      W = cv.width = window.innerWidth; H = cv.height = window.innerHeight;
      cols = Math.floor(W / fs); drops = []; for (var i = 0; i < cols; i++) drops.push(Math.random() * -50);
    }
    function frame(t) {
      requestAnimationFrame(frame);
      if (t - last < 55 || document.hidden) return; last = t;
      ctx.fillStyle = "rgba(11,9,8,0.18)"; ctx.fillRect(0, 0, W, H);
      ctx.font = fs + "px monospace";
      for (var i = 0; i < cols; i++) {
        var y = drops[i] * fs;
        ctx.fillStyle = Math.random() > 0.96 ? "#fff1c8" : "#d9a93d";
        ctx.fillText(chars[(Math.random() * chars.length) | 0], i * fs, y);
        drops[i] = y > H && Math.random() > 0.975 ? 0 : drops[i] + 1;
      }
    }
    size(); window.addEventListener("resize", size); requestAnimationFrame(frame);
  })();

  /* ================= 3D BOOK ================= */
  views.forEach(function (v) {
    var bk = v.refs.book3d, wrap = v.refs.bookWrap; if (!bk) return;
    bk.classList.add("drag");
    var ry = -28, rx = 4, target = -28, drag = false, sx = 0, start = 0, lastUse = 0, t0 = performance.now(), onScreen = true;
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { onScreen = en[0].isIntersecting; }).observe(wrap);
    var stops = { front: -24, spine: 70, back: 180 };
    var btns = v.root.querySelectorAll("[data-turn]");
    function mark(k) { btns.forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-turn") === k); }); }
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-turn"), want = stops[k];
        var base = Math.round((target - want) / 360) * 360; target = want + base; lastUse = performance.now(); mark(k);
      });
    });
    mark("front");
    wrap.addEventListener("dragstart", function (e) { e.preventDefault(); });
    wrap.addEventListener("pointerdown", function (e) { if (e.button) return; drag = true; sx = e.clientX; start = target; wrap.setPointerCapture(e.pointerId); });
    wrap.addEventListener("pointermove", function (e) { if (!drag) return; target = start + (e.clientX - sx) * 0.6; ry = target; lastUse = performance.now(); });
    function near() {   /* which side is facing the reader now */
      var best = "front", least = 999;
      Object.keys(stops).forEach(function (k) { var d = Math.abs(((target - stops[k]) % 360 + 540) % 360 - 180); if (d < least) { least = d; best = k; } });
      return best;
    }
    function up() { if (!drag) return; drag = false; lastUse = performance.now(); mark(near()); }
    wrap.addEventListener("pointerup", up); wrap.addEventListener("pointercancel", up);
    (function loop(now) {
      if (!onScreen) { requestAnimationFrame(loop); return; }
      var idle = !reduce && !drag && now - lastUse > 3500;
      var sway = idle ? Math.sin((now - t0) / 1400) * 14 : 0;
      ry += (target + sway - ry) * (drag ? 1 : 0.07);
      rx = 4 + (idle ? Math.sin((now - t0) / 2100) * 3 : 0);
      bk.style.transform = "rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
      requestAnimationFrame(loop);
    })(performance.now());
  });

  /* ================= REVEAL + EXCERPT ================= */
  function typeExcerpt(v) {
    if (v.typed) return; v.typed = true;
    var lines = v.book.excerpt || [], el = v.refs.excerpt, full = lines.join("\n"), i = 0;
    if (reduce) { el.textContent = full; return; }
    (function t() { if (i <= full.length) { el.textContent = full.slice(0, i++); setTimeout(t, 38); } })();
  }
  var rv = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); views.forEach(function (v) { if (v.root === e.target) typeExcerpt(v); }); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    rv.forEach(function (el) { io.observe(el); });
  } else { rv.forEach(function (el) { el.classList.add("in"); }); views.forEach(typeExcerpt); }

  /* ================= TERMINAL ================= */
  (function shell() {
    var out = $("tout"), form = $("tform"), inp = $("tin"), hist = [], hi = 0;
    function print(text, cls) {
      var row = h("div", cls || "");
      String(text).split(/(https:\/\/\S+)/).forEach(function (bit) { row.appendChild(safeUrl(bit) ? extLink(bit, "", bit) : document.createTextNode(bit)); });
      out.appendChild(row); out.scrollTop = out.scrollHeight; }
    var up = (S.upcoming || []).map(function (u) { return "  [sealed] " + u.title; }).join("\n");
    var cmds = {
      help: function () { print("commands:\n  whoami     who runs this node\n  book       the published novels\n  buy        where to get it\n  vault      upcoming files\n  skills     verified capabilities\n  contact    open a line\n  date       local time at node\n  clear      wipe the screen", "g"); },
      whoami: function () { print((S.bio || []).join(" ")); },
      book: function () { print(views.map(function (v) { return v.book.title + "\n" + (v.book.tagline || "") + "\n\n" + (v.book.blurb || [])[0]; }).join("\n\n---\n\n"), "g"); },
      buy: function () {
        print(views.map(function (v) {
          var K = v.book.links || {};
          return v.book.title + (K.amazon ? "\nAmazon:    " + K.amazon : "") + (K.hoc ? "\nPakistan:  " + K.hoc : "") + (K.daastan ? "\nDaastan:   " + K.daastan : "") + (K.goodreads ? "\nGoodreads: " + K.goodreads : "");
        }).join("\n\n"));
      },
      vault: function () { print(up || "  vault empty"); print("access denied. release pending.", "r"); },
      skills: function () { print((S.skills || []).map(function (s) { return "  ✓ " + s; }).join("\n")); },
      contact: function () { location.hash = "contact"; print("routing you to a secure line..."); },
      date: function () { print($("clock").textContent); },
      ls: function () { print("dossier.txt  when_love_meets_duty.epub  goodbye_canvas.epub  vault/  secrets.txt"); },
      cat: function (a) {
        if (a === "secrets.txt") print("permission denied. nice try though.", "r");
        else if (a === "dossier.txt") { location.hash = "dossier"; print("opening dossier..."); }
        else print("cat: " + (a || "") + ": no such file", "r");
      },
      sudo: function () { print("guest is not in the sudoers file. this incident will be reported.", "r"); },
      hack: function () { print("you're on a static site. there's no server to hack. that's the point.", "g"); },
      exit: function () { print("there is no exit. only the next chapter."); },
      clear: function () { out.textContent = ""; }
    };
    print("Connected to karrar node. Last login: never.");
    print("Type 'help' to list commands.", "g");
    form.addEventListener("submit", function (e) { e.preventDefault(); var raw = inp.value.trim().slice(0, 60); inp.value = ""; if (raw) run(raw); });
    [["whoami", "who runs this node"], ["book", "the novels"], ["buy", "where to get them"], ["vault", "sealed files"], ["skills", "verified"], ["date", "local time"], ["clear", "wipe the screen"]].forEach(function (q) {
      var b = h("button"); b.type = "button"; b.appendChild(h("b", "", q[0])); b.appendChild(h("span", "", q[1]));
      b.addEventListener("click", function () { run(q[0]); }); $("quick").appendChild(b);
    });
    function run(raw) {
      hist.push(raw); hi = hist.length;
      print("guest@karrar:~$ " + raw, "u");
      var parts = raw.toLowerCase().split(/\s+/), fn = cmds[parts[0]];
      if (fn) fn(parts[1]); else print(parts[0] + ": command not found. try 'help'", "r");
    }
    inp.addEventListener("keydown", function (e) {
      if (e.key === "ArrowUp" && hi > 0) { inp.value = hist[--hi]; e.preventDefault(); }
      if (e.key === "ArrowDown") { hi = Math.min(hist.length, hi + 1); inp.value = hist[hi] || ""; e.preventDefault(); }
    });
    $("term").addEventListener("click", function (e) { if (e.target === out || e.target.closest(".tbar")) inp.focus({ preventScroll: true }); });
  })();
})();
