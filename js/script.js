
// ================================
// G.ONG PORTFOLIO JAVASCRIPT
// ================================


// 1. DARK MODE TOGGLE

const themeToggle = document.getElementById('themeToggle');

if (themeToggle) {
    themeToggle.addEventListener('click', function () {
        document.body.classList.toggle('light-mode');

        if (document.body.classList.contains('light-mode')) {
            themeToggle.textContent = '☀';
            themeToggle.setAttribute('aria-label', '다크 모드로 전환');
        } else {
            themeToggle.textContent = '☾';
            themeToggle.setAttribute('aria-label', '라이트 모드로 전환');
        }
    });
}


// 2. SCROLL TO TOP BUTTON

const scrollTopButton = document.getElementById('scrollTop');

if (scrollTopButton) {
    window.addEventListener('scroll', function () {
        if (window.scrollY > 300) {
            scrollTopButton.classList.add('show');
        } else {
            scrollTopButton.classList.remove('show');
        }
    });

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

if (githubRepos) {

    fetch('https://api.github.com/users/yuu7708/repos?sort=updated&per_page=100')
        .then(function (response) {
            if (!response.ok) {
                throw new Error('GitHub 정보를 불러오지 못했습니다.');
            }

            return response.json();
        })
        .then(function (repositories) {

            githubRepos.innerHTML = '';

            repositories.forEach(function (repo) {

                const repoCard = document.createElement('a');

                repoCard.className = 'github-repo-card';
                repoCard.href = repo.html_url;
                repoCard.target = '_blank';
                repoCard.rel = 'noopener noreferrer';

                const repoName = document.createElement('h3');
                repoName.textContent = repo.name;

                repoCard.appendChild(repoName);

                // 설명이 있는 저장소만 표시
                if (repo.description) {
                    const repoDescription = document.createElement('p');
                    repoDescription.textContent = repo.description;
                    repoCard.appendChild(repoDescription);
                }

                // 언어 정보가 있는 저장소만 표시
                if (repo.language) {
                    const repoLanguage = document.createElement('span');
                    repoLanguage.textContent = repo.language;
                    repoCard.appendChild(repoLanguage);
                }

                // 저장소 이름과 주제를 이용한 분류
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

                repoCard.dataset.categories = categories.join(' ');

                githubRepos.appendChild(repoCard);
            });

            if (repositories.length === 0) {
                githubRepos.textContent = '표시할 저장소가 없습니다.';
            }

            // 필터 버튼 작동
            filterButtons.forEach(function (button) {

                button.addEventListener('click', function () {

                    const selectedFilter = button.dataset.filter;

                    filterButtons.forEach(function (item) {
                        item.classList.remove('active');
                    });

                    button.classList.add('active');

                    const repoCards = githubRepos.querySelectorAll('.github-repo-card');

                    repoCards.forEach(function (card) {

                        const categories = card.dataset.categories.split(' ');

                        if (
                            selectedFilter === 'all' ||
                            categories.includes(selectedFilter)
                        ) {
                            card.style.display = 'block';
                        } else {
                            card.style.display = 'none';
                        }
                    });
                });
            });
        })
        .catch(function (error) {
            console.error(error);

            githubRepos.textContent =
                'GitHub 저장소를 불러오지 못했습니다. GitHub에서 직접 확인해 주세요.';
        });
}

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

