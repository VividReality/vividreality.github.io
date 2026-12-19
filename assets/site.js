// Marks the nav link for the section currently in view. The page works fine without it.
(() => {
  const links = new Map(
    [...document.querySelectorAll('.site-nav a[href^="#"]')].map(a => [a.getAttribute('href').slice(1), a])
  );
  if (!('IntersectionObserver' in window) || links.size === 0) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      links.forEach(a => a.removeAttribute('aria-current'));
      const link = links.get(entry.target.id);
      if (link) link.setAttribute('aria-current', 'true');
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((_, id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
})();
