/* 업그레이드 레이어: 제품 쇼케이스(크로스페이드), 대형 링크 목록, 메가 푸터
   참고 사이트에서 가져온 건 분위기와 구성 아이디어뿐이고, 코드와 이미지는 전부 새로 만든 것 */
(() => {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const chev = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 4.5 16 12l-7.5 7.5"/></svg>`;
  const UP = {};

  // 메인: 제품 한 개씩 크게 보여주는 쇼케이스
  UP.showcase = list => `
    <section class="sx" aria-label="Selected products">
      <div class="sx-stage">${list.map((p, i) => `
        <a class="sx-s${i ? "" : " on"}" href="project.html?p=${p.slug}" ${i ? 'tabindex="-1" aria-hidden="true"' : ""}>
          <img src="img/${p.scene || p.cover}" alt="${esc(p.title)}" fetchpriority="${i ? "low" : "high"}"${p.focus ? ` style="object-position:${p.focus}"` : ""}>
          <span class="sx-cap"><b>${esc(p.title)}</b><em>${esc(p.category)} · ${esc(p.year)}</em></span>
        </a>`).join("")}
      </div>
      <button class="sx-ar prev" type="button" aria-label="Previous product">${chev}</button>
      <button class="sx-ar next" type="button" aria-label="Next product">${chev}</button>
      <div class="sx-bar">
        <span class="sx-n"><b>01</b> / ${pad(list.length)}</span>
        <ol class="sx-ticks">${list.map((p, i) => `<li><button type="button" data-i="${i}" aria-label="${esc(p.title)}"><i></i></button></li>`).join("")}</ol>
      </div>
    </section>`;

  // 대형 링크 목록
  UP.bigList = rows => `<ul class="bl">${rows.map(([href, en, kr]) => `
    <li><a href="${href}"><span class="bl-t">${esc(en)}</span>${kr ? `<span class="bl-k">${esc(kr)}</span>` : ""}${chev}</a></li>`).join("")}</ul>`;

  // 메가 푸터 (.ft 바로 위)
  UP.foot = () => {
    const ft = document.querySelector(".ft"); if (!ft) return;
    const home = document.body.classList.contains("home"), H = home ? "" : "index.html";
    const S = window.SITE, P = window.PROJECTS || [];
    ft.insertAdjacentHTML("beforebegin", `
      <section class="mf">
        <div class="mf-a">
          <p><b>${esc(cap(S.name))}</b><br><span>${esc(S.role)}, Seoul</span></p>
          ${home ? "" : `<a class="mf-btn" href="mailto:${esc(S.email)}">Write to me <i>→</i></a>`}
        </div>
        ${home ? "" : `<div><h4>Work</h4><ul>${P.map(p => `<li><a href="project.html?p=${p.slug}">${esc(p.title)}</a></li>`).join("")}</ul></div>`}
        <div><h4>Index</h4><ul>
          <li><a href="${H}#work">Work</a></li><li><a href="${H}#info">Info</a></li><li><a href="${H}#experience">Experience</a></li></ul></div>
        <div><h4>Contact</h4><ul>
          <li><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></li><li><span>Seoul, KR</span></li></ul></div>
      </section>`);
  };

  // 쇼케이스 동작
  UP.init = () => {
    const sx = document.querySelector(".sx"); if (!sx) return;
    const ss = [...sx.querySelectorAll(".sx-s")], tk = [...sx.querySelectorAll(".sx-ticks button")], n = sx.querySelector(".sx-n b");
    const DUR = 5200; let cur = 0, tmr = 0, paused = false, seen = false;
    const go = i => {
      cur = (i + ss.length) % ss.length;
      ss.forEach((s, k) => { const on = k === cur; s.classList.toggle("on", on); s.toggleAttribute("aria-hidden", !on); on ? s.removeAttribute("tabindex") : s.setAttribute("tabindex", "-1"); });
      tk.forEach((b, k) => { b.classList.toggle("on", k === cur); b.classList.toggle("done", k < cur); });
      n.textContent = pad(cur + 1);
      // 진행 바 애니메이션 재시작
      const bar = tk[cur].querySelector("i"); bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = "";
      arm();
    };
    const arm = () => { clearTimeout(tmr); if (!RM && !paused && seen) tmr = setTimeout(() => go(cur + 1), DUR); };
    sx.style.setProperty("--dur", DUR + "ms");
    sx.querySelector(".prev").addEventListener("click", () => go(cur - 1));
    sx.querySelector(".next").addEventListener("click", () => go(cur + 1));
    tk.forEach((b, k) => b.addEventListener("click", () => go(k)));
    const pause = v => { paused = v; sx.classList.toggle("paused", v); v ? clearTimeout(tmr) : arm(); };
    sx.addEventListener("pointerenter", () => pause(true)); sx.addEventListener("pointerleave", () => pause(false));
    sx.addEventListener("focusin", () => pause(true)); sx.addEventListener("focusout", () => pause(false));
    // 터치 스와이프
    let x0 = null;
    sx.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    sx.addEventListener("touchend", e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1)); x0 = null; });
    // 화면에 보일 때만 자동 재생
    new IntersectionObserver(es => es.forEach(e => { seen = e.isIntersecting; sx.classList.toggle("live", seen); seen ? arm() : clearTimeout(tmr); }), { threshold: .35 }).observe(sx);
    go(0);
  };

  window.UP = UP;
})();
