/* ==========================================================================
   SUGANTH C J — MULTI-SCREEN 2D CINEMATIC PORTFOLIO CONTROLLER
   Handles Intro Sequence, Who's Watching Profile Routing, Skill Universe Tabs,
   Journey Season Switcher, Contact Form, and GSAP 2D Scroll Reveals.
   ========================================================================== */

const SKILL_CATEGORIES = {
  programming: {
    title: 'PROGRAMMING LANGUAGES',
    sub: 'Core programming foundation',
    icon: 'code-2',
    items: ['Python', 'C'],
  },
  web: {
    title: 'WEB TECHNOLOGIES',
    sub: 'Interfaces & web development',
    icon: 'globe',
    items: ['HTML', 'CSS', 'JavaScript'],
  },
  database: {
    title: 'DATABASE',
    sub: 'Schema & relational modeling',
    icon: 'database',
    items: ['MySQL', 'Database Design'],
  },
  tools: {
    title: 'DEVELOPMENT TOOLS',
    sub: 'Daily shipping workflow',
    icon: 'wrench',
    items: ['Git', 'GitHub', 'VS Code', 'GitHub Copilot'],
  },
  core: {
    title: 'CORE COMPUTER SCIENCE',
    sub: 'Engineering fundamentals',
    icon: 'cpu',
    items: ['Data Structures', 'Algorithms', 'Object-Oriented Programming (OOP)', 'DBMS'],
  },
};

const JOURNEY_SEASONS = {
  s2: {
    subtitle: 'S02 BUILDING REAL SOFTWARE · 2025–2027 · 3 Episodes',
    episodes: [
      {
        pill: 'SR UNIVERSITY',
        code: 'E01',
        date: '2025–2027 · CURRENTLY PURSUING',
        title: 'MASTER OF COMPUTER APPLICATIONS',
        desc: 'Pursuing MCA at SR University in Hanamkonda, Telangana — deepening software engineering, cloud, and application architecture skills.',
      },
      {
        pill: '2 LIVE PROJECTS',
        code: 'E02',
        date: 'LIVE DEPLOYED PROJECTS',
        title: 'THE BUILDER — CODESYNC & BRAINSCAN',
        desc: 'Built CodeSync, a real-time collaborative coding platform powered by Socket.IO and Gemini API, alongside BrainScan, a TensorFlow CNN MRI tumor detector.',
      },
      {
        pill: '4 CERTIFICATIONS',
        code: 'E03',
        date: 'VERIFIED CERTIFICATIONS',
        title: 'CLOUD, CI/CD & AI CREDENTIALS',
        desc: 'Completed AWS Academy Microservices & CI/CD Pipeline Builder, AWS Academy Cloud Developing, Infosys Springboard Prompt Engineering, and Python DSA.',
      },
    ],
  },
  s1: {
    subtitle: 'S01 THE BEGINNING — B.SC IT · 2021–2024 · 3 Episodes',
    episodes: [
      {
        pill: 'DR NGP ARTS & SCIENCE',
        code: 'E01',
        date: '2021–2024 · COIMBATORE, TAMIL NADU',
        title: 'B.SC. INFORMATION TECHNOLOGY',
        desc: 'Completed undergraduate studies in Information Technology with a strong foundation in programming and computer science.',
      },
      {
        pill: 'CORE FUNDAMENTALS',
        code: 'E02',
        date: 'COMPUTER SCIENCE BASICS',
        title: 'PROGRAMMING & LOGIC BUILDING',
        desc: 'Developed fluency in C, Python, HTML, CSS, JavaScript, Data Structures, Algorithms, OOP, and relational database design with MySQL.',
      },
      {
        pill: 'ACADEMIC MILESTONE',
        code: 'E03',
        date: 'CONTINUOUS GROWTH',
        title: 'READY FOR SOFTWARE ENGINEERING',
        desc: 'Transitioned from core academic concepts into building full-stack web applications and deep learning computer vision models.',
      },
    ],
  },
};

let portfolioAnimationsReady = false;

document.addEventListener('DOMContentLoaded', () => {
  refreshIcons();
  initYear();
  initCursorGlow();
  initIntroSequence();
  initMultiScreenFlow();
  initHeaderScroll();
  initMobileDrawer();
  initSkillUniverse();
  initJourneySeasons();
  initContactForm();
  initPrintButton();
  initActiveNav();
});

function refreshIcons() {
  if (typeof window.lucide !== 'undefined') {
    window.lucide.createIcons();
  }
}

function initYear() {
  const el = document.getElementById('currentYear');
  if (el) el.textContent = String(new Date().getFullYear());
}

function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow) return;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reduced) return;

  let tx = window.innerWidth / 2;
  let ty = window.innerHeight / 2;
  let cx = tx;
  let cy = ty;
  let active = false;

  window.addEventListener(
    'mousemove',
    (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!active) {
        active = true;
        glow.style.opacity = '1';
      }
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => {
    active = false;
    glow.style.opacity = '0';
  });

  const render = () => {
    cx += (tx - cx) * 0.14;
    cy += (ty - cy) * 0.14;
    glow.style.left = `${cx}px`;
    glow.style.top = `${cy}px`;
    requestAnimationFrame(render);
  };
  requestAnimationFrame(render);
}

/* --------------------------------------------------------------------------
   1. Intro Entrance Sequence (A SUGANTH ORIGINAL -> SUGANTH + Portrait + ENTER)
   -------------------------------------------------------------------------- */
function initIntroSequence() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (typeof window.gsap === 'undefined') return;

  const tl = window.gsap.timeline();
  tl.from('#introPortraitStage', {
    opacity: 0,
    scale: 1.04,
    duration: 1.1,
    ease: 'power2.out',
    clearProps: 'transform,opacity',
  })
    .from(
      '#introOriginalMark',
      {
        opacity: 0,
        y: 12,
        duration: 0.65,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      },
      '-=0.75'
    )
    .from(
      '#introRevealBlock > *',
      {
        opacity: 0,
        y: 20,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      },
      '-=0.3'
    )
    .from(
      '#introBottomCta',
      {
        opacity: 0,
        y: 16,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      },
      '-=0.35'
    );
}

/* --------------------------------------------------------------------------
   2. Multi-Screen Flow: Intro -> Who's Watching -> Main Portfolio
   -------------------------------------------------------------------------- */
function initMultiScreenFlow() {
  const introScreen = document.getElementById('introScreen');
  const profilesScreen = document.getElementById('profilesScreen');
  const portfolioShell = document.getElementById('portfolioShell');

  const enterBtn = document.getElementById('enterBtn');
  const skipIntroBtn = document.getElementById('skipIntroBtn');
  const switchProfileBtn = document.getElementById('switchProfileBtn');
  const heroReplayIntroBtn = document.getElementById('heroReplayIntroBtn');
  const replayOpeningBtn = document.getElementById('replayOpeningBtn');
  const activeProfileLabel = document.getElementById('activeProfileLabel');
  const profileTiles = document.querySelectorAll('.profile-tile');

  let isTransitioning = false;

  const showScreen = (el) => {
    el.classList.remove('is-exiting');
    el.classList.add('is-active');
    el.setAttribute('aria-hidden', 'false');
  };

  const exitScreen = (el, done) => {
    el.classList.add('is-exiting');
    el.classList.remove('is-active');
    el.setAttribute('aria-hidden', 'true');
    window.setTimeout(() => {
      el.classList.remove('is-exiting');
      if (done) done();
    }, 500);
  };

  const goToProfiles = () => {
    if (isTransitioning) return;
    isTransitioning = true;

    exitScreen(introScreen, () => {
      document.body.classList.remove('state-intro');
      document.body.classList.add('state-profiles');
      showScreen(profilesScreen);

      if (typeof window.gsap !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.gsap.from('.profile-tile', {
          opacity: 0,
          y: 20,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }
      isTransitioning = false;
    });
  };

  const goToPortfolio = (targetSelector, profileName) => {
    if (isTransitioning) return;
    isTransitioning = true;

    if (activeProfileLabel && profileName) {
      activeProfileLabel.textContent = profileName;
    }

    exitScreen(profilesScreen, () => {
      document.body.classList.remove('state-profiles');
      document.body.classList.add('state-portfolio');

      portfolioShell.style.display = 'block';
      portfolioShell.setAttribute('aria-hidden', 'false');

      requestAnimationFrame(() => {
        portfolioShell.classList.add('is-revealed');

        window.setTimeout(() => {
          if (!portfolioAnimationsReady) {
            initPortfolioAnimations();
            portfolioAnimationsReady = true;
          } else if (typeof window.ScrollTrigger !== 'undefined') {
            window.ScrollTrigger.refresh();
          }

          const targetEl = document.querySelector(targetSelector || '#hero');
          if (targetEl && targetSelector !== '#hero') {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'auto' });
          }

          if (typeof window.ScrollTrigger !== 'undefined') {
            window.setTimeout(() => window.ScrollTrigger.refresh(), 450);
          }

          isTransitioning = false;
        }, 80);
      });
    });
  };

  const returnToProfiles = () => {
    if (isTransitioning) return;
    portfolioShell.classList.remove('is-revealed');
    portfolioShell.setAttribute('aria-hidden', 'true');
    window.setTimeout(() => {
      portfolioShell.style.display = 'none';
      document.body.classList.remove('state-portfolio');
      document.body.classList.add('state-profiles');
      showScreen(profilesScreen);
    }, 320);
  };

  const returnToIntro = () => {
    if (isTransitioning) return;
    portfolioShell.classList.remove('is-revealed');
    portfolioShell.setAttribute('aria-hidden', 'true');
    window.setTimeout(() => {
      portfolioShell.style.display = 'none';
      document.body.classList.remove('state-portfolio', 'state-profiles');
      document.body.classList.add('state-intro');
      window.scrollTo(0, 0);
      showScreen(introScreen);
      initIntroSequence();
    }, 320);
  };

  if (enterBtn) enterBtn.addEventListener('click', goToProfiles);
  if (skipIntroBtn) skipIntroBtn.addEventListener('click', goToProfiles);
  if (switchProfileBtn) switchProfileBtn.addEventListener('click', returnToProfiles);
  if (heroReplayIntroBtn) heroReplayIntroBtn.addEventListener('click', returnToIntro);
  if (replayOpeningBtn) replayOpeningBtn.addEventListener('click', returnToIntro);

  profileTiles.forEach((tile) => {
    tile.addEventListener('click', () => {
      const label = tile.querySelector('.tile-name')?.textContent || 'Suganth';
      goToPortfolio(tile.dataset.target || '#hero', label);
    });
  });
}

/* --------------------------------------------------------------------------
   3. Header, Mobile Drawer & Active Link Tracking
   -------------------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.getElementById('siteHeader');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initMobileDrawer() {
  const toggle = document.getElementById('menuToggle');
  const closeBtn = document.getElementById('drawerClose');
  const drawer = document.getElementById('mobileDrawer');
  const links = document.querySelectorAll('.mobile-nav-link');

  if (!toggle || !drawer) return;

  const setOpen = (open) => {
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    toggle.setAttribute('aria-expanded', String(open));
    if (document.body.classList.contains('state-portfolio')) {
      document.body.style.overflow = open ? 'hidden' : '';
    }
  };

  toggle.addEventListener('click', () => setOpen(true));
  if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
  links.forEach((link) => link.addEventListener('click', () => setOpen(false)));
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) setOpen(false);
  });
}

function initActiveNav() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sections.forEach((s) => observer.observe(s));
}

/* --------------------------------------------------------------------------
   4. Interactive Skill Universe Tabs
   -------------------------------------------------------------------------- */
function initSkillUniverse() {
  const tabs = document.querySelectorAll('.skill-tab');
  const titleEl = document.getElementById('skillStageTitle');
  const subEl = document.getElementById('skillStageSub');
  const countEl = document.getElementById('skillCountPill');
  const iconEl = document.getElementById('skillStageIcon');
  const gridEl = document.getElementById('skillItemsGrid');

  if (!tabs.length || !gridEl) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.skillCat;
      const data = SKILL_CATEGORIES[key];
      if (!data) return;

      tabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');

      titleEl.textContent = data.title;
      subEl.textContent = data.sub;
      countEl.textContent = `${data.items.length} ITEMS`;
      iconEl.innerHTML = `<i data-lucide="${data.icon}"></i>`;

      gridEl.innerHTML = data.items
        .map(
          (item, index) => `
          <div class="skill-item-card">
            <span class="skill-item-num">${String(index + 1).padStart(2, '0')}</span>
            <strong class="skill-item-name">${item}</strong>
          </div>
        `
        )
        .join('');

      refreshIcons();

      if (typeof window.gsap !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.gsap.from('#skillItemsGrid .skill-item-card', {
          opacity: 0,
          y: 12,
          duration: 0.4,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      }
    });
  });
}

/* --------------------------------------------------------------------------
   5. Interactive Journey Season Switcher
   -------------------------------------------------------------------------- */
function initJourneySeasons() {
  const tabs = document.querySelectorAll('.season-tab');
  const subEl = document.getElementById('journeySeasonSub');
  const gridEl = document.getElementById('journeyEpisodesGrid');
  if (!tabs.length || !gridEl) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const season = JOURNEY_SEASONS[tab.dataset.season];
      if (!season) return;

      tabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');

      subEl.textContent = season.subtitle;
      gridEl.innerHTML = season.episodes
        .map(
          (ep, idx) => `
          <article class="journey-episode-card ep-tint-${idx + 1}">
            <div class="ep-card-top">
              <span class="ep-pill">${ep.pill}</span>
              <span class="ep-watermark">${ep.code}</span>
            </div>
            <span class="ep-date">${ep.date}</span>
            <h3>${ep.title}</h3>
            <p>${ep.desc}</p>
          </article>
        `
        )
        .join('');
    });
  });
}

/* --------------------------------------------------------------------------
   6. Contact Form (Mailto Composer + Validation) & Print Button
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  if (!form || !feedback) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName').value.trim();
    const email = document.getElementById('senderEmail').value.trim();
    const subject = document.getElementById('msgSubject').value.trim();
    const message = document.getElementById('msgBody').value.trim();

    if (!name || !email || !subject || !message) {
      feedback.textContent = 'Please fill in all fields before preparing your message.';
      feedback.classList.add('is-error');
      return;
    }

    feedback.classList.remove('is-error');
    const mailSubject = encodeURIComponent(`[Portfolio] ${subject}`);
    const mailBody = encodeURIComponent(`Hi Suganth,\n\n${message}\n\nFrom: ${name} (${email})`);
    window.location.href = `mailto:suganthchandru2@gmail.com?subject=${mailSubject}&body=${mailBody}`;
    feedback.textContent = 'Opening your email client with the prepared message.';
  });
}

function initPrintButton() {
  const btn = document.getElementById('printStoryBtn');
  if (btn) {
    btn.addEventListener('click', () => window.print());
  }
}

/* --------------------------------------------------------------------------
   7. GSAP 2D Scroll Reveals (with Native IntersectionObserver Fallback)
   -------------------------------------------------------------------------- */
function initPortfolioAnimations() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('.reveal-up');

  if (reduced) {
    reveals.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  // Force-reveal any elements already in or near the viewport immediately
  // This prevents portraits from staying invisible when ScrollTrigger
  // doesn't fire because the shell was previously display:none
  const forceVisible = () => {
    const vph = window.innerHeight;
    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vph * 1.1) {
        el.classList.add('is-visible');
      }
    });
  };

  if (typeof window.gsap !== 'undefined') {
    const gsap = window.gsap;
    if (typeof window.ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    gsap.from('.reveal-hero', {
      y: 24,
      opacity: 0,
      duration: 0.8,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });

    if (typeof window.ScrollTrigger !== 'undefined') {
      reveals.forEach((el) => {
        el.style.transition = 'none';
        gsap.fromTo(
          el,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              once: true,
              onEnter: () => el.classList.add('is-visible'),
            },
          }
        );
      });
      // Also force-reveal anything visible right now
      window.setTimeout(forceVisible, 150);
      return;
    }
  }

  // Native IntersectionObserver fallback
  // Also immediately reveal elements already in view
  forceVisible();

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05 }
  );

  reveals.forEach((el) => {
    if (!el.classList.contains('is-visible')) {
      observer.observe(el);
    }
  });
}
