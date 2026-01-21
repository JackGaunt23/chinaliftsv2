import { renderLandingPage } from '../views/landing.js';
import { renderPreviewPage } from '../views/preview.js';
import { renderGuidePage } from '../views/guide.js';

export const routes = {
  '/': renderLandingPage,
  '/preview': renderPreviewPage,
  '/guide': renderGuidePage,
  '/404': () => `
    <section class="page">
      <div class="container">
        <h1 class="h1">Page not found</h1>
        <p class="p">The link you followed doesn’t exist.</p>
        <a class="btn btn-primary" href="/" data-link>Go home</a>
      </div>
    </section>
  `,
};
