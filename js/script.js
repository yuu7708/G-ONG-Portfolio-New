// ================================
// G.ONG PORTFOLIO JAVASCRIPT
// ================================



// ================================
// 1. STATE MANAGEMENT
// ================================

const STATE = {
   theme: localStorage.getItem('gong-theme') ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'),
    repositories: [],
    selectedFilter: 'all',
    isLoading: false
};


// ================================
// 2. DARK MODE TOGGLE
// ================================

const themeToggle = document.getElementById('themeToggle');

function applyTheme() {
    document.documentElement.dataset.theme = STATE.theme;
    document.body.classList.toggle(
        'light-mode',
        STATE.theme === 'light'
    );

    if (themeToggle) {
        themeToggle.textContent =
            STATE.theme === 'light' ? '☀' : '☾';

        themeToggle.setAttribute(
            'aria-label',
            STATE.theme === 'light'
                ? '다크 모드로 전환'
                : '라이트 모드로 전환'
        );
    }
}

// 페이지를 열 때 저장된 테마 적용
applyTheme();
// 시스템 테마 변경 감지
window.matchMedia('(prefers-color-scheme: dark)')
    .addEventListener('change', (event) => {
        if (!localStorage.getItem('gong-theme')) {
            STATE.theme = event.matches ? 'dark' : 'light';
            applyTheme();
        }
    });

// 테마 버튼 클릭 이벤트
if (themeToggle) {
    themeToggle.addEventListener('click', function () {
        STATE.theme =
            STATE.theme === 'dark' ? 'light' : 'dark';

        localStorage.setItem('gong-theme', STATE.theme);

        applyTheme();
    });
}
 
// ================================
// 3. MOBILE HAMBURGER MENU
// ================================

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

if (menuToggle && mainNav) {

    menuToggle.addEventListener('click', function () {
        const isActive = mainNav.classList.toggle('active');

        menuToggle.textContent = isActive ? '✕' : '☰';

        menuToggle.setAttribute(
            'aria-expanded',
            String(isActive)
        );

        menuToggle.setAttribute(
            'aria-label',
            isActive ? '메뉴 닫기' : '메뉴 열기'
        );
    });

    mainNav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            mainNav.classList.remove('active');

            menuToggle.textContent = '☰';
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', '메뉴 열기');
        });
    });
}



// 2. SCROLL TO TOP BUTTON + HEADER SCROLL EFFECT

const scrollTopButton = document.getElementById('scrollTop');
const header = document.querySelector('.header');

window.addEventListener('scroll', function () {
    // 맨 위로 이동 버튼
    if (scrollTopButton) {
        if (window.scrollY > 300) {
            scrollTopButton.classList.add('show');
        } else {
            scrollTopButton.classList.remove('show');
        }
    }

    // 헤더 스크롤 효과
    if (header) {
        header.classList.toggle('scrolled', window.scrollY > 60);
    }
});

if (scrollTopButton) {
    scrollTopButton.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}



// 3. SMOOTH SCROLL

const navigationLinks = document.querySelectorAll('a[href^="#"]');

navigationLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {
        const targetId = link.getAttribute('href');

        if (targetId === '#') {
            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            return;
        }

        const target = document.querySelector(targetId);

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


// 4. PROJECT CARD HOVER EFFECT

const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(function (card) {
    card.addEventListener('mouseenter', function () {
        card.classList.add('gong-hover');
    });

    card.addEventListener('mouseleave', function () {
        card.classList.remove('gong-hover');
    });
});



// 5. PROJECT GRID
// 프로젝트 카드는 CSS Grid로 자동 배치됩니다.

// 6. GITHUB REPOSITORIES + FILTER

const githubRepos = document.getElementById('github-repos');
const filterButtons = document.querySelectorAll('.filter-btn');
const githubRetry = document.getElementById('githubRetry');




// GitHub 저장소 카드 렌더링
const renderRepositories = () => {
    if (!githubRepos) return;

    const filteredRepos = STATE.repositories.filter((repo) => {
        return (
            STATE.selectedFilter === 'all' ||
            repo.categories.includes(STATE.selectedFilter)
        );
    });

    // 기존 카드 초기화
    githubRepos.replaceChildren();
    document.getElementById('repoCount').textContent =
        `공개 저장소 ${STATE.repositories.length}개 · 현재 표시 ${filteredRepos.length}개`;

    // 저장소 데이터 자체가 없는 경우
    if (STATE.repositories.length === 0) {
        githubRepos.textContent = '표시할 프로젝트가 없습니다.';
        return;
    }

    // 저장소는 있지만 선택한 카테고리에 해당하는 항목이 없는 경우
    if (filteredRepos.length === 0) {
        githubRepos.textContent = '선택한 카테고리에 저장소가 없습니다.';
        return;
    }

    // 저장소 데이터를 카드 요소로 변환
    const cards = filteredRepos.map((repo) => {
        const {
            name,
            description,
            language,
            html_url
        } = repo;

        const card = document.createElement('a');
        card.className = 'github-repo-card';

        // GitHub 주소 검증
        try {
            const repoUrl = new URL(html_url);

            if (
                repoUrl.protocol !== 'https:' ||
                repoUrl.hostname !== 'github.com'
            ) {
                return null;
            }

            card.href = repoUrl.href;
        } catch (error) {
            return null;
        }

        card.target = '_blank';
        card.rel = 'noopener noreferrer';

        card.innerHTML = `
            <h3></h3>
            <p></p>
            <div class="repo-meta"></div>
        `;
        const title = card.querySelector('h3');
        title.textContent = name || '이름 없는 저장소';

        const summaries = {
            'Mission1-Web': 'Docker와 Nginx로 실행하는 웹 페이지',
            'Mission2-Animal-Quiz': '직접 문제를 추가하고 최고 점수를 저장하는 동물 퀴즈',
            'Mission3-Mini-NPU': '숫자 연산으로 도형 패턴을 구별하는 미니 NPU',
            'Python-Git-2-1-Money-Manager': '수입과 지출을 기록하고 월별 예산을 관리하는 콘솔 가계부',
            'G-ONG-Portfolio-New': '일식 인트로와 GitHub 연동을 담은 개인 포트폴리오'
        };
        const summary = card.querySelector('p');
        summary.textContent = summaries[name] || description || 'GitHub에서 코드와 변경 기록 보기';
        const meta = card.querySelector('.repo-meta');
        const lang = document.createElement('span');
        lang.textContent = language || '언어 미분류';
        meta.append(lang);
        if (repo.updated_at) {
            const stamp = document.createElement('time');
            stamp.dateTime = repo.updated_at;
            stamp.textContent = '업데이트 ' + new Date(repo.updated_at).toLocaleDateString('ko-KR');
            meta.append(stamp);
        }
        return card;
    });

    // 유효한 카드만 화면에 표시
    cards
        .filter((card) => card !== null)
        .forEach((card) => githubRepos.appendChild(card));
    if (STATE.selectedFilter === 'all') {
        const next = document.createElement('aside');
        next.className = 'coming-next';
        const heading = document.createElement('strong');
        heading.textContent = 'More to Come.';
        next.append(heading, '새로운 프로젝트를 완성할 때마다 이곳에 기록할게요.');
        githubRepos.append(next);
    }
};


// GitHub API 데이터 불러오기
let loadedRepos=false;
async function loadRepositories() {
    if (!githubRepos) return;

    STATE.isLoading = true;

    if (githubRetry) {
        githubRetry.hidden = true;
    }

    loadedRepos=false;
    document.getElementById('repoCount').textContent='';
    githubRepos.innerHTML =
        '<p class="github-loading"  role="status">GitHub 저장소를 불러오는 중입니다...</p>';

    try {
        const response = await fetch(
        'https://api.github.com/users/yuu7708/repos?sort=updated&per_page=100'
        );

        if (response.status === 403 || response.status === 429) {
    throw new Error('GitHub API 요청 제한 또는 접근 제한이 발생했습니다. 잠시 후 다시 시도해 주세요.');
}

if (!response.ok) {
    throw new Error('GitHub API 요청에 실패했습니다.');
}

        const repositories = await response.json();
        let next = response;
        let page = 1;
        while ((next.headers.get('Link') || '').includes('rel="next"')) {
            next = await fetch('https://api.github.com/users/yuu7708/repos?sort=updated&per_page=100&page=' + (++page));
            if (next.status === 403 || next.status === 429) {
    throw new Error('GitHub API 요청 제한 또는 접근 제한이 발생했습니다. 잠시 후 다시 시도해 주세요.');
}

if (!next.ok) {
    throw new Error('GitHub API 요청에 실패했습니다.');
}
            repositories.push(...await next.json());
        }
        loadedRepos = true;
        STATE.repositories = repositories.map(function (repo) {
            const repoNameLower = repo.name.toLowerCase();
            const repoTopics = repo.topics || [];
            const categories = [];

            if (
                repoNameLower.includes('mission1') ||
                repoTopics.includes('web') ||
                repo.language === 'HTML' ||
                repo.language === 'CSS'
            ) {
                categories.push('web');
            }

            if (
                repo.language === 'Python' ||
                repoNameLower.includes('animal-quiz') ||
                repoNameLower.includes('mini-npu')
            ) {
                categories.push('python');
            }

            if (
                repoNameLower.includes('mission1') ||
                repoTopics.includes('docker')
            ) {
                categories.push('docker');
            }

            return {
                ...repo,
                categories: categories
            };
        });

        STATE.isLoading = false;
        renderRepositories();

    } catch (error) {
        console.error(error);

        STATE.isLoading = false;

        const errorMessage = document.createElement('p');
errorMessage.classList.add('github-error');
errorMessage.setAttribute('role', 'alert');

errorMessage.textContent =
    error.message.startsWith('GitHub API')
        ? error.message
        : 'GitHub 저장소를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.';

githubRepos.replaceChildren(errorMessage);

        if (githubRetry) {
            githubRetry.hidden = false;
        }
    }
}

// 카테고리 필터 이벤트
filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
        STATE.selectedFilter = button.dataset.filter;

        filterButtons.forEach(function (item) {
            item.classList.remove('active');
        });

        button.classList.add('active');
        if (!loadedRepos) return;

        renderRepositories();
    });
});

// 재시도 버튼
if (githubRetry) {
    githubRetry.addEventListener('click', loadRepositories);
}

// 최초 실행
loadRepositories();


// 7. CURRENT YEAR

const copyright = document.querySelector('.copyright');

if (copyright) {
    copyright.textContent =
        `© ${new Date().getFullYear()} G.ONG. All Rights Reserved.`;
}

// 8. TYPING EFFECT


const typingText = document.getElementById('typing-text');

if (typingText) {
    const firstMessage = 'Learning, Growing, ';
    const secondMessage = 'Creating.';

    let index = 0;

    typingText.textContent = '';

    function typeFirstPart() {
        if (index < firstMessage.length) {
            typingText.textContent += firstMessage.charAt(index);
            index++;

            setTimeout(typeFirstPart, 100);
        } else {
            const highlight = document.createElement('span');
            highlight.className = 'reality-highlight';
            typingText.appendChild(highlight);

            let secondIndex = 0;

            function typeSecondPart() {
                if (secondIndex < secondMessage.length) {
                    highlight.textContent += secondMessage.charAt(secondIndex);
                    secondIndex++;

                    setTimeout(typeSecondPart, 100);
                }
            }

            typeSecondPart();
        }
    }

       if (document.documentElement.classList.contains('intro-open')) {
        document.addEventListener('gong:intro-finished', typeFirstPart, { once: true });
    } else {
        typeFirstPart();
    }
}

// ================================
// 9. CONTACT FORM LIVE VALIDATION
// ================================

const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');

    function validateName() {
        if (!nameInput.value.trim()) {
            nameError.textContent = '이름을 입력해 주세요.';
            return false;
        }

        nameError.textContent = '';
        return true;
    }

    function validateEmail() {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailInput.value.trim()) {
            emailError.textContent = '이메일을 입력해 주세요.';
            return false;
        }

        if (!emailPattern.test(emailInput.value.trim())) {
            emailError.textContent = '올바른 이메일 주소를 입력해 주세요.';
            return false;
        }

        emailError.textContent = '';
        return true;
    }

    function validateMessage() {
        if (!messageInput.value.trim()) {
            messageError.textContent = '메시지를 입력해 주세요.';
            return false;
        }

        messageError.textContent = '';
        return true;
    }

    // 입력할 때마다 실시간 검사
    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
    messageInput.addEventListener('input', validateMessage);

    
// 제출하기 전에 전체 검사 및 전송 결과 확인
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', async function (event) {
    event.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    if (!isNameValid || !isEmailValid || !isMessageValid) {
        return;
    }

    try {
        const response = await fetch(contactForm.action, {
            method: 'POST',
            body: new FormData(contactForm),
            headers: {
                Accept: 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('전송에 실패했습니다.');
        }

        if (formSuccess) {
            formSuccess.textContent =
                '메시지가 성공적으로 전송되었습니다. 감사합니다!';
        }

        contactForm.reset();

    } catch (error) {
        if (formSuccess) {
            formSuccess.textContent =
                '메시지 전송에 실패했습니다. 잠시 후 다시 시도해 주세요.';
        }
    }
});

}


// ================================
// 10. INTERSECTION OBSERVER
// ================================

const observerOptions = {
    threshold: 0.2
};

const sectionObserver = new IntersectionObserver(
    function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    },
    observerOptions
);

document.querySelectorAll('.section').forEach(function (section) {
    sectionObserver.observe(section);
});

/* GONG details v1 */
;(() => {
 const colors = new Map(Object.entries({Python:'#579bd2',HTML:'#ed704b',CSS:'#a186e8',JavaScript:'#e0bf48',TypeScript:'#398ad0',Dockerfile:'#32a5df'}));
 const list = document.querySelector('#github-repos');
 const seen = new WeakSet();
 const enter = new IntersectionObserver(entries => {
   let i = 0;
   for(const {target,isIntersecting} of entries){
     if(!isIntersecting) continue;
     enter.unobserve(target);
     target.classList.add(`gong-delay-${Math.min(i++,5)}`);
     target.classList.add('gong-enter');
   }
 });
 function watch(card){
   if(seen.has(card)) return;
   seen.add(card);
   const label = card.querySelector('.repo-meta span');
   if(label) {
      const language = label.textContent.trim();
      if(colors.has(language)) label.classList.add(`gong-lang-${language.toLowerCase()}`);
    }
   enter.observe(card);
 }
 document.querySelectorAll('.project-card').forEach(watch);
 if(list){
   const update = () => list.querySelectorAll('.github-repo-card').forEach(watch);
   new MutationObserver(update).observe(list,{childList:true,subtree:true});
   update();
 }
 const cat = document.querySelector('.about img.about-cat');
 if(cat){
   const frame = document.createElement('div');
   frame.className = 'about-cat gong-rest';
   cat.before(frame);
   frame.append(cat);
   const back = cat.cloneNode(false);
   back.className = 'gong-back';
   back.alt = '';
   back.removeAttribute('id');
   back.setAttribute('aria-hidden','true');
   frame.append(back);
 }
 const line = document.createElement('progress');
 line.max = 1;
 line.value = 0;
 line.className='gong-progress';
 line.setAttribute('aria-hidden','true');
 document.body.append(line);
 let pending=false;
 function draw(){
   const range=document.documentElement.scrollHeight-innerHeight;
   line.value = Math.max(0,Math.min(1,scrollY/Math.max(1,range)));
   pending=false;
 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(draw)}}
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',schedule);
 if(window.ResizeObserver) new ResizeObserver(schedule).observe(document.body);
 draw();
})();
