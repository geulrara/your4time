# 소중한네시간

모임 안내와 Figma·AI 학습 자료를 제공하는 정적 HTML 슬라이드 웹사이트입니다.

## 파일 구조

```text
.
├── .nojekyll
├── README.md
├── index.html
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
    │       └── index.html
    └── figma/
        ├── orientation/
        │   ├── index.html
        │   ├── orientation.css
        │   └── orientation.js
```

## 페이지

- [소중한네시간 모임 소개와 안내](https://geulrara.github.io/your4time/)
- [반주 음원·영상 제작 가이드](https://geulrara.github.io/your4time/study/ai/music/)
- [Figma·AI UI/UX 기획·디자인 스터디](https://geulrara.github.io/your4time/study/figma/orientation/)
- [Korea Text to Sequence 플러그인 가이드](https://geulrara.github.io/your4time/plugin/korea_text_to_sequence/)
- [Text & Layer Selector 플러그인 가이드와 문의](https://geulrara.github.io/your4time/plugin/text_layer_selector/)

## 공통 리소스

- `assets/css/style.css`: 전체 페이지에서 사용하는 레이아웃, 반응형 화면, 공통 컴포넌트 스타일
- `assets/js/slides.js`: 슬라이드 이동, 진행 표시, 키보드·터치 입력 및 전환 애니메이션
- `assets/img/logo.svg`: 페이지 브랜드 로고
- `assets/img/logo_symbol.png`: 페이지 파비콘
- `study/figma/orientation/orientation.css`, `plugin/korea_text_to_sequence/korea_text_to_sequence.css`, `plugin/text_layer_selector/text_layer_selector.css`: 각 가이드 페이지 전용 스타일

각 가이드는 폴더 내부의 `index.html`을 진입점으로 사용해 `.html` 파일명이 노출되지 않는 clean URL로 제공합니다. 각 전용 CSS·JS 파일도 해당 가이드 폴더에 함께 배치합니다. 공통 슬라이드 페이지는 `slides.js`보다 먼저 GSAP를 CDN에서 불러오며, 공통 글꼴인 Pretendard도 CDN에서 제공됩니다.

## 실행 및 배포

빌드 과정이나 패키지 설치 없이 정적 파일로 실행할 수 있습니다. 로컬 웹 서버에서 `index.html`을 열면 됩니다.

GitHub Pages는 `main` 브랜치의 저장소 루트를 게시하며, 배포 주소는 [https://geulrara.github.io/your4time/](https://geulrara.github.io/your4time/)입니다.
