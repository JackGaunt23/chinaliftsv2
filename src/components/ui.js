export function Page({ children }) {
  return `<section class="page"><div class="container">${children}</div></section>`;
}

export function Card({ children, pad = true }) {
  return `<div class="card ${pad ? 'card-pad' : ''}">${children}</div>`;
}

export function Divider() {
  return `<div class="divider" role="separator" aria-hidden="true"></div>`;
}

export function Badge(text) {
  return `<span class="badge">${escapeHtml(text)}</span>`;
}

export function Button({ href, label, variant = 'primary', dataLink = true }) {
  const cls = variant === 'primary' ? 'btn-primary' : 'btn-ghost';
  return `<a class="btn ${cls}" href="${href}" ${dataLink ? 'data-link' : ''}>${escapeHtml(label)}</a>`;
}

export function CalloutBox({ title = 'Note', body }) {
  return `
    <aside class="callout" aria-label="${escapeHtml(title)}">
      <strong>${escapeHtml(title)}:</strong>
      <div class="p" style="margin-top: var(--space-2); color: var(--text)">${body}</div>
    </aside>
  `;
}

export function IconBullets(items) {
  return `
    <div class="icon-bullets">
      ${items
        .map(
          (it) => `
            <div class="icon-bullet">
              <span class="icon-dot" aria-hidden="true"></span>
              <div>
                <div class="h3" style="margin:0">${escapeHtml(it.title)}</div>
                <div class="p" style="margin: var(--space-2) 0 0">${escapeHtml(it.body)}</div>
              </div>
            </div>
          `,
        )
        .join('')}
    </div>
  `;
}

export function WorkoutTable({ title, rows }) {
  return `
    <div>
      ${title ? `<div class="h3">${escapeHtml(title)}</div>` : ''}
      <table class="table">
        <thead>
          <tr>
            <th>Exercise</th>
            <th>Sets</th>
            <th>Reps</th>
            <th>Rest</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (r) => `
              <tr>
                <td>${escapeHtml(r.exercise)}</td>
                <td>${escapeHtml(r.sets)}</td>
                <td>${escapeHtml(r.reps)}</td>
                <td>${escapeHtml(r.rest)}</td>
              </tr>
            `,
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

export function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}
