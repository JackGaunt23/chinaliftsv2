import { routes } from './router/routes.js';
import { createRouter } from './router/router.js';
import { renderFooter, renderTopNav } from './components/layout.js';

const APP_ID = 'app';

function renderShell() {
  const app = document.getElementById(APP_ID);
  app.innerHTML = `
    ${renderTopNav()}
    <main id="main" class="app-main" tabindex="-1"></main>
    ${renderFooter()}
  `;
}

renderShell();

const router = createRouter({
  outletSelector: '#main',
  routes,
  onAfterRoute() {
    // focus main for accessibility after navigation
    const main = document.querySelector('#main');
    main?.focus();
    window.scrollTo({ top: 0, behavior: 'instant' });
  },
});

router.start();
