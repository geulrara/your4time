# 소중한네시간

모임 안내와 Figma·AI 학습 자료를 제공하는 정적 HTML 슬라이드 웹사이트입니다.

## 파일 구조

```text
.
├── .nojekyll
├── README.md
├── index.html
├── _assets/
│   ├── css/
│   │   └── style.css
│   ├── img/
│   │   ├── logo.svg
│   │   └── logo_symbol.png
│   └── js/
│       └── slides.js
├── ai_study/
│   └── youtube_bgm_p1.html
├── figma_plugin/
│   ├── text_layer_selector.html
│   └── text_layer_selector.css
└── figma_study/
    ├── figma_study_p1.html
    └── figma_study_p1.css
```

## 페이지

- [`index.html`](./index.html): 소중한네시간 모임 소개와 모임별 안내
- [`ai_study/youtube_bgm_p1.html`](./ai_study/youtube_bgm_p1.html): AI 도구를 활용한 반주 음원·영상 제작 가이드
- [`figma_study/figma_study_p1.html`](./figma_study/figma_study_p1.html): Figma와 AI를 활용한 UI/UX 기획·디자인 스터디 자료
- [`figma_plugin/text_layer_selector.html`](./figma_plugin/text_layer_selector.html): Text & Layer Selector 플러그인 사용 가이드와 문의 정보

## 공통 리소스

- `_assets/css/style.css`: 전체 페이지에서 사용하는 레이아웃, 반응형 화면, 공통 컴포넌트 스타일
- `_assets/js/slides.js`: 슬라이드 이동, 진행 표시, 키보드·터치 입력 및 전환 애니메이션
- `_assets/img/logo.svg`: 페이지 브랜드 로고
- `_assets/img/logo_symbol.png`: 페이지 파비콘
- `figma_study/figma_study_p1.css`, `figma_plugin/text_layer_selector.css`: 각 가이드 페이지 전용 스타일

각 HTML 페이지는 공통 슬라이드 스크립트보다 먼저 GSAP를 CDN에서 불러옵니다. 공통 글꼴인 Pretendard도 CDN에서 제공됩니다.

## 실행 및 배포

빌드 과정이나 패키지 설치 없이 정적 파일로 실행할 수 있습니다. 로컬 웹 서버에서 `index.html`을 열면 됩니다.

GitHub Pages는 `main` 브랜치의 저장소 루트를 게시하며, 배포 주소는 [https://geulrara.github.io/your4time/](https://geulrara.github.io/your4time/)입니다. `.nojekyll` 파일은 `_assets` 디렉터리가 Pages에서 제공되도록 합니다.