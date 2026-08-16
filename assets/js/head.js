(function injectSharedHead() {
  const root = document.documentElement;
  const pageTitle = root.dataset.pageTitle || 'John Ariel M. Rullan | IT Support Portfolio';
  const pageDescription =
    root.dataset.pageDescription ||
    'Professional portfolio of John Ariel M. Rullan, an IT support and technical assistance professional.';
  const themeKey = 'john-portfolio-theme';

  let initialTheme = 'light';
  try {
    const savedTheme = localStorage.getItem(themeKey);
    if (savedTheme === 'light' || savedTheme === 'dark') {
      initialTheme = savedTheme;
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      initialTheme = 'dark';
    }
  } catch (error) {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      initialTheme = 'dark';
    }
  }

  root.setAttribute('data-theme', initialTheme);

  const escapeHtml = (value) =>
    String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  document.write(`
    <title>${escapeHtml(pageTitle)}</title>
    <meta name="description" content="${escapeHtml(pageDescription)}" />
    <meta name="theme-color" content="${initialTheme === 'dark' ? '#050505' : '#efebe6'}" />
    <style>
      :root {
        color-scheme: ${initialTheme};
        background: ${initialTheme === 'dark' ? '#050505' : '#efebe6'};
      }

      html,
      body {
        background: ${initialTheme === 'dark' ? '#050505' : '#efebe6'};
      }
    </style>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <script src="https://cdn.tailwindcss.com"><\/script>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/flowbite/2.5.2/flowbite.min.css" rel="stylesheet" />
    <link href="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.css" rel="stylesheet" />
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css">
    <link rel="stylesheet" href="assets/css/styles.css" />
    <script>
      window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
    <\/script>
    <script defer src="/_vercel/insights/script.js"><\/script>
  `);
})();
