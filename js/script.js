
// ================================
// G.ONG PORTFOLIO JAVASCRIPT
// ================================



// ================================
// 1. STATE MANAGEMENT
// ================================

const STATE = {
    theme: localStorage.getItem('gong-theme') || 'dark',
    repositories: [],
    selectedFilter: 'all',
    isLoading: false
};


// ================================
// 2. DARK MODE TOGGLE
// ================================

const themeToggle = document.getElementById('themeToggle');

function applyTheme() {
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
        card.style.zIndex = '2';
    });

    card.addEventListener('mouseleave', function () {
        card.style.zIndex = '1';
    });
});


// 5. PROJECT SLIDER

const projectTrack = document.getElementById('projectTrack');
const projectPrev = document.getElementById('projectPrev');
const projectNext = document.getElementById('projectNext');
const projectCurrent = document.getElementById('projectCurrent');

if (projectTrack && projectPrev && projectNext) {

    function getProjectStep() {
        const firstCard = projectTrack.querySelector('.project-card');

        if (!firstCard) return 0;

        const cardStyle = window.getComputedStyle(firstCard);
        const cardWidth = firstCard.getBoundingClientRect().width;
        const gap = parseFloat(window.getComputedStyle(projectTrack).gap) || 0;

        return cardWidth + gap;
    }

    function updateProjectCounter() {
        const step = getProjectStep();

        if (!step || !projectCurrent) return;

        const currentIndex = Math.round(projectTrack.scrollLeft / step) + 1;

        projectCurrent.textContent = String(
            Math.min(currentIndex, projectTrack.children.length)
        ).padStart(2, '0');
    }

    projectNext.addEventListener('click', function () {
        projectTrack.scrollBy({
            left: getProjectStep(),
            behavior: 'smooth'
        });
    });

    projectPrev.addEventListener('click', function () {
        projectTrack.scrollBy({
            left: -getProjectStep(),
            behavior: 'smooth'
        });
    });

    projectTrack.addEventListener('scroll', updateProjectCounter);

    window.addEventListener('resize', updateProjectCounter);

    updateProjectCounter();
}





// 6. GITHUB REPOSITORIES + FILTER

const githubRepos = document.getElementById('github-repos');
const filterButtons = document.querySelectorAll('.filter-btn');
const githubRetry = document.getElementById('githubRetry');


// GitHub 저장소 카드 렌더링
function renderRepositories() {
    if (!githubRepos) return;

    const filteredRepos = STATE.repositories.filter(function (repo) {
        return (
            STATE.selectedFilter === 'all' ||
            repo.categories.includes(STATE.selectedFilter)
        );
    });

    // 기존 카드 초기화
    githubRepos.replaceChildren();

    if (filteredRepos.length === 0) {
        githubRepos.textContent = '선택한 카테고리에 저장소가 없습니다.';
        return;
    }

    // 저장소 카드 생성
    filteredRepos.forEach(function (repo) {
        const card = document.createElement('a');
        card.className = 'github-repo-card';

        // GitHub 주소 검증
        try {
            const repoUrl = new URL(repo.html_url);

            if (
                repoUrl.protocol !== 'https:' ||
                repoUrl.hostname !== 'github.com'
            ) {
                return;
            }

            card.href = repoUrl.href;
        } catch (error) {
            return;
        }

        card.target = '_blank';
        card.rel = 'noopener noreferrer';

        const title = document.createElement('h3');
        title.textContent = repo.name || '이름 없는 저장소';
        card.appendChild(title);

        if (repo.description) {
            const description = document.createElement('p');
            description.textContent = repo.description;
            card.appendChild(description);
        }

        if (repo.language) {
            const language = document.createElement('span');
            language.textContent = repo.language;
            card.appendChild(language);
        }

        githubRepos.appendChild(card);
    });
}


// GitHub API 데이터 불러오기
async function loadRepositories() {
    if (!githubRepos) return;

    STATE.isLoading = true;

    if (githubRetry) {
        githubRetry.hidden = true;
    }

    githubRepos.innerHTML =
        '<p class="github-loading" role="status">GitHub 저장소를 불러오는 중입니다...</p>';

    try {
        const response = await fetch(
            'https://api.github.com/users/yuu7708/repos?sort=updated&per_page=100'
        );

        if (!response.ok) {
            throw new Error('GitHub API 요청에 실패했습니다.');
        }

        const repositories = await response.json();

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

        githubRepos.innerHTML =
            '<p class="github-error" role="alert">GitHub 저장소를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</p>';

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
    const firstMessage = 'Building Ideas Into ';
    const secondMessage = 'Reality.';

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

    typeFirstPart();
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
