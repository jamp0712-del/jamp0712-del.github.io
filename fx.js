/* FX 레이어 (fx.css 짝). 콘텐츠를 그린 뒤 FX.init() 한 번 호출.
   인트로(메인 첫 방문) · 페이지 전환 커튼 · 빛 커서 · 큰 이름 글자 빛 · 헤드라인 단어 리빌 · 이미지 리빌/패럴랙스
   · 숫자 카운트업 · 마퀴 기울기 · 마그넷 · 목록 미리보기 · 서울 시계 · 마지막 대형 이름 */
(() => {
  const H = document.documentElement, B = document.body;
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FINE = matchMedia("(pointer: fine)").matches;
  const HOME = B.classList.contains("home");
  const CALM = true; // 절제 모드: 인트로·커튼·커서·글자 빛·그레인·대형 이름·마그넷 끔 (2026-12-04 "촌티" 피드백)
  const ss = (k, v) => { try { return v === undefined ? sessionStorage.getItem(k) : (v === null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v)); } catch (e) { return null; } };
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const el = (tag, cls, html = "") => { const n = document.createElement(tag); n.className = cls; n.innerHTML = html; return n; };
  const P = window.PROJECTS || [], pad2 = n => String(n).padStart(2, "0");

  /* ---------- 렌더 전에 바로 까는 레이어 ---------- */
  const cut = el("div", "fx-cut", `<div class="fx-cut-in"><span class="fx-cut-k"></span><b class="fx-cut-t"></b></div>`);
  B.appendChild(cut);
  const setCut = (k, t) => { cut.querySelector(".fx-cut-k").textContent = k; cut.querySelector(".fx-cut-t").textContent = t; };
  const arriving = H.classList.contains("fx-arrive");
  if (arriving) {
    try { const l = JSON.parse(ss("fxNav") || "{}"); setCut(l.k || "", l.t || ""); } catch (e) {}
    cut.classList.add("on", "still");
  }
  ss("fxNav", null);

  let introDone = Promise.resolve();
  if (!CALM && H.classList.contains("fx-intro")) {
    const words = ["Sketch", "Part", "Mockup", "Image", "Light"];
    const ov = el("div", "fx-in", `
      <div class="t"><span>Hojun Yu</span><span>Lighting &amp; Product Design</span><span>Seoul, KR</span></div><div></div>
      <div class="b"><div class="w"><span>${words[0]}</span></div><div class="n"><span>000</span><sup>%</sup></div></div><div class="bar"></div>`);
    B.appendChild(ov);
    const num = ov.querySelector(".n span"), w = ov.querySelector(".w");
    introDone = new Promise(res => {
      const T = 1900, t0 = performance.now(); let wi = 0;
      const step = now => {
        const k = clamp((now - t0) / T, 0, 1), e = 1 - Math.pow(1 - k, 3), v = Math.round(e * 100);
        num.textContent = String(v).padStart(3, "0");
        ov.style.setProperty("--p", v); ov.style.setProperty("--g", (e * e).toFixed(3));
        const nw = Math.min(words.length - 1, Math.floor(k * words.length));
        if (nw !== wi) { wi = nw; w.innerHTML = `<span>${words[wi]}${wi === words.length - 1 ? "<i>.</i>" : ""}</span>`; }
        if (k < 1) return requestAnimationFrame(step);
        setTimeout(() => { ov.classList.add("done"); ss("fxIntro", "1"); setTimeout(res, 380); setTimeout(() => ov.remove(), 1200); }, 260);
      };
      requestAnimationFrame(step);
      ov.addEventListener("click", () => { ov.classList.add("done"); ss("fxIntro", "1"); res(); setTimeout(() => ov.remove(), 1200); }, { once: true });
    });
  }
  H.classList.remove("fx-intro", "fx-arrive");

  /* ---------- 페이지 전환: 목적지 이름이 적힌 커튼 ---------- */
  const labelFor = href => {
    const m = href.match(/[?&]p=([^&#]+)/);
    if (m) { const i = P.findIndex(p => p.slug === m[1]); if (i >= 0) return { k: `(${pad2(i + 1)}/${pad2(P.length)}) ${P[i].category}${P[i].study ? " · Study" : ""}`, t: P[i].title }; }
    return { k: "(Index) Portfolio 2025 — 2026", t: "Hojun Yu" };
  };
  addEventListener("click", e => {
    if (CALM || RM || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest("a");
    if (!a || a.target) return;
    const href = a.getAttribute("href") || "";
    if (!/\.html/.test(href) || href.includes("#")) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const l = labelFor(href); setCut(l.k, l.t); ss("fxNav", JSON.stringify(l));
    cut.classList.remove("still", "leave"); void cut.offsetWidth; cut.classList.add("on");
    setTimeout(() => (location.href = href), 820);
  }, true);
  addEventListener("pageshow", e => { if (e.persisted) { cut.classList.add("still"); cut.classList.remove("on", "leave"); } });

  /* ---------- 글자 나누기 ---------- */
  const splitChars = n => {
    let i = 0;
    const walk = node => [...node.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        if (!c.textContent.trim()) return;
        const f = document.createDocumentFragment();
        for (const ch of c.textContent) {
          if (ch === " ") { f.appendChild(document.createTextNode(" ")); continue; }
          const s = el("x-c", "fx-ch"); s.style.setProperty("--i", i++); s.textContent = ch; f.appendChild(s);
        }
        const t = el("x-t", "fx-t"); t.appendChild(f); c.replaceWith(t); // flex 줄 안에서도 한 덩어리로
      } else if (c.nodeType === 1 && !c.classList.contains("chip")) walk(c);
    });
    walk(n); n.classList.add("fx-name");
  };
  const splitWords = n => {
    let i = 0;
    const walk = node => [...node.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const parts = c.textContent.split(/(\s+)/), f = document.createDocumentFragment();
        parts.forEach(t => {
          if (!t) return;
          if (/^\s+$/.test(t)) { f.appendChild(document.createTextNode(t)); return; }
          const w = el("x-w", "fx-w"), s = el("x-i", ""); s.style.setProperty("--i", i++); s.textContent = t; w.appendChild(s); f.appendChild(w);
        });
        c.replaceWith(f);
      } else if (c.nodeType === 1) walk(c);
    });
    walk(n); n.classList.add("fx-split");
  };

  /* ---------- 공용 관찰자 ---------- */
  const pending = new Set();
  const fire = t => { if (!pending.has(t)) return; pending.delete(t); t.classList.add("fx-on"); t.dispatchEvent(new Event("fxon")); };
  const IO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { IO.unobserve(e.target); fire(e.target); } }), { rootMargin: "0px 0px -9% 0px" });
  const io = { observe: t => { pending.add(t); IO.observe(t); }, unobserve: t => IO.unobserve(t) };
  let chk = 0; // 백그라운드 탭 등에서 관찰자가 늦을 때를 위한 보조 확인
  const checkPending = () => { if (++chk % 12) return; pending.forEach(t => { const r = t.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight * .91 && (r.width || r.height)) { IO.unobserve(t); fire(t); } }); };
  const vis = new Set();
  const vio = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)), { rootMargin: "25% 0px" });

  /* ---------- 큰 이름의 빛 ---------- */
  const names = [];
  const light = n => {
    const letters = [...n.querySelectorAll(".fx-ch")];
    const o = { n, tx: -9999, ty: -9999, x: -9999, y: -9999, on: false, sweep: 0 };
    o.measure = () => { const R = n.getBoundingClientRect(); letters.forEach(l => { const r = l.getBoundingClientRect(); l.style.setProperty("--ox", (r.left - R.left).toFixed(1) + "px"); l.style.setProperty("--oy", (r.top - R.top).toFixed(1) + "px"); }); };
    o.set = (x, y) => { n.style.setProperty("--mx", x.toFixed(1) + "px"); n.style.setProperty("--my", y.toFixed(1) + "px"); };
    o.doSweep = (delay = 0) => setTimeout(() => {
      if (o.on) return; o.measure();
      const R = n.getBoundingClientRect(), t0 = performance.now(), T = 2100;
      o.sweep = 1;
      const st = now => {
        if (o.on) { o.sweep = 0; return; }
        const k = clamp((now - t0) / T, 0, 1), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        o.set(-R.width * .25 + e * R.width * 1.5, R.height * (.62 - .24 * Math.sin(k * Math.PI)));
        if (k < 1) requestAnimationFrame(st); else { o.sweep = 0; o.set(-9999, -9999); }
      };
      requestAnimationFrame(st);
    }, delay);
    if (FINE) {
      const zone = n.closest(".gx") || n;
      zone.addEventListener("pointerenter", () => { o.measure(); o.on = true; });
      zone.addEventListener("pointermove", e => { const R = n.getBoundingClientRect(); o.tx = e.clientX - R.left; o.ty = e.clientY - R.top; if (o.x < -5000) { o.x = o.tx; o.y = o.ty; } o.on = true; });
      zone.addEventListener("pointerleave", () => { o.on = false; o.x = o.y = o.tx = o.ty = -9999; o.set(-9999, -9999); });
    }
    names.push(o); return o;
  };

  /* ---------- 커서 ---------- */
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, gx = mx, gy = my, px = mx, py = my;
  let dot, ring, ringLab, glow, pre, preImg;
  const setupCursor = () => {
    dot = el("div", "fx-dot hide"); ring = el("div", "fx-ring hide", "<b></b>"); ringLab = ring.querySelector("b");
    glow = el("div", "fx-glow"); pre = el("div", "fx-pre", "<img alt=''>"); preImg = pre.querySelector("img");
    B.append(glow, pre, ring, dot);
    addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX; my = e.clientY;
      if (!H.classList.contains("fx-cur")) { H.classList.add("fx-cur"); rx = gx = px = mx; ry = gy = py = my; dot.classList.remove("hide"); ring.classList.remove("hide"); }
    }, { passive: true });
    document.addEventListener("pointerleave", () => { dot.classList.add("hide"); ring.classList.add("hide"); });
    document.addEventListener("pointerenter", () => { dot.classList.remove("hide"); ring.classList.remove("hide"); });
    const covers = {}; P.forEach(p => { covers[p.slug] = "img/" + p.cover; });
    document.addEventListener("pointerover", e => {
      const t = e.target; if (!t.closest) return;
      let st = "", lab = "";
      if (t.closest(".lb")) st = "";
      else if (t.closest(".pj, .sx-s")) { st = "view"; lab = "View ↗"; }
      else if (t.closest(".fx-name")) st = "light";
      else if (t.closest(".nx-g")) { st = "view"; lab = "Next →"; }
      else if (!HOME && t.closest("#app .ph:not(.no-lb)") && !t.closest(".gx")) { st = "view"; lab = "Zoom +"; }
      else if (t.closest("a, button")) st = "link";
      ring.className = "fx-ring " + st; ringLab.textContent = lab;
      const ia = t.closest(".gx-idx a");
      if (ia) { const m = (ia.getAttribute("href") || "").match(/p=([^&]+)/); if (m && covers[m[1]]) { if (!preImg.src.endsWith(covers[m[1]])) preImg.src = covers[m[1]]; pre.classList.add("on"); } }
      else pre.classList.remove("on");
    });
    Object.values(covers).forEach(s => { const i = new Image(); i.src = s; });
  };

  /* ---------- 숫자 카운트업 ---------- */
  const countUp = b => {
    const tn = [...b.childNodes].find(c => c.nodeType === 3 && c.textContent.trim());
    if (!tn || !/^\d+$/.test(tn.textContent.trim())) return;
    const end = +tn.textContent.trim(), w = tn.textContent.trim().length;
    b.classList.add("fx-num"); tn.textContent = "0".padStart(w, "0");
    b.addEventListener("fxon", () => {
      const t0 = performance.now(), T = 1500 + end * 4;
      const st = now => { const k = clamp((now - t0) / Math.min(T, 2200), 0, 1), e = 1 - Math.pow(1 - k, 4); tn.textContent = String(Math.round(e * end)); if (k < 1) requestAnimationFrame(st); };
      requestAnimationFrame(st);
    }, { once: true });
    io.observe(b);
  };

  /* ---------- 서울 시계 ---------- */
  const clocks = [];
  const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Seoul", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
  const tickClock = () => { const s = fmt.format(new Date()); clocks.forEach(c => (c.textContent = s)); };

  /* ---------- 마지막 대형 이름 ---------- */
  let endBig = null;
  const fitEnd = () => {
    if (!endBig) return;
    endBig.style.fontSize = "100px";
    const w = endBig.getBoundingClientRect().width, cs = getComputedStyle(endBig.parentElement);
    const W = endBig.parentElement.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    endBig.style.fontSize = (100 * W / w * .99).toFixed(2) + "px";
  };

  /* ---------- 매 프레임 ---------- */
  let sy = scrollY, vel = 0, sk = 0, prog, mq;
  const loop = () => {
    const y = scrollY; vel = lerp(vel, y - sy, .18); sy = y;
    const max = H.scrollHeight - innerHeight;
    if (prog) prog.style.transform = `scaleX(${max > 0 ? clamp(y / max, 0, 1).toFixed(4) : 0})`;
    if (mq && !RM) { sk = lerp(sk, clamp(vel * .06, -2.2, 2.2), .12); mq.style.setProperty("--sk", sk.toFixed(3) + "deg"); }
    if (!RM) vis.forEach(n => {
      const r = n.getBoundingClientRect(), p = (r.top + r.height / 2 - innerHeight / 2) / (innerHeight / 2 + r.height / 2);
      n.style.setProperty("--py", (-clamp(p, -1.2, 1.2) * r.height * .05).toFixed(1) + "px");
    });
    if (ring) {
      dot.style.translate = `${mx}px ${my}px`;
      rx = lerp(rx, mx, .2); ry = lerp(ry, my, .2); ring.style.translate = `${rx.toFixed(1)}px ${ry.toFixed(1)}px`;
      gx = lerp(gx, mx, .07); gy = lerp(gy, my, .07); glow.style.translate = `${gx.toFixed(1)}px ${gy.toFixed(1)}px`;
      px = lerp(px, mx, .14); py = lerp(py, my, .14); pre.style.translate = `${px.toFixed(1)}px ${py.toFixed(1)}px`;
    }
    names.forEach(o => { if (!o.on || o.sweep) return; o.x = lerp(o.x, o.tx, .2); o.y = lerp(o.y, o.ty, .2); o.set(o.x, o.y); });
    if (endBig) { const r = endBig.getBoundingClientRect(); endBig.style.setProperty("--f", (clamp((innerHeight - r.top) / (innerHeight * .55), 0, 1) * 100).toFixed(1) + "%"); }
    checkPending();
    requestAnimationFrame(loop);
  };

  /* ---------- 시작 ---------- */
  window.FX = {
    init() {
      if (!CALM) B.appendChild(el("div", "fx-grain"));
      prog = el("div", "fx-prog"); B.appendChild(prog);
      mq = document.querySelector(".gx-mq");

      // 큰 이름 (히어로 · 다음 프로젝트)
      const heroes = [];
      if (!CALM) document.querySelectorAll(".gx-name").forEach(n => {
        splitChars(n); const o = light(n);
        if (n.closest(".nx-g")) { n.addEventListener("fxon", () => o.doSweep(900), { once: true }); io.observe(n); }
        else heroes.push(o);
      });
      // 헤드라인 단어
      if (!CALM) document.querySelectorAll(".say h2, .contact2 h2, .mk-h").forEach(h => { splitWords(h); io.observe(h); });
      // 이미지
      if (!CALM) document.querySelectorAll(".pj .ph, section.flush .ph, .dir2 .ph").forEach(ph => { if (ph.classList.contains("no-lb")) return; ph.classList.add("fx-img"); io.observe(ph); vio.observe(ph); });
      // 숫자
      if (!CALM) document.querySelectorAll(".xp-stats b, .ln-stats b").forEach(countUp);
      // 헤더 메뉴: 글자 롤 + 마그넷
      if (!CALM) document.querySelectorAll(".hd nav a").forEach(a => { const t = a.textContent; a.innerHTML = `<span class="fx-roll"><span>${t}</span><span aria-hidden="true">${t}</span></span>`; });
      // 시계: 메인 히어로의 Seoul, KR 옆
      if (HOME) document.querySelectorAll(".gx-top span").forEach(s => { if (s.innerHTML.includes("Seoul, KR")) { s.innerHTML = s.innerHTML.replace("Seoul, KR", `Seoul, KR <i class="fx-clock"></i>`); } });
      // 메인 마지막: 대형 이름 + 시계 줄
      const ft = document.querySelector(".ft");
      if (!CALM && HOME && ft) {
        const end = el("section", "fx-end", `
          <b class="fx-end-big" aria-hidden="true">Hojun Yu<i>.</i></b>
          <div class="fx-end-row"><span><i class="fx-live"></i>Seoul, KR · <i class="fx-clock"></i> KST</span><span>Lighting · Product · Mockup · Rendering</span><span><a class="fx-top ul" href="#">Back to top ↑</a></span></div>`);
        ft.before(end); endBig = end.querySelector(".fx-end-big");
        end.querySelector(".fx-top").addEventListener("click", e => { e.preventDefault(); scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" }); });
        fitEnd(); if (document.fonts) document.fonts.ready.then(fitEnd);
        let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(fitEnd, 120); });
      }
      document.querySelectorAll(".fx-clock").forEach(c => clocks.push(c)); tickClock(); setInterval(tickClock, 1000);
      // 마그넷
      if (!CALM && FINE) document.querySelectorAll(".contact2 .mail, .hd nav a, .fx-top, .ft a").forEach(a => {
        a.classList.add("fx-mag");
        a.addEventListener("pointermove", e => { const r = a.getBoundingClientRect(); a.style.translate = `${((e.clientX - r.left - r.width / 2) * .28).toFixed(1)}px ${((e.clientY - r.top - r.height / 2) * .38).toFixed(1)}px`; });
        a.addEventListener("pointerleave", () => (a.style.translate = "0px 0px"));
      });
      if (!CALM && FINE && !RM) setupCursor();

      // 히어로 등장: 인트로가 끝난 뒤, 또는 커튼이 걷힌 뒤
      const go = () => heroes.forEach(o => { o.n.classList.add("fx-on"); o.doSweep(1250); });
      if (arriving) {
        requestAnimationFrame(() => requestAnimationFrame(() => {
          cut.classList.remove("still"); void cut.offsetWidth; cut.classList.add("leave");
          setTimeout(go, 260);
          setTimeout(() => { cut.classList.add("still"); cut.classList.remove("on", "leave"); }, 1000);
        }));
      } else introDone.then(() => setTimeout(go, 60));

      if (RM) document.querySelectorAll(".fx-name, .fx-split, .fx-img").forEach(n => n.classList.add("fx-on"));
      requestAnimationFrame(loop);
    }
  };
})();
