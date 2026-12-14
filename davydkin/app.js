const details = document.getElementById('details');
details.addEventListener('click', () => {
  const guide = document.getElementById('guide');
  guide.hidden = !guide.hidden;
  details.setAttribute('aria-expanded', String(!guide.hidden));
  if (guide.hidden) return;
  window.umami?.track('open_details', { section: 'coffee' });
  if (typeof window.ym === 'function') {
    window.ym(115089618, 'reachGoal', 'open_details', { section: 'coffee' });
  }
  if (Array.isArray(window._paq)) {
    window._paq.push(['trackEvent', 'guide', 'open_details', 'coffee']);
  }
});
