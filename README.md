# G.ONG 개인 포트폴리오

**G.ONG 개인 포트폴리오 웹사이트**

나의 학습 과정과 프로젝트, 기술 역량을 소개하기 위해 제작한 반응형 개인 포트폴리오입니다.

검정색을 기본으로 보라색의 은은한 빛과 샴페인 골드 포인트를 활용해 우주적이고 고급스러운 분위기를 표현했습니다.

## 1. 프로젝트 소개

G.ONG의 프로젝트 경험과 기술 학습 과정을 한눈에 확인할 수 있도록 구성한 반응형 개인 포트폴리오입니다.

자기소개, 기술 역량, 주요 프로젝트 및 GitHub 저장소를 소개하며, 이미지와 애니메이션을 활용해 개성을 표현했습니다.

## 2. 개발 환경 및 기술

### 웹 개발 기술
- HTML5
- CSS3
- JavaScript (ES6+)
- Git
- GitHub
- Visual Studio Code

### 프로젝트 관련 기술
- Python
- JSON
- Docker
- AI
- RAG
- NER

## 3. 주요 구성

- **Home**: 포트폴리오 소개 및 메인 화면
- **About**: 자기소개 및 이미지
- **Projects**: 주요 프로젝트 소개
- **Skills**: 아이콘 이미지로 표현한 기술 및 역량
- **GitHub**: GitHub API를 활용한 저장소 연동 및 프로젝트 확인
- **Contact**: 문의 메시지 전송

## 4. 프로젝트 목록

| 프로젝트 | 주요 기술 |
|---|---|
| Mission 1 · Web | HTML, Docker, GitHub |
| Animal Quiz Game | Python, OOP, JSON |
| Mini NPU Simulator | Python, MAC, JSON |
| AI Healthcare | AI, RAG, NER, Healthcare |
| G.ONG Portfolio | HTML, CSS, JavaScript |

※ Mini NPU Simulator와 AI Healthcare는 서로 다른 프로젝트입니다.

## 5. 주요 기능

### UI 및 사용자 경험
- 다크 모드 및 라이트 모드 전환
- LocalStorage를 활용한 테마 설정 유지
- 메인 문구 타이핑 애니메이션 및 커서 효과
- 부드러운 페이지 스크롤
- 맨 위로 이동 버튼
- 스크롤 위치에 따른 헤더 스타일 변경
- IntersectionObserver를 활용한 섹션 등장 애니메이션
- CSS Grid와 auto-fit, minmax를 활용한 반응형 프로젝트 카드 배치
- 모바일 햄버거 메뉴
- Footer GitHub 프로필 링크
- 키보드 접근성을 고려한 포커스 표시

### GitHub API 연동
- GitHub REST API를 통한 저장소 데이터 조회
- async/await를 이용한 비동기 데이터 처리
- try/catch를 활용한 오류 처리
- 저장소 로딩 상태 표시
- API 요청 실패 시 오류 안내 및 재시도 기능
- 저장소 데이터가 없을 때 빈 상태 안내
- JavaScript filter와 map을 활용한 저장소 필터링 및 화면 렌더링
- GitHub 저장소 URL 검증 및 `textContent`를 활용한 안전한 DOM 렌더링
- 외부 링크에 `noopener noreferrer`를 적용해 새 탭 연결 보안 강화

### Contact 기능
- 이름, 이메일, 메시지 입력
- input 이벤트를 이용한 실시간 유효성 검사
- 이메일 형식 검사
- 오류 메시지 표시 및 자동 제거
- 제출 전 전체 입력값 검증
- Formspree를 이용한 문의 메시지 전송


## 6. HTML 구조 및 접근성

HTML5 시맨틱 태그를 활용해 웹페이지 구조를 명확하게 구성했습니다.

- `<header>`: 상단 로고와 내비게이션을 배치하는 페이지의 머리글 영역
- `<nav>`: 주요 페이지 이동 메뉴를 구분해 사용자가 탐색하기 쉽도록 구성
- `<main>`: 페이지에서 가장 중요한 주요 콘텐츠를 구분
- `<section>`: 소개, 프로젝트, 기술, GitHub, 문의 영역을 주제별로 구분
- `<article>`: 각각 독립적으로 의미를 갖는 프로젝트 콘텐츠를 표현
- `<footer>`: 저작권 및 하단 정보를 배치하는 영역

**시맨틱 태그를 선택한 이유**
- 각 영역의 역할과 의미를 HTML 구조만으로도 명확하게 전달하기 위해 사용했습니다.
- 의미에 맞는 태그를 사용하면 브라우저와 보조 기술이 콘텐츠 구조를 이해하는 데 도움이 됩니다.
- 단순한 디자인 목적의 태그 사용보다 문서의 의미와 콘텐츠의 관계를 명확하게 표현하는 것을 우선했습니다.

이미지에는 대체 텍스트(`alt`)를 적용하고, 문의 입력 요소에는 `label`을 연결했습니다.

버튼과 메뉴에는 접근성을 고려한 설명 속성을 적용했으며, 키보드 사용자를 위한 포커스 표시도 구현했습니다.


## 7. CSS 설계 및 반응형 구현

### CSS 변수 관리

`:root`에 색상, 글꼴, 간격, 그림자 변수를 정의해 디자인을 일관되게 관리했습니다.

- COLOR: 배경, 텍스트, 포인트 색상
- FONT: 본문 및 제목 글꼴
- SPACING: 콘텐츠 간격
- EFFECT: 그림자 효과

### 레이아웃

- Flexbox: 헤더 및 내비게이션 정렬
- CSS Grid: 프로젝트 및 콘텐츠 배치
- CSS Transition: 테마와 메뉴의 부드러운 변화
- Media Query: 화면 크기에 따른 레이아웃 조정

**레이아웃 방식을 선택한 이유**
- Flexbox는 요소를 한 방향으로 정렬하고 간격을 조정하기 편리해 헤더와 내비게이션에 사용했습니다.
- CSS Grid는 행과 열을 함께 제어할 수 있어 프로젝트 카드와 여러 콘텐츠를 균형 있게 배치하는 데 적합해 사용했습니다.
- 두 레이아웃의 특성에 맞게 역할을 나누어 코드의 가독성과 반응형 구성을 높였습니다.

### 반응형 화면

- 모바일: 햄버거 메뉴를 이용한 내비게이션
- 태블릿: 화면 너비에 맞춘 콘텐츠 배치
- 데스크톱: 넓은 화면에 최적화된 레이아웃

모바일 메뉴는 760px 이하에서 표시되도록 구성했습니다.

**반응형 레이아웃 설계 방식**
- 기본 CSS로 공통 레이아웃과 디자인을 구성하고, 미디어 쿼리를 통해 화면 너비에 따라 요소의 크기와 배치를 조정했습니다.
- 1100px, 760px 등의 화면 너비를 기준으로 내비게이션, 프로젝트 카드, 콘텐츠 여백을 조정해 다양한 기기에서 가독성을 유지하도록 했습니다.
- 모바일 화면에서는 햄버거 메뉴와 화면 너비에 맞는 프로젝트 카드 배치를 적용해 작은 화면에서도 편리하게 이용할 수 있도록 했습니다.

**반응형 설계의 목적**
- 다양한 화면 크기에서 콘텐츠가 잘리지 않고 자연스럽게 배치되도록 반응형 레이아웃을 적용했습니다.
- CSS Grid의 `auto-fit`, `minmax()`를 활용해 화면 너비에 따라 프로젝트 카드와 기술 아이콘의 열 수가 자동으로 조정되도록 했습니다.
- 미디어 쿼리를 통해 화면 크기에 맞는 레이아웃을 제공하고, 모바일 환경에서도 탐색과 콘텐츠 이용이 편리하도록 구성했습니다.

## 8. JavaScript 구현

JavaScript를 사용해 사용자 상호작용과 동적인 화면 기능을 구현했습니다.

- `const`, `let`을 이용한 변수 관리
- `querySelector`, `querySelectorAll`을 활용한 DOM 탐색
- `addEventListener`를 이용한 이벤트 처리
- `classList`를 이용한 클래스 제어
- `textContent`, `innerHTML`을 활용한 화면 내용 변경
- Arrow Function을 활용한 함수 및 이벤트 처리
- Destructuring을 활용한 GitHub 저장소 데이터 추출
- map, filter, forEach를 활용한 데이터 처리 및 카드 렌더링
- `async/await`와 `try/catch`를 이용한 비동기 처리
- `preventDefault()`를 이용한 기본 이벤트 제어

**이벤트 처리 방식을 선택한 이유**
- HTML에 `onclick`과 같은 인라인 이벤트를 직접 작성하지 않고 JavaScript의 `addEventListener`를 사용해 이벤트를 등록했습니다.
- HTML의 화면 구조와 JavaScript의 동작을 분리해 코드의 역할을 명확하게 하고, 수정과 유지보수가 쉽도록 했습니다.
- 필터 버튼처럼 개별 동작이 필요한 요소에 각각 이벤트를 등록해 동작을 관리했습니다.

### 상태 관리

`STATE` 객체를 활용해 테마, GitHub 저장소 데이터, 선택된 필터, 로딩 상태를 관리합니다.

상태에 따라 화면을 다시 렌더링하는 구조로 동적 콘텐츠를 구현했습니다.

**STATE 객체를 중앙에서 관리하는 이유**
- 테마, GitHub 저장소 데이터, 선택된 필터, 로딩 상태를 하나의 객체에서 관리해 현재 데이터 상태를 쉽게 파악할 수 있습니다.
- 이벤트가 발생하면 STATE를 먼저 변경하고, 렌더링 함수를 호출해 화면을 갱신합니다.
- 이벤트 발생 → STATE 변경 → 렌더링 함수 실행 → 화면 업데이트의 흐름으로 구성해 동작을 예측하고 오류를 추적하기 쉽도록 했습니다.

### IntersectionObserver

화면에 섹션이 진입했을 때 애니메이션이 실행되도록 구성했습니다.

- 관찰 기준(threshold): 0.2
- 화면에 진입한 섹션에 visible 클래스를 적용
- 애니메이션 실행 후 해당 요소 관찰 중단

## 9. 폴더 구조

```text
G-ONG-Portfolio-New/
│
├── index.html
├── README.md
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
└── images/
    ├── hero-cats-reference.png
    ├── about-cat.png
    ├── mission1-web.png
    ├── animal-game.gif
    ├── mission3-npu.png
    ├── ai-healthcare.png
    ├── gong-portfolio.png
    ├── skill-html.png
    ├── skill-css.png
    ├── skill-javascript.png
    ├── skill-python.png
    ├── skill-git.png
    ├── skill-github.png
    ├── skill-docker.png
    ├── skill-json.png
    ├── skill-ai.png
    ├── skill-rag.png
    ├── skill-vscode.png
    ├── 01-desktop.png
    ├── 02-mobile.png
    └── 03-dark-mode.png

```

## 10. 파일별 역할

| 파일 | 역할 |
|---|---|
| `index.html` | 웹페이지 콘텐츠와 시맨틱 구조 |
| `css/style.css` | 디자인, 레이아웃, 반응형 및 애니메이션 |
| `js/script.js` | 이벤트, 테마, GitHub API, 폼 검증 |
| `images/` | 프로젝트 및 기술 관련 이미지 |

## 11. 실행 방법

1. GitHub 저장소를 다운로드하거나 복제합니다.
2. 프로젝트 폴더를 Visual Studio Code에서 엽니다.
3. Live Server 확장 프로그램을 사용해 `index.html`을 실행합니다.
4. 브라우저에서 반응형 화면과 기능을 확인합니다.

## 12. 배포

- 배포 방식: GitHub Pages
- 배포 URL: https://yuu7708.github.io/G-ONG-Portfolio-New/

## 13. 제작 목적 및 배운 점

이번 프로젝트를 통해 HTML, CSS, JavaScript를 활용한 웹사이트 제작 과정을 경험했습니다.

단순히 화면을 구성하는 것에서 나아가 반응형 레이아웃, DOM 조작, 이벤트 처리, API 연동, 비동기 데이터 처리, 입력값 검증 및 사용자 경험 개선 방법을 학습했습니다.

또한 기존에 학습한 프로젝트들을 하나의 포트폴리오로 정리하며 프로젝트를 구조화하고 소개하는 경험을 쌓았습니다.

## 14. 화면 미리보기

### Desktop
![Desktop Preview](images/01-desktop.png)

### Mobile
![Mobile Preview](images/02-mobile.png)

### Dark Mode
![Dark Mode Preview](images/03-dark-mode.png)

**Always Growing, Always Creating.**

© 2026 G.ONG. All Rights Reserved.