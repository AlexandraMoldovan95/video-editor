// The theme goes on <html> before anything is drawn: the saved choice from the top bar's
// button, or the system setting on a first visit. Used by index.html and privacy.html.
(function () {
  var saved = null;
  try { saved = localStorage.getItem('ve-site-theme'); } catch (e) { /* storage blocked: follow the system */ }
  var dark = saved === 'dark' || (saved !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
})();
