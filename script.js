document.documentElement.classList.add('js-enabled');

const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');
const navigationLinks = [...document.querySelectorAll('.nav-link')];
const hero = document.querySelector('.hero');
const heroVisual = document.querySelector('.hero-visual');
const heroSubtitle = document.querySelector('.hero-subtitle');

if (heroSubtitle) {
  const textNodes = [];
  const textWalker = document.createTreeWalker(heroSubtitle, NodeFilter.SHOW_TEXT);
  while (textWalker.nextNode()) textNodes.push(textWalker.currentNode);

  let characterIndex = 0;
  textNodes.forEach((textNode) => {
    const characters = document.createDocumentFragment();
    for (const character of textNode.textContent) {
      const letter = document.createElement('span');
      letter.className = 'typing-char';
      letter.style.setProperty('--char-index', characterIndex++);
      letter.textContent = character;
      characters.append(letter);
    }
    textNode.replaceWith(characters);
  });

  const cursor = document.createElement('span');
  cursor.className = 'typing-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  heroSubtitle.append(cursor);
}

if (hero && heroVisual && window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  hero.addEventListener('pointermove', (event) => {
    const bounds = hero.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroVisual.style.setProperty('--pointer-x', `${horizontal * -12}px`);
    heroVisual.style.setProperty('--pointer-y', `${vertical * -8}px`);
    hero.style.setProperty('--light-x', `${(horizontal + 0.5) * 100}%`);
    hero.style.setProperty('--light-y', `${(vertical + 0.5) * 100}%`);
  });

  hero.addEventListener('pointerleave', () => {
    heroVisual.style.setProperty('--pointer-x', '0px');
    heroVisual.style.setProperty('--pointer-y', '0px');
    hero.style.setProperty('--light-x', '78%');
    hero.style.setProperty('--light-y', '45%');
  });
}

function updateHeader() {
  if (header) header.classList.toggle('is-visible', window.scrollY > 120);
}

updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

if (menuToggle && navigation) {
  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    menuToggle.setAttribute('aria-label', isExpanded ? 'Open navigation' : 'Close navigation');
    navigation.classList.toggle('is-open', !isExpanded);
  });

  navigationLinks.forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
      navigation.classList.remove('is-open');
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
      navigation.classList.remove('is-open');
      menuToggle.focus();
    }
  });
}

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item));

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navigationLinks.forEach((link) => {
        link.classList.toggle('active', link.hash === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: '-35% 0px -55% 0px' });

  document.querySelectorAll('.section-anchor').forEach((section) => sectionObserver.observe(section));
} else {
  document.querySelectorAll('.reveal').forEach((item) => item.classList.add('is-visible'));
}

const yearEl = document.querySelector('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const copyButton = document.querySelector('.copy-profile');
const copyFeedback = document.querySelector('.copy-feedback');

if (copyButton && copyFeedback) {
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copyButton.dataset.copy);
      copyFeedback.textContent = 'Profile link copied.';
    } catch {
      copyFeedback.textContent = 'Clipboard access is unavailable in this browser.';
    }
  });
}

 (() => {
      const buttons = [...document.querySelectorAll('[data-filter]')];
      const search = document.getElementById('project-search');
      const cards = [...document.querySelectorAll('[data-project]')];
      const groups = [...document.querySelectorAll('.category')];
      const empty = document.getElementById('no-results');
      if (!search || !empty || !cards.length) return;
      let activeFilter = 'all';

      function updateProjects() {
        const term = search.value.trim().toLowerCase();
        let visibleCount = 0;

        cards.forEach(card => {
          const matchesCategory = activeFilter === 'all' || card.dataset.kind === activeFilter;
          const haystack = (card.dataset.search + ' ' + card.innerText).toLowerCase();
          const matchesSearch = !term || haystack.includes(term);
          const visible = matchesCategory && matchesSearch;
          card.hidden = !visible;
          if (visible) visibleCount++;
        });

        groups.forEach(group => {
          const hasVisibleCard = [...group.querySelectorAll('[data-project]')].some(card => !card.hidden);
          group.hidden = !hasVisibleCard;
        });
        empty.style.display = visibleCount ? 'none' : 'block';
      }

      buttons.forEach(button => button.addEventListener('click', () => {
        activeFilter = button.dataset.filter;
        buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        updateProjects();
      }));
      search.addEventListener('input', updateProjects);
      updateProjects();
    })();