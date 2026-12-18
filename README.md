# 1-1. 나를 소개하는 웹페이지

## G.ONG 개인 포트폴리오

**G.ONG 개인 포트폴리오 웹사이트**

나의 학습 과정과 프로젝트, 기술 역량을 소개하기 위해 제작한 반응형 개인 포트폴리오입니다.

검정색을 기본으로 보라색의 은은한 빛과 샴페인 골드 포인트를 활용해 우주적이고 고급스러운 분위기를 표현했습니다.

## 1. 프로젝트 소개

- **프로젝트명:** G.ONG 개인 포트폴리오
- **목적:** 학습 과정과 프로젝트, 기술 역량을 소개하는 개인 웹사이트 제작
- **제작 방식:** HTML, CSS, JavaScript를 활용한 순수 프론트엔드 구현
- **배포 주소:** https://yuu7708.github.io/G-ONG-Portfolio-New/

## 2. 사용 기술

| 구분 | 기술 |
|---|---|
| 웹 개발 | HTML5, CSS3, JavaScript (ES6+) |
| 데이터 연동 | GitHub REST API, JSON |
| 비동기 처리 | Fetch API, async/await |
| 폼 전송 | Formspree |
| 개발 도구 | Visual Studio Code, Git, GitHub |
| 기타 학습 기술 | Python, Docker, AI, RAG, NER |

## 3. 주요 화면 및 구성

- **Home:** 포트폴리오의 핵심 메시지와 소개 문구
- **Projects:** 주요 프로젝트 카드와 GitHub API로 불러온 저장소 목록
- **About:** 자기소개 및 학습 방향
- **Skills:** 아이콘 이미지로 표현한 기술 및 역량
- **Contact:** 입력값 검증과 Formspree를 활용한 문의 폼

GitHub 메뉴는 별도의 독립 섹션이 아니라 **Projects 섹션 안의 GitHub 저장소 영역**으로 연결됩니다.

## 4. 주요 프로젝트

| 프로젝트 | 사용 기술 | 설명 |
|---|---|---|
| Mission 1 - Web | HTML, CSS, Docker | 웹 페이지 구성 및 Docker 환경 실습 |
| Animal Quiz Game | Python, OOP, JSON | 객체지향 프로그래밍과 JSON 파일 저장을 활용한 퀴즈 게임 |
| Mission 3 - Mini NPU Simulator | Python, MAC, JSON | 행렬 연산과 MAC 연산을 구현하고 결과를 JSON으로 관리하는 미니 NPU 시뮬레이터 |
| AI Healthcare Communication | AI, RAG, NER | 청각장애인의 의료 의사소통을 돕기 위한 AI 기반 서비스 기획 |
| G.ONG Portfolio | HTML, CSS, JavaScript | 반응형 개인 포트폴리오 웹사이트 |

※ Mini NPU Simulator와 AI Healthcare Communication은 서로 다른 프로젝트입니다.

## 5. 주요 기능

### 화면 및 사용자 경험
- 반응형 레이아웃을 적용해 PC와 모바일 환경 지원
- 다크 모드와 라이트 모드 전환
- `localStorage`를 활용해 사용자가 선택한 테마 유지
- 타이핑 효과가 적용된 메인 문구
- 부드러운 스크롤 이동
- 스크롤 위치에 따라 헤더 스타일 변경
- 일정 위치 이후 나타나는 맨 위로 이동 버튼
- 모바일 화면에서 햄버거 메뉴 제공
- `IntersectionObserver`를 활용한 섹션 등장 효과
- 키보드 사용자를 위한 `:focus-visible` 스타일

### GitHub API 연동
- GitHub REST API를 사용해 저장소 데이터 불러오기
- `fetch`와 `async/await`를 활용한 비동기 데이터 처리
- 로딩 상태 표시
- API 요청 실패 시 오류 안내 및 재시도 기능
- 저장소 데이터가 없을 때 빈 상태 안내
- 카테고리 필터를 통한 저장소 목록 구분
- `filter()`와 `map()`을 활용한 데이터 처리
- 저장소 링크의 URL을 확인한 뒤 카드 생성
- `textContent`를 활용한 텍스트 출력으로 안전한 DOM 구성
- 외부 링크에 `noopener noreferrer` 적용

### Contact 폼
- 이름, 이메일, 메시지 입력값 검증
- 필수 항목 누락 및 이메일 형식 오류 안내
- Formspree를 통한 문의 내용 전송
- 전송 성공 및 실패 상태 안내

## 6. HTML 구현

- `header`, `nav`, `main`, `section`, `footer` 등 시맨틱 태그 활용
- 문서 언어를 한국어로 설정
- 문자 인코딩과 모바일 화면 설정
- 섹션별 `id`를 사용해 메뉴 이동 연결
- 이미지에 대체 텍스트(`alt`) 적용
- 입력 요소에 라벨 및 접근성 속성 적용

## 7. CSS 구현

- `:root`의 CSS 변수를 활용해 색상과 디자인 값 관리
- Flexbox와 CSS Grid를 활용한 레이아웃 구성
- `auto-fit`, `minmax()`를 활용한 카드 배치
- 색상, 간격, 테두리 등 공통 스타일 관리
- `transition`을 활용한 화면 전환 효과
- 미디어 쿼리를 활용한 반응형 화면 구성
- 주요 반응형 기준: `1024px`, `768px`, `600px`, `420px`
- 다크 모드와 라이트 모드에 맞는 색상 체계 적용

## 8. JavaScript 구현

JavaScript를 사용해 사용자 상호작용과 동적인 화면 기능을 구현했습니다.

- `const`, `let`을 이용한 변수 관리
- `querySelector`, `querySelectorAll`을 활용한 DOM 탐색
- `addEventListener`를 이용한 이벤트 처리
- `classList`를 활용한 클래스 변경
- `textContent` 등을 활용한 화면 내용 변경
- 화살표 함수와 구조 분해 할당 활용
- `map()`, `filter()`, `forEach()`를 활용한 배열 데이터 처리
- `async/await`를 활용한 비동기 처리
- `preventDefault()`를 활용한 기본 동작 제어

### STATE 객체를 통한 상태 관리

테마, GitHub 저장소 데이터, 선택된 필터, 로딩 상태 등을 `STATE` 객체에서 관리하도록 구성했습니다.

상태가 변경되면 관련 화면을 다시 렌더링하는 방식으로 동작합니다.

**이벤트 처리 흐름**

1. 사용자가 버튼이나 메뉴를 조작합니다.
2. 이벤트 리스너가 동작합니다.
3. `STATE` 객체의 값을 변경합니다.
4. 렌더링 함수를 호출해 화면을 갱신합니다.

### IntersectionObserver

`IntersectionObserver`를 사용해 섹션이 화면에 들어오는 시점을 감지하고 등장 효과를 적용했습니다. 관찰 기준은 `threshold: 0.2`로 설정했습니다.

## 9. 프로젝트 폴더 구조

```text
G-ONG-Portfolio-New/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 01-desktop.png
    ├── 02-mobile.png
    ├── 03-dark-mode.png
    └── 기타 이미지 파일
```

## 10. 실행 방법

1. GitHub 저장소를 다운로드하거나 복제합니다.
2. Visual Studio Code에서 프로젝트 폴더를 엽니다.
3. `index.html` 파일을 Live Server로 실행합니다.
4. 브라우저에서 포트폴리오 화면과 기능을 확인합니다.

## 11. GitHub Pages 배포

GitHub 저장소의 Settings에서 Pages를 설정하고 `main` 브랜치의 파일을 배포했습니다.

- **GitHub 저장소:** https://github.com/yuu7708/G-ONG-Portfolio-New
- **배포 사이트:** https://yuu7708.github.io/G-ONG-Portfolio-New/

## 12. 미리보기

### Desktop
![데스크톱 화면](images/01-desktop.png)

### Mobile
![모바일 화면](images/02-mobile.png)

### Dark Mode
![다크 모드 화면](images/03-dark-mode.png)

## 13. 프로젝트를 통해 배운 점

HTML, CSS, JavaScript를 활용해 웹 페이지의 구조와 디자인, 사용자 상호작용을 직접 구현했습니다.

GitHub API를 연동하면서 외부 데이터를 비동기 방식으로 불러오고, 로딩·오류·빈 상태를 구분해 처리하는 방법을 익혔습니다.

또한 `STATE` 객체를 이용한 상태 관리, 이벤트 처리와 화면 렌더링의 관계, 반응형 레이아웃과 접근성을 고려한 웹 페이지 구성 방법을 학습했습니다.

작업 과정에서 발생한 오류를 확인하고 수정하면서 코드의 구조와 동작 원리를 이해하는 경험을 쌓았습니다.
