# 소중한네시간

모임 안내와 Figma·AI 학습 자료를 제공하는 정적 HTML 슬라이드 웹사이트입니다.

## 파일 구조

```text
.
├── .nojekyll
├── README.md
├── index.html
├── guide/
│   ├── index.html
│   ├── guide.css
│   └── code-changed.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── img/
│   │   ├── logo.svg
│   │   └── logo_symbol.png
│   └── js/
│       └── slides.js
├── plugin/
│   ├── korea_text_to_sequence/
│   │   ├── index.html
│   │   └── korea_text_to_sequence.css
│   └── text_layer_selector/
│       ├── index.html
│       └── text_layer_selector.css
└── study/
    ├── ai/
    │   └── music/
    │       ├── index.html
    │       ├── suno/
    │       │   └── index.html
    │       └── youtube/
    │           └── index.html
    └── figma/
        ├── orientation/
        │   ├── index.html
        │   ├── orientation.css
        │   └── orientation.js
```

## 페이지

- [소중한네시간 모임 소개와 안내](https://geulrara.github.io/your4time/)
- [페이지 가이드](https://geulrara.github.io/your4time/guide/)
- [AI 반주 음원·유튜브 영상 제작 가이드](https://geulrara.github.io/your4time/study/ai/music/)
- [SUNO AI 곡 생성·편집 완벽 가이드](https://geulrara.github.io/your4time/study/ai/music/suno/)
- [유튜브 1시간 BGM 플레이리스트 제작 가이드](https://geulrara.github.io/your4time/study/ai/music/youtube/)
- [Figma·AI UI/UX 기획·디자인 스터디](https://geulrara.github.io/your4time/study/figma/orientation/)
- [Korea Text to Sequence 플러그인 가이드](https://geulrara.github.io/your4time/plugin/korea_text_to_sequence/)
- [Text & Layer Selector 플러그인 가이드와 문의](https://geulrara.github.io/your4time/plugin/text_layer_selector/)

## 공통 리소스

- `assets/css/style.css`: 전체 페이지에서 사용하는 레이아웃, 반응형 화면, 공통 컴포넌트 스타일
- `assets/js/slides.js`: 슬라이드 이동, 진행 표시, 키보드·터치 입력 및 전환 애니메이션
- `assets/img/logo.svg`: 페이지 브랜드 로고
- `assets/img/logo_symbol.png`: 페이지 파비콘
- `guide/guide.css`, `study/figma/orientation/orientation.css`, `plugin/korea_text_to_sequence/korea_text_to_sequence.css`, `plugin/text_layer_selector/text_layer_selector.css`: 각 가이드 페이지 전용 스타일
- 페이지 가이드 회원 시스템: 이름·연락처·이메일로 가입하고, 일반회원은 코드 요청(카카오톡 모임방 참여 요청) 후 관리자 수락으로 정회원이 되면 선택된 제목의 코드 복사 버튼이 활성화됩니다. 회원탈퇴와 관리자 강제추방을 지원하며, 회원·권한·접속 코드는 온레터 서버(NestJS·PostgreSQL)가 관리합니다. 카드에는 접속 코드가 `********`로 표시되고 코드는 매주 일요일 낮 12시(Asia/Seoul)에 자동 변경되며, 관리자는 Ctrl 키를 세 번 연속 눌러 현재 코드를 확인할 수 있습니다. 페이지 열기와 카드 제목을 누르면 접속 코드 입력 팝업이 뜨고 코드가 맞을 때만 새 탭으로 열리며, 입력값은 저장하지 않아 열 때마다 다시 입력해야 합니다. 지난 코드(최근 12주)를 입력하면 `guide/code-changed.html` 안내 페이지로 이동합니다. 구독 이용 기간은 한 달 3,000원(모든 카드 동일)으로, 결제 확인 후 관리자가 회원 관리에서 개월 단위로 기간을 부여·연장·해제하며, 기간이 만료되면 모임 안내를 제외한 승인 제목 코드는 제공되지 않습니다.

각 가이드는 폴더 내부의 `index.html`을 진입점으로 사용해 `.html` 파일명이 노출되지 않는 clean URL로 제공합니다. 각 전용 CSS·JS 파일도 해당 가이드 폴더에 함께 배치합니다. 공통 슬라이드 페이지는 `slides.js`보다 먼저 GSAP를 CDN에서 불러오며, 공통 글꼴인 Pretendard도 CDN에서 제공됩니다.

## 실행 및 배포

빌드 과정이나 패키지 설치 없이 정적 파일로 실행할 수 있습니다. 로컬 웹 서버에서 `index.html`을 열면 됩니다.

GitHub Pages는 `main` 브랜치의 저장소 루트를 게시하며, 배포 주소는 [https://geulrara.github.io/your4time/](https://geulrara.github.io/your4time/)입니다.
