# 백엔드 및 AI 프롬프트 관리 구성 가이드

> 프로젝트 기준: GitHub Pages + HTML/CSS/JavaScript\
> 문서 목적: 프론트엔드 중심 프로젝트에 데이터 관리와 AI 프롬프트 관리
> 기능을 안전하게 추가하기 위한 구현 기준\
> 권장 구성: **GitHub Pages + Cloudflare Workers + Supabase**

------------------------------------------------------------------------

## 1. 문서의 목적과 적용 원칙

이 문서는 현재 프로젝트의 폴더 구조와 기술 환경을 기준으로 백엔드,
데이터베이스, 관리자 페이지, AI 프롬프트 관리 기능을 확장할 때 참고할
기준을 정의한다.

### 반드시 지킬 원칙

1.  기존 웹사이트와 페이지의 동작을 임의로 변경하거나 제거하지 않는다.
2.  현재 사용 중인 HTML/CSS/JavaScript 구조를 유지한다. 프레임워크로
    전환하지 않는다.
3.  GitHub Pages는 정적 파일 호스팅으로 유지한다. 비밀키가 필요한 작업은
    브라우저에서 직접 실행하지 않는다.
4.  데이터 저장은 Supabase, 서버 측 API 처리는 Cloudflare Workers를
    사용한다.
5.  AI 프롬프트는 HTML 또는 JavaScript 파일에 하드코딩하지 않고
    Supabase에서 관리한다.
6.  관리자 전용 기능은 화면을 숨기는 것만으로 보호하지 않는다. 서버 측
    인증·권한 검사를 반드시 적용한다.
7.  작업 전 현재 파일과 설정을 확인하고, 변경 범위를 최소화한다.
8.  기능을 추가할 때는 기존 페이지의 상대경로, GitHub Pages 배포 경로,
    모바일 레이아웃을 확인한다.

------------------------------------------------------------------------

## 2. 현재 프로젝트 구조

현재 확인된 폴더 구조:

``` text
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
        └── orientation/
            ├── index.html
            ├── orientation.css
            └── orientation.js
```

### 구조 유지 기준

-   `index.html`: 기존 메인 페이지 역할을 유지한다.
-   `assets/`: 공통 스타일, 이미지, JavaScript 등 기존 정적 자산을
    보관한다.
-   `plugin/`: 기존 플러그인 페이지와 관련 파일을 유지한다.
-   `study/`: 학습·실험용 페이지를 유지한다.
-   `admin/`: 관리자 화면을 새로 추가한다.
-   `docs/`: 프로젝트 운영 및 개발 지침 문서를 보관한다.
-   `worker/` 또는 별도 저장소: Cloudflare Worker의 서버 측 코드를
    관리한다. Worker 코드를 GitHub Pages에서 공개되는 정적 사이트 파일로
    배포하지 않는다.

------------------------------------------------------------------------

## 3. 제안하는 프로젝트 구조

아래는 기존 구조를 최대한 유지하면서 관리자 페이지와 문서를 추가한
권장안이다.

``` text
├── .nojekyll
├── README.md
├── index.html
│
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── img/
│   │   ├── logo.svg
│   │   └── logo_symbol.png
│   └── js/
│       └── slides.js
│
├── plugin/
│   ├── korea_text_to_sequence/
│   │   ├── index.html
│   │   └── korea_text_to_sequence.css
│   └── text_layer_selector/
│       ├── index.html
│       └── text_layer_selector.css
│
├── study/
│   ├── ai/
│   │   └── music/
│   │       └── index.html
│   └── figma/
│       └── orientation/
│           ├── index.html
│           ├── orientation.css
│           └── orientation.js
│
├── admin/
│   ├── index.html             # 관리자 로그인 및 대시보드 진입
│   ├── login.html             # 로그인 화면(필요한 경우 분리)
│   ├── contents.html          # 일반 데이터/콘텐츠 관리
│   ├── prompts.html           # AI 프롬프트 목록 및 편집
│   ├── prompt-test.html       # 프롬프트 테스트
│   └── assets/
│       ├── css/
│       │   └── admin.css
│       └── js/
│           ├── admin-auth.js
│           ├── admin-api.js
│           ├── contents.js
│           ├── prompts.js
│           └── prompt-test.js
│
├── docs/
│   ├── backend-and-ai-prompt-management.md
│   ├── database-schema.md     # 추후 SQL 및 테이블 상세 문서
│   └── api-specification.md   # 추후 API 명세
│
└── worker/                    # Worker를 같은 저장소에서 관리하기로 한 경우
    ├── src/
    │   └── index.js
    ├── package.json
    └── wrangler.toml
```

### 폴더 관련 주의사항

-   `admin/`은 GitHub Pages에서 제공되는 공개 정적 파일이다. 따라서 이
    폴더에 API 키, Service Role Key, 비공개 설정값을 넣지 않는다.
-   `worker/`는 서버 측 코드다. GitHub Pages의 공개 루트에 Worker 소스나
    `.env` 파일을 올려 실행하려 하지 않는다. 저장소에 함께 둘 경우에도
    Worker 배포 설정으로만 배포한다.
-   Worker를 별도 저장소에서 관리하는 것도 가능하다. 이 경우 현재
    저장소에는 `worker/` 폴더를 만들지 않는다.
-   실제 파일 경로와 배포 경로는 GitHub Pages의 프로젝트 사이트인지
    사용자/조직 사이트인지 확인한 후 결정한다.
-   HTML에서 파일을 참조할 때는 각 페이지의 위치에 맞는 상대경로를
    사용하고, 루트 절대경로(`/assets/...`)를 무조건 사용하지 않는다.
    프로젝트 사이트에서는 루트 경로가 저장소 하위 경로와 맞지 않을 수
    있다.

------------------------------------------------------------------------

## 4. 전체 시스템 구성

``` text
[방문자 브라우저]
       |
       | GitHub Pages에서 HTML/CSS/JS 제공
       v
[일반 웹사이트 및 관리자 화면]
       |
       | HTTPS 요청
       v
[Cloudflare Workers]
       |
       +----------------------+
       |                      |
       | 데이터 조회/저장     | AI 프롬프트 조회 및 실행
       v                      v
[Supabase Database]       [AI Provider API]
       |
       +-- app_contents
       +-- ai_prompts
       +-- ai_prompt_versions
       +-- ai_logs
```

### 서비스별 역할

  -----------------------------------------------------------------------
  서비스                  역할                    관리 대상
  ----------------------- ----------------------- -----------------------
  GitHub Pages            정적 웹사이트 호스팅    HTML, CSS, 브라우저
                                                  JavaScript

  Cloudflare Workers      서버 측 API             인증 확인, 데이터 처리,
                                                  AI 호출

  Supabase                데이터베이스 및 인증    콘텐츠, 프롬프트, 버전,
                                                  관리자 계정

  AI Provider             생성형 AI 실행          모델 요청 및 응답
  -----------------------------------------------------------------------

### 요청 처리 원칙

-   브라우저는 Worker API만 호출한다.
-   Worker가 Supabase에서 필요한 데이터를 조회하거나 저장한다.
-   AI 요청은 Worker에서만 외부 AI API로 전달한다.
-   AI API Key와 Supabase Service Role Key는 Cloudflare Worker
    Secret에만 저장한다.
-   브라우저에 공개되는 Supabase anon/publishable key를 사용하는
    경우에도 RLS 정책을 적용한다. 관리자 권한이나 Service Role Key를
    브라우저에 전달하지 않는다.

------------------------------------------------------------------------

## 5. 데이터베이스 설계

초기에는 필요한 테이블만 만들고, 기능이 확장될 때 테이블을 추가한다.

### 5.1 `app_contents` --- 일반 데이터 및 콘텐츠

  컬럼           타입          설명
  -------------- ------------- ----------------
  `id`           UUID          기본 키
  `category`     TEXT          콘텐츠 분류
  `title`        TEXT          제목
  `content`      TEXT          본문
  `is_active`    BOOLEAN       노출/사용 여부
  `created_at`   TIMESTAMPTZ   생성 시각
  `updated_at`   TIMESTAMPTZ   수정 시각

사용 예: 공지사항, FAQ, 페이지 콘텐츠, 사이트 설정 등. 실제 콘텐츠
유형과 필드가 확정되면 세부 구조를 조정한다.

### 5.2 `ai_prompts` --- 프롬프트 기본 정보

  컬럼               타입          설명
  ------------------ ------------- -------------------------------
  `id`               UUID          기본 키
  `prompt_key`       TEXT          코드에서 사용하는 고유 식별자
  `prompt_name`      TEXT          관리자 화면에 표시할 이름
  `description`      TEXT          프롬프트 설명
  `active_version`   INTEGER       현재 운영 버전 번호
  `is_active`        BOOLEAN       프롬프트 사용 여부
  `created_at`       TIMESTAMPTZ   생성 시각
  `updated_at`       TIMESTAMPTZ   수정 시각

`prompt_key` 예시:

-   `product_description`
-   `blog_writer`
-   `text_summary`
-   `customer_reply`

`prompt_key`는 프론트엔드/Worker와 데이터베이스가 함께 사용하는
식별자이므로 생성 후 임의로 바꾸지 않는다.

### 5.3 `ai_prompt_versions` --- 프롬프트 버전 이력

  컬럼               타입          설명
  ------------------ ------------- ------------------------------
  `id`               UUID          기본 키
  `prompt_key`       TEXT          `ai_prompts.prompt_key` 참조
  `version`          INTEGER       버전 번호
  `prompt_content`   TEXT          프롬프트 본문
  `model`            TEXT          사용할 모델 식별자
  `created_at`       TIMESTAMPTZ   생성 시각
  `created_by`       UUID          작성 관리자(인증 연동 시)

기존 버전의 내용을 덮어쓰지 않는다. 수정 시 새 버전을 추가하고, 검증 후
`ai_prompts.active_version`을 변경한다.

### 5.4 `ai_logs` --- AI 실행 기록

  컬럼               타입          설명
  ------------------ ------------- ------------------------
  `id`               UUID          기본 키
  `prompt_key`       TEXT          사용한 프롬프트 식별자
  `prompt_version`   INTEGER       실행 당시 버전
  `model`            TEXT          실행 모델
  `status`           TEXT          성공/실패 상태
  `created_at`       TIMESTAMPTZ   실행 시각

필요한 경우 응답 시간, 토큰 사용량, 오류 코드 등을 추가한다. 개인정보나
민감한 사용자 입력 및 응답 전체를 무조건 로그에 저장하지 않는다. 로그
보관 기간도 정한다.

### 데이터 설계 원칙

-   버전 이력은 삭제·덮어쓰기보다 추가 방식으로 관리한다.
-   `prompt_key`와 `version` 조합은 중복될 수 없게 한다.
-   운영 버전은 `ai_prompts.active_version`으로 지정한다.
-   운영 버전 변경은 한 번의 서버 측 작업으로 일관성 있게 처리한다.
-   실제 SQL을 작성할 때 외래 키, 인덱스, 제약조건, RLS 정책을 함께
    설계한다.
-   위 표는 논리 설계이며, 실제 SQL과 권한 정책은 별도 검토 후 적용한다.

------------------------------------------------------------------------

## 6. 관리자 페이지 구성

`admin/`에는 관리자만 사용하는 화면을 둔다.

### 6.1 대시보드 --- `admin/index.html`

표시할 정보 예시:

-   관리 중인 콘텐츠 수
-   등록된 프롬프트 수
-   최근 AI 실행 수
-   최근 수정된 프롬프트
-   최근 오류 및 실행 상태

### 6.2 콘텐츠 관리 --- `admin/contents.html`

기능:

-   콘텐츠 목록 조회
-   콘텐츠 등록 및 수정
-   활성/비활성 전환
-   검색 및 카테고리 필터
-   삭제 전 확인

### 6.3 프롬프트 관리 --- `admin/prompts.html`

기능:

-   프롬프트 목록 조회
-   프롬프트 신규 등록
-   프롬프트 본문 편집
-   입력 변수 확인
-   현재 운영 버전 표시
-   버전 이력 조회
-   이전 버전과 비교
-   테스트 화면으로 이동
-   검증된 버전 운영 적용

### 6.4 프롬프트 테스트 --- `admin/prompt-test.html`

기능:

-   프롬프트 선택
-   테스트 입력값 작성
-   테스트 실행
-   AI 결과 확인
-   사용한 프롬프트 버전 및 모델 확인
-   오류 메시지 확인

테스트 실행과 운영 배포는 분리한다. 테스트했다고 자동으로 운영 버전이
바뀌지 않게 한다.

------------------------------------------------------------------------

## 7. 프롬프트 관리 규칙

### 7.1 변수 표기

프롬프트 본문에서 동적 입력은 `{{변수명}}` 형태로 표기한다.

예시:

``` text
당신은 전문 상품 콘텐츠 작가입니다.

상품명: {{product_name}}
상품 특징: {{product_features}}
타깃 고객: {{target_customer}}

위 정보를 바탕으로 자연스러운 한국어 상품 설명을 작성하세요.
```

Worker는 등록된 변수 목록을 기준으로 값을 검증하고 치환한다.

### 7.2 변수 처리 시 주의사항

-   치환되지 않은 변수가 남아 있으면 AI 요청을 보내지 않는다.
-   사용자 입력값을 프롬프트 템플릿의 명령이나 코드로 실행하지 않는다.
-   변수 이름과 필수 여부를 정의한다.
-   입력 길이와 요청 크기를 제한한다.
-   변수 치환은 단순 문자열 연결로 끝내지 말고, 누락·타입·길이를
    검증한다.

### 7.3 버전 관리

권장 흐름:

1.  기존 운영 버전은 유지한다.
2.  수정 내용은 새 버전으로 저장한다.
3.  테스트 화면에서 새 버전을 실행한다.
4.  결과를 확인한다.
5.  관리자가 명시적으로 운영 적용을 선택한다.
6.  `active_version`을 새 버전으로 변경한다.
7.  문제가 생기면 이전 버전 번호로 다시 전환한다.

------------------------------------------------------------------------

## 8. API 설계 초안

모든 API는 Cloudflare Worker에서 제공한다. 아래 경로는 설계 초안이며
실제 구현 시 일관된 응답 형식과 인증 정책을 확정한다.

  Method   Endpoint                       용도                 권한
  -------- ------------------------------ -------------------- ------------------------------
  GET      `/api/contents`                콘텐츠 목록 조회     공개 범위에 따라 결정
  POST     `/api/contents`                콘텐츠 생성          관리자
  PUT      `/api/contents/:id`            콘텐츠 수정          관리자
  DELETE   `/api/contents/:id`            콘텐츠 삭제          관리자
  GET      `/api/prompts`                 프롬프트 목록 조회   관리자
  POST     `/api/prompts`                 프롬프트 생성        관리자
  PUT      `/api/prompts/:key`            프롬프트 정보 수정   관리자
  GET      `/api/prompts/:key/versions`   버전 목록 조회       관리자
  POST     `/api/prompts/:key/versions`   새 버전 저장         관리자
  POST     `/api/prompts/:key/publish`    운영 버전 변경       관리자
  POST     `/api/ai/generate`             AI 실행              서비스 정책에 따른 인증/제한

### AI 실행 요청 예시

``` json
{
  "prompt_key": "product_description",
  "inputs": {
    "product_name": "예시 상품",
    "product_features": "가벼운 소재, 간편한 사용",
    "target_customer": "일반 사용자"
  }
}
```

### 응답 예시

``` json
{
  "success": true,
  "prompt_key": "product_description",
  "prompt_version": 2,
  "model": "configured-model",
  "result": "AI가 생성한 결과"
}
```

실제 모델 이름은 선택한 AI 제공자와 사용 가능한 모델에 맞춰 설정한다. 위
`configured-model`은 설명용 자리표시자다.

### 공통 API 기준

-   JSON 요청/응답을 사용한다.
-   HTTP 상태 코드를 올바르게 반환한다.
-   오류 응답에는 사용자에게 필요한 메시지만 포함하고 Secret, 내부 경로,
    민감한 서버 정보를 노출하지 않는다.
-   요청 본문 크기와 필드 길이를 제한한다.
-   관리자 API는 매 요청마다 서버 측에서 토큰과 권한을 검증한다.
-   CORS는 실제 GitHub Pages 도메인 등 필요한 Origin만 허용한다. CORS는
    인증을 대신하지 않는다.

### 8.1 스터디 신청 이메일 API

Figma 스터디 신청 폼은 `POST /api/applications`로 신청 정보를 전송하고,
Worker는 검증한 내용을 고정 수신처 `geulrara@kakao.com`으로 이메일
전달한다. 신청 정보는 데이터베이스나 Worker 로그에 저장하지 않는다.

-   허용 Origin은 `https://geulrara.github.io`와 로컬 테스트 주소로
    제한한다.
-   요청 크기, 모임 ID, 이름, 연락처, 이메일을 Worker에서 다시 검증한다.
-   `EMAIL` binding의 `destination_address`를 고정해 임의 수신처 전송을
    막는다.
-   `MAIL_FROM`은 Cloudflare Worker Secret으로 설정한다.
-   `RATE_LIMITER` binding은 Cloudflare에서 계정별 고유 namespace ID로
    생성하며, 배포 전 IP별 요청 제한을 설정한다.
-   신청 정보는 이메일로 전달되므로 메일함의 접근 권한과 보관 기간은
    수신자가 관리해야 한다.

실제 이메일 발송 전 Cloudflare Email Service에 발신 도메인을 등록해야
하고, 사용 중인 플랜에서 요구하는 경우 `geulrara@kakao.com`도 수신
주소로 인증해야 한다. 프론트엔드 폼의 `data-api-url`은 Worker 배포 후
발급된 HTTPS API 주소로 설정한다. 주소가 비어 있거나 잘못된 동안 폼은
비활성화된다.

설정 순서:

1. Cloudflare Email Service에서 발신 도메인을 등록하고 수신 주소 인증을
   완료한다.
2. `worker/wrangler.toml`에 계정에서 고유한 정수 `namespace_id`를 넣고
   `RATE_LIMITER`를 분당 3회로 설정한다. 이 제한은 위치별 근사치다.
3. PowerShell에서 `npm.cmd install --global wrangler@^4.36.0`으로 Wrangler를
   설치하고 `wrangler login`을 실행한다. `wrangler secret put MAIL_FROM`으로
   발신 주소를 등록한 뒤 Worker를 배포한다.
4. 배포된 `https://<worker>.<account>.workers.dev/api/applications` 주소를
   `study/figma/orientation/`의 `data-api-url`에 설정한다.
5. 실제 GitHub Pages Origin에서 정상 접수, 잘못된 입력, rate limit,
   이메일 발송 실패 응답을 확인한다.

Worker 단위 테스트는 `node --test worker\src\index.test.mjs`로 실행한다.

현재 저장소는 `.nojekyll`을 사용하며 GitHub Pages가 저장소 루트를
게시한다. 따라서 `worker/`를 그대로 `main`에 배포하면 Worker 소스도
정적 파일로 공개될 수 있다. Worker 배포와 Pages 정적 파일 게시 경로에서
`worker/`를 제외하는 설정이 준비될 때까지 이 스캐폴드를 커밋하거나
배포하지 않는다.

------------------------------------------------------------------------

## 9. 인증 및 보안 기준

### 관리자 인증

-   Supabase Auth를 이용해 관리자 로그인을 구현한다.
-   관리자 여부는 서버 측에서 확인한다. 로그인한 사용자라는 사실만으로
    관리자 권한을 부여하지 않는다.
-   관리자 권한은 검증 가능한 역할/클레임 또는 별도의 관리자 권한
    테이블을 기준으로 판단한다.
-   Worker는 관리자 전용 API를 처리하기 전에 JWT 서명, 만료, 발급자 및
    관리자 권한을 검증한다.
-   브라우저의 페이지 접근 제한은 사용자 경험을 위한 것이며, 실제 보안은
    Worker와 데이터베이스 정책에서 강제한다.

### 키 관리

  키/정보                         보관 위치
  ------------------------------- -------------------------------
  AI API Key                      Cloudflare Worker Secret
  Supabase Service Role Key       Cloudflare Worker Secret
  Supabase URL                    프론트엔드 설정에 공개 가능
  Supabase anon/publishable key   공개 사용 가능하나 RLS 필수
  관리자 비밀번호                 코드나 저장소에 기록하지 않음

**절대 금지:**

-   AI API Key를 HTML/JS에 작성하지 않는다.
-   Service Role Key를 HTML/JS에 작성하지 않는다.
-   `.env` 파일이나 비밀키를 GitHub에 커밋하지 않는다.
-   관리자 페이지 URL을 숨기는 것으로 접근 통제가 끝났다고 판단하지
    않는다.
-   브라우저에서 전달된 `is_admin: true` 같은 값을 신뢰하지 않는다.

### 추가 보호

-   AI 실행 횟수 및 사용자별 비용 제한
-   입력값 길이 제한
-   요청 속도 제한
-   관리자 작업 로그
-   비정상 요청 모니터링
-   개인정보 최소 수집 및 보관 기간 설정

------------------------------------------------------------------------

## 10. 구현 단계

아래 순서대로 작은 단위로 구현하고 각 단계가 동작하는지 확인한다.

### 1단계 --- 기반 서비스 준비

-   [ ] Supabase 프로젝트 생성
-   [ ] Cloudflare 계정 및 Worker 생성
-   [ ] GitHub Pages 실제 배포 URL 확인
-   [ ] 운영/개발 환경 구분 결정
-   [ ] Secret 등록

### 2단계 --- 데이터베이스

-   [ ] `app_contents` 생성
-   [ ] `ai_prompts` 생성
-   [ ] `ai_prompt_versions` 생성
-   [ ] `ai_logs` 생성
-   [ ] 외래 키 및 유니크 제약조건 설정
-   [ ] RLS 및 관리자 권한 정책 적용

### 3단계 --- Worker API

-   [ ] 헬스 체크 API
-   [ ] 콘텐츠 조회/등록/수정 API
-   [ ] 관리자 인증 검증
-   [ ] 프롬프트 조회/등록 API
-   [ ] 버전 저장 및 운영 적용 API
-   [ ] CORS 및 입력값 검증
-   [ ] 오류 응답 표준화

### 4단계 --- 관리자 화면

-   [ ] 관리자 로그인
-   [ ] 대시보드
-   [ ] 콘텐츠 관리
-   [ ] 프롬프트 목록
-   [ ] 프롬프트 편집
-   [ ] 버전 이력
-   [ ] 프롬프트 테스트
-   [ ] 운영 버전 적용 및 복원

### 5단계 --- AI 연동 및 검증

-   [ ] AI 제공자 선택 및 API 연결
-   [ ] Worker Secret으로 API Key 설정
-   [ ] 변수 검증 및 치환
-   [ ] AI 결과 반환
-   [ ] 실행 로그 저장
-   [ ] 오류·비용·사용량 제한
-   [ ] 실제 GitHub Pages 배포 URL에서 통합 테스트

------------------------------------------------------------------------

## 11. 구현 시 AI 코딩 도구에 전달할 지시문

아래 지시문을 이 문서와 함께 AI 코딩 도구에 전달한다.

> 현재 프로젝트 구조와 `docs/backend-and-ai-prompt-management.md`를 먼저
> 확인하고, 이 문서를 구현 기준으로 삼아 작업하라.
>
> 1.  기존 HTML/CSS/JavaScript 프로젝트 구조와 페이지 기능을 유지한다.
>     React, Vue, Next.js 등으로 임의 전환하지 않는다.
> 2.  기존 `index.html`, `assets/`, `plugin/`, `study/`의 파일을
>     불필요하게 수정하거나 삭제하지 않는다.
> 3.  관리자 화면은 `admin/` 아래에 구성하고, 관리자 전용 CSS/JS는
>     `admin/assets/`에 분리한다.
> 4.  데이터베이스는 Supabase, 서버 측 API는 Cloudflare Workers를
>     기준으로 설계한다.
> 5.  AI API Key와 Supabase Service Role Key를 브라우저 코드 또는 공개
>     저장소에 절대 노출하지 않는다.
> 6.  모든 관리자 작업은 서버 측 인증 및 권한 검사를 거치게 한다.
>     화면에서 버튼을 숨기는 것만으로 보안을 처리하지 않는다.
> 7.  AI 프롬프트 본문은 Supabase에서 관리하고, `prompt_key`로 호출한다.
>     버전은 덮어쓰지 않고 새 버전으로 저장한다.
> 8.  프롬프트 테스트와 운영 버전 배포를 분리한다. 관리자의 명시적 승인
>     없이 운영 버전을 바꾸지 않는다.
> 9.  GitHub Pages의 프로젝트 경로를 고려해 CSS, JS, 이미지, 페이지
>     링크의 상대경로를 확인한다.
> 10. 실제 서비스 계정, 도메인, API Key, 모델 이름 등 확인되지 않은 값은
>     임의로 만들지 말고 설정값 또는 자리표시자로 남긴다.
> 11. 한 번에 전체 시스템을 무리하게 생성하지 말고, 기반 서비스 → DB →
>     Worker API → 관리자 UI → AI 연동 순서로 단계별 구현한다.
> 12. 각 단계가 끝날 때 변경 파일, 설정할 환경변수, 테스트 방법, 남은
>     작업을 보고한다.
> 13. 기존 동작에 영향을 줄 수 있는 변경은 먼저 설명하고 승인 없이
>     대규모 리팩터링하지 않는다.
>
> 구현을 시작하기 전에 현재 저장소 파일을 확인하고, 문서의 제안 구조와
> 실제 구조가 다른 부분을 먼저 보고하라. 확인되지 않은 사항은 추측하지
> 말고 질문하라.

------------------------------------------------------------------------

## 12. 아직 확정해야 할 사항

이 문서는 권장 아키텍처와 초기 설계 기준이다. 실제 구현 전에 다음 항목을
확정한다.

1.  **GitHub Pages 주소:** 사용자/조직 사이트인지 프로젝트 사이트인지,
    실제 배포 URL은 무엇인지
2.  **AI 제공자:** OpenAI API 등 어떤 AI 서비스를 사용할지
3.  **관리자 수:** 관리자 한 명인지, 여러 명인지
4.  **일반 데이터 범위:** 공지/FAQ/콘텐츠인지, 사용자별 데이터까지
    포함하는지
5.  **AI 사용 대상:** 관리자만 사용하는지, 일반 방문자도 AI 기능을
    사용하는지
6.  **비용 정책:** 사용자별 요청 제한, 일일 한도, 로그 보관 기간

이 항목을 확인한 뒤 실제 SQL, Worker 코드, 인증 정책 및 API 명세를
확정한다.

------------------------------------------------------------------------

## 13. 참고 공식 문서

-   GitHub Pages: https://docs.github.com/en/pages
-   Cloudflare Workers: https://developers.cloudflare.com/workers/
-   Cloudflare Workers Secrets:
    https://developers.cloudflare.com/workers/configuration/secrets/
-   Supabase: https://supabase.com/docs
-   Supabase Database: https://supabase.com/docs/guides/database
-   Supabase Auth: https://supabase.com/docs/guides/auth
-   Supabase Row Level Security:
    https://supabase.com/docs/guides/database/postgres/row-level-security

------------------------------------------------------------------------

**문서 상태:** 초기 설계안\
**권장 적용 방식:** 기존 사이트를 유지하면서 관리자 및 백엔드 기능을
단계적으로 추가\
**핵심 구성:** GitHub Pages + Cloudflare Workers + Supabase
