export function renderTopNav() {
  return `
  <header class="topnav">
    <div class="container topnav-inner">
      <a class="brand" href="/" data-link>
        <span class="brand-title">CHINA LIFTS</span>
        <span class="brand-sub">training guide</span>
      </a>

      <nav class="navlinks" aria-label="Primary">
        <a href="/preview" data-link>Preview</a>
        <a href="/guide" data-link>Guide</a>
        <a class="btn btn-small btn-primary" href="/guide" data-link>Buy Now</a>
      </nav>
    </div>
  </header>
  `;
}

export function renderFooter() {
  const year = new Date().getFullYear();
  return `
  <footer class="footer">
    <div class="container footer-inner">
      <div>
        <div class="small">© ${year} China Lifts. All rights reserved.</div>
        <div class="small">TODO: Replace placeholders with exact PDF copy.</div>
      </div>
      <div class="small">
        <a href="/" data-link>Home</a> ·
        <a href="/preview" data-link>Preview</a> ·
        <a href="/guide" data-link>Guide</a>
      </div>
    </div>
  </footer>
  `;
}
