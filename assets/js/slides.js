// 공통 슬라이드 전환과 애니메이션 | 연결: index.html, study/figma/orientation/, study/ai/music/, plugin/text_layer_selector/
// GSAP 스크립트가 각 HTML에서 먼저 로드되어야 합니다.
(() => {
  // 슬라이드와 화면 이동 컨트롤을 찾아 초기화합니다.
  const slides = [...document.querySelectorAll(".slide")];
  slides.forEach((slide) => {
    const content = slide.querySelector(":scope > .in");
    const header = content?.querySelector(":scope > .slide-header");
    const note = content?.querySelector(":scope > .note.compact");
    if (header && note) {
      const body = [...content.children].filter((child) => child !== header && child !== note);
      if (body.length) {
        let region = body.find((child) => child.classList.contains("slide-scroll-body"));
        if (!region) {
          region = document.createElement("div");
          region.className = "slide-scroll-body slide-body-content";
          body[0].before(region);
          body.forEach((child) => region.append(child));
        } else {
          region.classList.add("slide-body-content");
          body.filter((child) => child !== region).forEach((child) => region.append(child));
        }
      }
    }
    const regions = content?.querySelectorAll(":scope > :is(.g, .two, .sched, .road, .ba, .phones, .chips), :scope > :not(.g) > .workflow-grid");
    regions?.forEach((region) => {
      if (!region.closest(".slide-scroll-body")) region.classList.add("slide-scroll-body");
    });
  });
  const nav = document.querySelector(".nav"),
    pg = document.querySelector(".pg"),
    bar = document.querySelector(".bar");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const storageKey = `your4time:slide:${location.pathname}`;
  const hashIndex = () => {
    const token = decodeURIComponent(location.hash.slice(1));
    if (!token) return -1;
    const byId = slides.findIndex((slide) => slide.id === token);
    if (byId >= 0) return byId;
    const match = token.match(/^slide-(\d+)$/i);
    if (!match) return -1;
    const index = Number(match[1]) - 1;
    return index >= 0 && index < slides.length ? index : -1;
  };
  const restoredIndex = () => {
    const fromHash = hashIndex();
    if (fromHash >= 0) return fromHash;
    try {
      const saved = Number.parseInt(localStorage.getItem(storageKey), 10);
      return Number.isInteger(saved) && saved >= 0 && saved < slides.length ? saved : 0;
    } catch {
      return 0;
    }
  };
  let cur = restoredIndex(),
    busy = false;

  slides.forEach((_, i) => {
    const d = document.createElement("i");
    d.tabIndex = 0;
    d.setAttribute("aria-label", `${i + 1}번 슬라이드`);
    d.onclick = () => go(i);
    d.onkeydown = (e) => e.key === "Enter" && go(i);
    nav.append(d);
  });
  const dots = [...nav.children];

  const parts = (s) =>
    s.querySelectorAll(
      ".in > *:not(.slide-header):not(.g):not(.sched):not(.road):not(.ba):not(.phones):not(.two), .in > .slide-header > *, .g > *, .sched > *, .road > *, .ba > *, .phones > *, .two > *",
    );

  // 현재 위치에 맞춰 진행 표시와 이동 버튼을 갱신합니다.
  function ui() {
    dots.forEach((d, i) => d.classList.toggle("on", i === cur));
    document.querySelector(".ab.p").style.visibility = cur ? "visible" : "hidden";
    document.querySelector(".ab.n").style.visibility = cur < slides.length - 1 ? "visible" : "hidden";
    pg.textContent = `${String(cur + 1).padStart(2, "0")}/${String(slides.length).padStart(2, "0")}`;
    document.querySelector(".ft").style.display = cur === 0 ? "none" : "";
    if (typeof gsap !== "undefined") {
      gsap.to(bar, { scaleX: (cur + 1) / slides.length, duration: reduce ? 0 : 0.6, ease: "power3.out" });
    } else if (bar) {
      bar.style.transform = `scaleX(${(cur + 1) / slides.length})`;
    }
    try {
      localStorage.setItem(storageKey, String(cur));
    } catch {
      // 저장이 차단된 환경에서도 슬라이드 전환은 계속 작동합니다.
    }
    try {
      const url = new URL(location.href);
      url.hash = slides[cur].id || `slide-${cur + 1}`;
      history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
    } catch {
      // file:// 등 히스토리 수정이 제한된 환경에서는 주소 갱신을 건너뜁니다.
    }
  }

  // 새 슬라이드 제목과 콘텐츠의 진입 애니메이션을 실행합니다.
  function enter(s, dir) {
    if (reduce || typeof gsap === "undefined") return;
    const p = [...parts(s)];
    const big = s.querySelector("h1");
    // Measure before transforms can temporarily extend the scrollable area.
    const fittingAreas = [...s.querySelectorAll(":scope > .in, .slide-scroll-body")].filter((area) => area.scrollHeight <= area.clientHeight);
    fittingAreas.forEach((area) => area.classList.add("scroll-fits"));
    const restoreOverflow = () => fittingAreas.forEach((area) => area.classList.remove("scroll-fits"));
    const tl = gsap.timeline({ onComplete: restoreOverflow, onInterrupt: restoreOverflow });
    if (big) {
      // 제목 줄 애니메이션용 마스크를 한 번만 생성합니다.
      if (!big.dataset.split) {
        big.dataset.split = 1;
        big.innerHTML = big.innerHTML
          .split("<br>")
          .map((l) => `<span class="h1-line-mask"><span class="ln1">${l}</span></span>`)
          .join("");
      }
      const eb = s.querySelector(".eb");
      if (eb) tl.from(eb, { opacity: 0, y: 12, duration: 0.5 });
      tl.from(big.querySelectorAll(".ln1"), { yPercent: 110, duration: 0.9, stagger: 0.12, ease: "expo.out" }, eb ? "-=.2" : 0).from(
        p.filter((e) => e !== eb && e !== big),
        { opacity: 0, y: 18, duration: 0.6, stagger: 0.1, ease: "power3.out" },
        "-=.4",
      );
    } else {
      tl.from(p, { opacity: 0, x: 28 * dir, duration: 0.55, stagger: 0.06, ease: "power3.out" });
    }
  }

  // 지정한 슬라이드로 전환하고 상태를 동기화합니다.
  function go(n) {
    if (busy || n === cur || n < 0 || n >= slides.length) return;
    busy = true;
    const dir = n > cur ? 1 : -1,
      out = slides[cur],
      inn = slides[n];
    const done = () => {
      out.classList.remove("on");
      if (typeof gsap !== "undefined") gsap.set(out, { clearProps: "all" });
      inn.classList.add("on");
      cur = n;
      ui();
      enter(inn, dir);
      if (typeof gsap !== "undefined") {
        gsap.delayedCall(reduce ? 0 : 0.5, () => (busy = false));
      } else {
        busy = false;
      }
    };
    reduce || typeof gsap === "undefined" ? done() : gsap.to(out, { opacity: 0, x: -30 * dir, duration: 0.3, ease: "power2.in", onComplete: done });
  }

  // 첫 페이지의 모임 바로가기 버튼을 목적 슬라이드와 연결합니다.
  document.querySelectorAll(".slide-shortcuts [data-slide-index]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      go(Number(link.dataset.slideIndex));
    });
  });

  // 키보드, 휠, 터치 입력으로 슬라이드를 이동합니다.
  function insideVerticalScroll(target) {
    const active = slides[cur];
    if (!(target instanceof Element) || !active.contains(target)) return false;
    for (let element = target; element; element = element.parentElement) {
      if (element.scrollHeight > element.clientHeight + 1 && /^(auto|scroll)$/.test(getComputedStyle(element).overflowY)) return true;
      if (element === active) break;
    }
    return false;
  }

  addEventListener("keydown", (e) => {
    if (e.defaultPrevented || (e.target instanceof Element && e.target.closest("button, a, input, select, textarea, [contenteditable]"))) return;
    if (["PageUp", "PageDown", " ", "Home", "End"].includes(e.key) && insideVerticalScroll(e.target)) return;
    if (["ArrowRight", "PageDown", " "].includes(e.key)) {
      e.preventDefault();
      go(cur + 1);
    }
    if (["ArrowLeft", "PageUp"].includes(e.key)) {
      e.preventDefault();
      go(cur - 1);
    }
    if (e.key === "Home") go(0);
    if (e.key === "End") go(slides.length - 1);
  });
  let wl = 0;
  addEventListener(
    "wheel",
    (e) => {
      if (innerWidth <= 980 || e.ctrlKey || Math.abs(e.deltaY) < 30 || Date.now() - wl < 900 || insideVerticalScroll(e.target)) return;
      wl = Date.now();
      go(cur + (e.deltaY > 0 ? 1 : -1));
    },
    { passive: true },
  );
  let touchStart;
  addEventListener(
    "touchstart",
    (e) => {
      touchStart = e.touches.length === 1 ? e.touches[0] : null;
    },
    { passive: true },
  );
  addEventListener("touchend", (e) => {
    if (!touchStart) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStart.clientX;
    const dy = touch.clientY - touchStart.clientY;
    touchStart = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) go(cur + (dx < 0 ? 1 : -1));
  });
  document.querySelector(".ab.p").onclick = () => go(cur - 1);
  document.querySelector(".ab.n").onclick = () => go(cur + 1);

  slides.forEach((slide, i) => slide.classList.toggle("on", i === cur));
  ui();
  enter(slides[cur], 1);
})();
