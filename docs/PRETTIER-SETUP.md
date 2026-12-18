# Prettier 설정

## 설정 파일 재사용

프로젝트의 루트에 다음 파일을 같은 경로로 복사합니다. 기존 설정이 있으면 정렬 규칙, 언어별 저장 설정, 확장 추천 항목을 병합합니다.

- [Prettier 정렬 규칙](../.prettierrc.json)
- [VS Code 설정](../.vscode/settings.json)
- [VS Code 확장 추천](../.vscode/extensions.json)

CSS 한 줄 정렬을 재사용하려면 [CSS 플러그인](../tools/prettier-css.cjs)도 같은 경로에 두고, [패키지 설정](../package.json)의 Prettier 개발 의존성을 추가합니다. 소중한네시간를 새로 받았을 때는 프로젝트 루트에서 `npm ci`로 해당 버전을 설치합니다.

VS Code에서 프로젝트 폴더를 열고 Prettier 확장이 활성화되어 있으면 수동 정렬 시 각 언어의 기본 포매터로 Prettier가 사용됩니다. 파일 저장 시 자동 정렬이 실행되지 않도록 HTML, CSS, JavaScript의 `editor.formatOnSave`는 `false`로 설정하며, 필요할 때 수동 서식 적용(Format Document)이나 터미널 명령으로 정렬합니다. CSS는 커스텀 플러그인으로 이 프로젝트의 한 줄 규칙을 적용합니다.

터미널에서 정렬을 검사하려면 프로젝트 루트에서 다음 명령을 실행합니다.

```sh
npx prettier --check "**/*.{html,css,js}"
```

세 언어에 공백 2칸, LF, 200자 줄바꿈 기준을 적용합니다. HTML은 인라인 공백을 고려하고, JavaScript는 큰따옴표, 문장 끝 세미콜론, 여러 줄 목록의 후행 쉼표를 사용합니다.

CSS 플러그인은 태그·ID·클래스 등 모든 선택자에 같은 한 줄 배치 기준을 적용합니다. 내부 주석, 긴 값, 순서가 중요한 대체 값이나 축약·개별 선언이 있으면 본문을 여러 줄로 유지합니다. 일반 속성 값은 200자 안에 들어오면 속성과 같은 줄에 두며, URL로 시작하는 값은 주소와 위치·크기 값을 같은 줄에 둡니다. 중복 선언 병합과 공통 스타일 추출은 캐스케이드를 확인하면서 편집 시 적용합니다.

정렬 규칙 참고 문서 · [HTML 정렬 규칙](HTML-FORMATTING.md) · [CSS 정렬 규칙](CSS-FORMATTING.md) · [JavaScript 정렬 규칙](JS-FORMATTING.md)
