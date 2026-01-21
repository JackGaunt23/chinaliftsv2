export function createRouter({ outletSelector, routes, onAfterRoute }) {
  const outlet = () => document.querySelector(outletSelector);

  function parseHash() {
    const raw = window.location.hash || '#/';
    const path = raw.replace(/^#/, '') || '/';
    return path.startsWith('/') ? path : `/${path}`;
  }

  function matchRoute(path) {
    return routes[path] ?? routes['/404'] ?? (() => '<p>Not found</p>');
  }

  function render(path) {
    const view = matchRoute(path);
    const html = typeof view === 'function' ? view() : String(view);
    outlet().innerHTML = html;
    onAfterRoute?.(path);
  }

  function navigate(path) {
    window.location.hash = `#${path}`;
  }

  function start() {
    window.addEventListener('hashchange', () => render(parseHash()));

    // in-app link handling
    document.addEventListener('click', (e) => {
      const a = e.target?.closest?.('a[data-link]');
      if (!a) return;
      const href = a.getAttribute('href');
      if (!href?.startsWith('/')) return;
      e.preventDefault();
      navigate(href);
    });

    render(parseHash());
  }

  return { start, navigate };
}
