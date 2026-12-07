// 공통 슬라이드 전환과 애니메이션 | 연결: index.html, study/figma/orientation.html, study/ai/youtube_bgm_p1.html, plugin/text_layer_selector.html
// GSAP 스크립트가 각 HTML에서 먼저 로드되어야 합니다.
(() => {
  // 슬라이드와 화면 이동 컨트롤을 찾아 초기화합니다.
  const slides = [...document.querySelectorAll(".slide")];
  const nav = document.querySelector(".nav"),
    pg = document.querySelector(".pg"),
    bar = document.querySelector(".bar");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let cur = 0,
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
      ".in > *:not(.g):not(.sched):not(.road):not(.ba):not(.phones):not(.two), .g > *, .sched > *, .road > *, .ba > *, .phones > *, .two > *",
    );

  // 현재 위치에 맞춰 진행 표시와 이동 버튼을 갱신합니다.
  function ui() {
    dots.forEach((d, i) => d.classList.toggle("on", i === cur));
    document.querySelector(".ab.p").style.visibility = cur ? "visible" : "hidden";
    document.querySelector(".ab.n").style.visibility = cur < slides.length - 1 ? "visible" : "hidden";
    pg.textContent = `${String(cur + 1).padStart(2, "0")}/${String(slides.length).padStart(2, "0")}`;
    document.querySelector(".ft").style.display = cur === 0 ? "none" : "";
    gsap.to(bar, { scaleX: (cur + 1) / slides.length, duration: reduce ? 0 : 0.6, ease: "power3.out" });
  }

  // 새 슬라이드 제목과 콘텐츠의 진입 애니메이션을 실행합니다.
  function enter(s, dir) {
    if (reduce) return;
    const p = [...parts(s)];
    const big = s.querySelector("h1");
    const tl = gsap.timeline();
    if (big) {
      // 제목 줄 애니메이션용 마스크를 한 번만 생성합니다.
      if (!big.dataset.split) {
        big.dataset.split = 1;
        big.innerHTML = big.innerHTML
          .split("<br>")
          .map((l) => `<span class="h1-line-mask"><span class="ln1">${l}</span></span>`)
          .join("");
      }
      tl.from(s.querySelector(".eb"), { opacity: 0, y: 12, duration: 0.5 })
        .from(big.querySelectorAll(".ln1"), { yPercent: 110, duration: 0.9, stagger: 0.12, ease: "expo.out" }, "-=.2")
        .from(
          p.filter((e) => e !== s.querySelector(".eb") && e !== big),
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
      gsap.set(out, { clearProps: "all" });
      inn.classList.add("on");
      cur = n;
      ui();
      enter(inn, dir);
      gsap.delayedCall(reduce ? 0 : 0.5, () => (busy = false));
    };
    reduce ? done() : gsap.to(out, { opacity: 0, x: -30 * dir, duration: 0.3, ease: "power2.in", onComplete: done });
  }

  // 첫 페이지의 모임 바로가기 버튼을 목적 슬라이드와 연결합니다.
  document.querySelectorAll(".slide-shortcuts [data-slide-index]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      go(Number(link.dataset.slideIndex));
    });
  });

  // 키보드, 휠, 터치 입력으로 슬라이드를 이동합니다.
  addEventListener("keydown", (e) => {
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
      if (innerWidth <= 980 || Math.abs(e.deltaY) < 30 || Date.now() - wl < 900) return;
      wl = Date.now();
      go(cur + (e.deltaY > 0 ? 1 : -1));
    },
    { passive: true },
  );
  let tx = 0;
  addEventListener("touchstart", (e) => (tx = e.touches[0].clientX), { passive: true });
  addEventListener("touchend", (e) => {
    const d = e.changedTouches[0].clientX - tx;
    if (Math.abs(d) > 60) go(cur + (d < 0 ? 1 : -1));
  });
  document.querySelector(".ab.p").onclick = () => go(cur - 1);
  document.querySelector(".ab.n").onclick = () => go(cur + 1);

  ui();
  enter(slides[0], 1);
})();
