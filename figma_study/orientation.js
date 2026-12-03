// 목록에서 선택한 스터디에 맞춰 상세 화면을 갱신합니다.
(() => {
  const studies = {
    figma: {
      name: "피그마 디자인",
      title: "AI와 함께 기획부터 디자인까지",
      sections: [
        [
          "fa-lightbulb",
          "함께 하는 것",
          "Figma로 웹사이트·앱을 기획하고 디자인해요. AI로 아이디어와 디자인을 만들며 직접 실습합니다.",
        ],
        ["fa-people-group", "진행 방식", "과제를 나누고 서로 피드백하며 모르는 것은 함께 해결해요."],
        ["fa-laptop", "참여 안내", "처음이어도 괜찮아요. 개인 노트북을 준비해 주세요."],
        ["fa-location-dot", "모임 장소", "경기 부천시 원미구 상동"],
        ["fa-building-columns", "입금 계좌", "신청 후 개별 안내"],
      ],
    },
    ai: {
      name: "AI 일상·실무",
      title: "AI로 바꾸는 일상과 실무",
      sections: [
        ["fa-wand-magic-sparkles", "함께 하는 것", "새로운 AI 기술을 직접 경험하고 서로의 아이디어를 나눠요."],
        ["fa-lightbulb", "활용 방법", "각자의 생활과 업무에 맞는 AI 도구와 자동화 방법을 찾아요."],
        ["fa-people-group", "참여 안내", "AI 초보자부터 실무 활용에 관심 있는 분까지 함께할 수 있어요."],
        ["fa-location-dot", "모임 장소", "경기 부천시 원미구 상동"],
        ["fa-building-columns", "입금 계좌", "신청 후 개별 안내"],
      ],
    },
    calligraphy: {
      name: "캘리그라피",
      title: "캘리그라피 & 손글씨 교정",
      sections: [
        ["fa-pen-nib", "함께 하는 것", "캘리그라피 작가 글라라캘리와 다양한 소품을 활용해 손글씨를 연습해요."],
        ["fa-calendar-days", "진행 안내", "매주 평일·주말 중 1회 진행하는 원데이클래스예요."],
        ["fa-paintbrush", "준비물", "붓펜과 도안을 제공해 드려요."],
        ["fa-user-group", "참여 안내", "모임 가입 회원이 일정에 참여할 수 있어요."],
        ["fa-location-dot", "모임 장소", "경기 부천시 원미구 상동"],
        ["fa-building-columns", "입금 계좌", "신청 후 개별 안내"],
      ],
    },
    reading: {
      name: "입체독서",
      title: "입체독서: 책과 영화 사이",
      sections: [
        ["fa-film", "영화 모임", "매월 둘째 주 금요일 밤, 원작 영화를 함께 감상해요."],
        [
          "fa-book-open",
          "독서 모임",
          "매월 넷째 주 토요일 낮, 지정 도서를 읽고 공통 질문 약 5개로 각자 3분 내외로 이야기해요.",
        ],
        [
          "fa-comments",
          "참여 안내",
          "완독하지 못해도 괜찮아요. 영화 모임에 참여한 분은 추가 비용으로 독서 모임에도 함께할 수 있어요.",
        ],
        ["fa-location-dot", "모임 장소", "경기 부천시 원미구 상동"],
        ["fa-building-columns", "입금 계좌", "신청 후 개별 안내"],
      ],
    },
  };

  const detail = document.querySelector(".study-detail");
  const name = detail.querySelector(".study-name");
  const title = detail.querySelector(".study-title");
  const list = detail.querySelector(".study-info-list");
  const confirmationName = document.querySelector(".confirmation-study-name");
  const listCard = document.querySelector(".phones > .ph");

  detail.querySelector(".study-apply").addEventListener("click", () => {
    const study = studies[detail.dataset.study];
    if (!study) throw new Error(`Unknown study: ${detail.dataset.study}`);
    confirmationName.textContent = study.name;
  });

  document.querySelector(".back-to-list").addEventListener("click", () => {
    listCard.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "center",
    });
    listCard.querySelector("summary").focus({ preventScroll: true });
  });

  document.querySelectorAll("[data-study-select]").forEach((button) => {
    button.addEventListener("click", () => {
      const study = studies[button.dataset.studySelect];
      if (!study) return;

      name.textContent = study.name;
      title.textContent = study.title;
      detail.dataset.study = button.dataset.studySelect;
      list.replaceChildren(
        ...study.sections.map(([iconName, label, content]) => {
          const row = document.createElement("div");
          row.className = `study-info${label === "입금 계좌" ? " payment-info" : ""}`;
          const heading = document.createElement("b");
          const icon = document.createElement("i");
          icon.className = `fa-solid ${iconName}`;
          icon.setAttribute("aria-hidden", "true");
          heading.append(icon, document.createTextNode(` ${label}`));
          const paragraph = document.createElement("p");
          paragraph.textContent = content;
          row.append(heading, paragraph);
          return row;
        }),
      );
      detail.scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "center",
      });
    });
  });
})();
