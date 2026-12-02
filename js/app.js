/**
 * Application Bootstrap
 */
document.addEventListener('DOMContentLoaded', function () {
  const app = window.PortfolioApp;
  if (!app) return;

  app.renderAll(app.state.lang);
  app.initInteractions();
  if (typeof app.initEffects === 'function') app.initEffects();
});
