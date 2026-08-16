const THEME_KEY = 'john-portfolio-theme';

function syncThemeLogos(theme) {
  const logoSrc = theme === 'dark' ? 'assets/images/logo.png' : 'assets/images/logo-light.png';

  document.querySelectorAll('[data-theme-logo]').forEach((logo) => {
    logo.setAttribute('src', logoSrc);
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  syncThemeLogos(theme);

  const toggle = document.getElementById('themeToggle');
  if (toggle) {
    const isDark = theme === 'dark';
    toggle.setAttribute('aria-pressed', String(isDark));
    toggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    toggle.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    toggle.setAttribute('data-theme-state', theme);
  }
}

function getPreferredTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function openMailClient(mailtoUrl) {
  const launcher = document.createElement('a');
  launcher.href = mailtoUrl;
  launcher.style.display = 'none';
  document.body.appendChild(launcher);
  launcher.click();
  launcher.remove();

  // Some browsers/mail clients respond more reliably to an explicit navigation fallback.
  window.setTimeout(() => {
    window.location.assign(mailtoUrl);
  }, 80);
}

async function initializeApp() {
  if (window.sharedComponentsReady) {
    try {
      await window.sharedComponentsReady;
    } catch (error) {
      console.error(error);
    }
  }

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const activeTheme = getPreferredTheme();
  applyTheme(activeTheme);

  const pageLinks = [...document.querySelectorAll('[data-page]')];
  pageLinks.forEach((link) => {
    if (link.getAttribute('data-page') === currentPage) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    }
  });

  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const nextTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      localStorage.setItem(THEME_KEY, nextTheme);
      applyTheme(nextTheme);
    });
  }

  const navCollapse = document.getElementById('siteNav');
  if (navCollapse && window.bootstrap) {
    const collapseInstance = bootstrap.Collapse.getOrCreateInstance(navCollapse, { toggle: false });
    document.querySelectorAll('#siteNav .nav-link, #siteNav .brand-btn').forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 992) collapseInstance.hide();
      });
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name || 'Website Visitor'}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
      const mailtoUrl = `mailto:johnarielrullan@yahoo.com?subject=${subject}&body=${body}`;
      openMailClient(mailtoUrl);
    });
  }

  if (window.AOS) {
    AOS.init({ duration: 850, once: true, easing: 'ease-out-cubic' });
  }
}

document.addEventListener('DOMContentLoaded', initializeApp);
