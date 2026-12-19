// 프로젝트 데이터 (실제 정보로 교체하세요. image는 샘플 이미지 주소)
const projects = [
  {
    name: '개인 포트폴리오',
    image: 'https://picsum.photos/seed/portfolio/600/360',
    description: '반응형 레이아웃과 다크모드를 지원하는 개인 웹사이트입니다.',
    tech: ['HTML', 'Tailwind CSS', 'JavaScript'],
    githubUrl: '#',
    demoUrl: '#',
  },
  {
    name: '할 일 관리 앱',
    image: 'https://picsum.photos/seed/todo/600/360',
    description: '로컬 스토리지에 데이터를 저장하는 간단한 투두 리스트 앱입니다.',
    tech: ['React', 'JavaScript'],
    githubUrl: '#',
    demoUrl: '#',
  },
  {
    name: '날씨 대시보드',
    image: 'https://picsum.photos/seed/weather/600/360',
    description: '공개 API로 도시별 날씨를 조회하고 차트로 보여주는 서비스입니다.',
    tech: ['JavaScript', 'REST API', 'Chart.js'],
    githubUrl: '#',
    demoUrl: '#',
  },
];

// JS가 동작함을 CSS에 알림 (reveal 애니메이션은 JS가 있을 때만 적용)
document.documentElement.classList.add('js');

// 문자열을 HTML에 안전하게 넣기 위한 이스케이프
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// 프로젝트 카드 렌더링
function renderProjects() {
  const container = document.getElementById('project-list');
  container.innerHTML = projects
    .map(
      (project) => `
      <article class="card flex flex-col overflow-hidden !p-0">
        <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.name)} 썸네일" loading="lazy" width="600" height="360" class="aspect-[5/3] w-full bg-slate-200 object-cover dark:bg-slate-700" />
        <div class="flex flex-1 flex-col p-5">
        <h3 class="text-lg font-bold">${escapeHtml(project.name)}</h3>
        <p class="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-400">${escapeHtml(project.description)}</p>
        <div class="mt-3 flex flex-wrap gap-2">
          ${project.tech.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
        </div>
        <div class="mt-4 flex gap-4 text-sm font-semibold text-brand-600 dark:text-brand-500">
          <a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener noreferrer">데모</a>
        </div>
        </div>
      </article>`
    )
    .join('');
}

// 다크모드 토글
function initThemeToggle() {
  const root = document.documentElement;
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const isDark = root.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
}

// 모바일 햄버거 메뉴
function initMobileMenu() {
  const button = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');

  const setOpen = (open) => {
    menu.classList.toggle('hidden', !open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  };

  button.addEventListener('click', () => setOpen(menu.classList.contains('hidden')));
  // 메뉴 항목을 누르면 닫기
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
}

// 스크롤 효과: 섹션 등장, 스킬 바, 네비게이션 하이라이트
function initScrollEffects() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const skillBars = document.querySelectorAll('.skill-bar');

  const fillSkillBars = (section) => {
    section.querySelectorAll('.skill-bar').forEach((bar) => {
      bar.style.width = `${bar.dataset.level}%`;
    });
  };

  // 섹션이 화면에 들어오면 나타나게 함
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        fillSkillBars(entry.target);
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );
  document.querySelectorAll('.reveal').forEach((el) => {
    if (reduceMotion) {
      el.classList.add('visible');
      fillSkillBars(el);
    } else {
      revealObserver.observe(el);
    }
  });

  // 현재 보고 있는 섹션의 네비게이션 링크 강조
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );
  sections.forEach((section) => navObserver.observe(section));
}

// 맨 위로 가기 버튼
function initToTop() {
  const button = document.getElementById('to-top');
  window.addEventListener(
    'scroll',
    () => button.classList.toggle('show', window.scrollY > 400),
    { passive: true }
  );
  button.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// PDF 저장(인쇄) 및 이메일 복사
function initActions() {
  document.getElementById('print-btn').addEventListener('click', () => window.print());

  // 인쇄 직전에 아직 보이지 않은 섹션과 스킬 바를 모두 채움
  window.addEventListener('beforeprint', () => {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
    document.querySelectorAll('.skill-bar').forEach((bar) => {
      bar.style.width = `${bar.dataset.level}%`;
    });
  });

  const status = document.getElementById('copy-status');
  document.getElementById('copy-email').addEventListener('click', async () => {
    const email = document.getElementById('email-text').textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
      status.textContent = '이메일 주소를 복사했습니다.';
    } catch (error) {
      status.textContent = '복사에 실패했습니다. 직접 선택해서 복사해 주세요.';
    }
    setTimeout(() => (status.textContent = ''), 2500);
  });
}

renderProjects();
initThemeToggle();
initMobileMenu();
initScrollEffects();
initToTop();
initActions();
