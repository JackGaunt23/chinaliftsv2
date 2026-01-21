import { Badge, Button, CalloutBox, Card, Divider, IconBullets, Page } from '../components/ui.js';
import { previewSections, sampleWorkouts, guideMeta } from '../content/guideContent.js';

function renderPreviewSections() {
  return previewSections
    .map(
      (s) => `
      <article class="card card-pad pdflike" id="${s.id}">
        <div style="display:flex; justify-content:space-between; gap: var(--space-4); align-items:flex-start; flex-wrap:wrap">
          <div>
            <div class="kicker">${s.kicker ?? ''}</div>
            <h2 class="h2">${s.title}</h2>
          </div>
          ${s.pageLabel ? Badge(s.pageLabel) : ''}
        </div>

        ${(s.body ?? []).map((p) => `<p class="p">${p}</p>`).join('')}

        ${s.bullets ? IconBullets(s.bullets) : ''}
      </article>
    `,
    )
    .join('');
}

function renderSampleWorkouts() {
  return sampleWorkouts
    .map(
      (w) => `
      <article class="card card-pad">
        <h3 class="h3">${w.title}</h3>
        <div class="small" style="margin-bottom: var(--space-3)">Sample formatting only — replace with exact PDF tables.</div>
        <div>
          <table class="table">
            <thead>
              <tr><th>Exercise</th><th>Sets</th><th>Reps</th><th>Rest</th></tr>
            </thead>
            <tbody>
              ${w.rows
                .map(
                  (r) => `
                <tr>
                  <td>${r.exercise}</td>
                  <td>${r.sets}</td>
                  <td>${r.reps}</td>
                  <td>${r.rest}</td>
                </tr>
              `,
                )
                .join('')}
            </tbody>
          </table>
        </div>
        ${w.note ? CalloutBox({ title: 'Coach note', body: w.note }) : ''}
      </article>
    `,
    )
    .join('');
}

export function renderPreviewPage() {
  return `
    <section class="hero">
      <div class="container" style="text-align:center">
        <div class="kicker">Strong and Cut</div>
        <h1 class="h1">INTERMEDIATE SPLIT</h1>
        <div class="pdf-rule" aria-hidden="true"></div>
        <p class="p" style="margin-left:auto; margin-right:auto; max-width: 70ch">
          5 days/week program · Training style: heavy compound movements · Session length: 60–75min
          <span class="small" style="display:block; margin-top: var(--space-2)">TODO: Replace these lines with the exact PDF header text.</span>
        </p>
        <div class="hero-cta" style="justify-content:center">
          ${Button({ href: '/guide', label: 'Buy Now' })}
          ${Button({ href: '/', label: 'Back to Home', variant: 'ghost' })}
        </div>
      </div>
    </section>

    ${Page({
      children: `
        <div class="section-grid">
          ${Card({
            children: `
              <div class="kicker">Tone</div>
              <div class="h2">Motivational & direct</div>
              <p class="p">Short lines, confident headers, clear tables — like a PDF e‑guide, but optimized for scrolling.</p>
            `,
          })}
          ${Card({
            children: `
              <div class="kicker">Design</div>
              <div class="h2">Dark conversion</div>
              <p class="p">Black background + light text, with soft accent gradients for highlights and buttons.</p>
            `,
          })}
        </div>

        ${Divider()}

        <div style="display:grid; gap: var(--space-5)">
          ${renderPreviewSections()}
        </div>

        ${Divider()}

        <div style="display:grid; gap: var(--space-5)">
          <div>
            <div class="kicker">Samples</div>
            <h2 class="h2">Sample workouts</h2>
            <p class="p">These are stand-in examples until the exact PDF tables are transcribed.</p>
          </div>
          ${renderSampleWorkouts()}
        </div>

        ${Divider()}

        <div style="text-align:center">
          <h2 class="h2">Ready to continue?</h2>
          <p class="p">Go to the full guide route. Everything is currently accessible.</p>
          <div style="display:flex; gap: var(--space-3); justify-content:center; flex-wrap:wrap">
            ${Button({ href: '/guide', label: 'Continue to Full Guide' })}
            ${Button({ href: '/', label: 'Back to Home', variant: 'ghost' })}
          </div>
        </div>
      `,
    })}

    <div class="sticky-cta" aria-hidden="false">
      <div class="sticky-cta-inner">
        <a class="btn btn-primary" href="/guide" data-link>Buy Now → Full Guide</a>
        <a class="btn btn-ghost" href="/" data-link>Home</a>
      </div>
    </div>
  `;
}
