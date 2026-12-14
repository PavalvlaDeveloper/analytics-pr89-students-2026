const details = document.getElementById('details');
details.addEventListener('click', () => {
  const guide = document.getElementById('guide');
  guide.hidden = !guide.hidden;
  details.setAttribute('aria-expanded', String(!guide.hidden));
  if (guide.hidden) return;
  window.umami?.track('open_details', { section: 'air' });
  if (typeof window.ym === 'function') {
    window.ym(115089649, 'reachGoal', 'open_details', { section: 'air' });
  }
  if (Array.isArray(window._paq)) {
    window._paq.push(['trackEvent', 'guide', 'open_details', 'air']);
  }
});
