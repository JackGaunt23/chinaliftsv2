import { Badge, Button, CalloutBox, Card, Divider, Page, WorkoutTable } from '../components/ui.js';
import { guideSections, guideMeta, sampleWorkouts } from '../content/guideContent.js';

function renderGuideSection(s) {
  return `
    <article class="card card-pad pdflike" id="${s.id}">
      <div style="display:flex; justify-content:space-between; gap: var(--space-4); align-items:flex-start; flex-wrap:wrap">
        <div>
          <div class="kicker">${s.kicker ?? ''}</div>
          <h2 class="h2">${s.title}</h2>
        </div>
        ${s.pageLabel ? Badge(s.pageLabel) : ''}
      </div>

      ${(s.body ?? []).map((p) => `<p class="p">${p}</p>`).join('')}

      ${s.id === 'workouts' ? renderWorkoutBlock() : ''}
    </article>
  `;
}

function renderWorkoutBlock() {
  const rows = sampleWorkouts?.[0]?.rows ?? [];
  return `
    <div style="display:grid; gap: var(--space-5)">
      ${WorkoutTable({ title: 'Workout A — Example Table (replace with PDF)', rows })}
      ${CalloutBox({
        title: 'Progression',
        body: 'TODO: Use the exact progression rules from the PDF (add weight/reps, RPE, deload guidance, etc.).',
      })}
    </div>
  `;
}

export function renderGuidePage() {
  const toc = guideSections
    .map((s) => `<li><a href="#/guide#${s.id}" class="small" style="color:var(--muted); text-decoration:none">${s.title}</a></li>`)
    .join('');

  return `
    <section class="hero">
      <div class="container" style="text-align:center">
        <div class="kicker">THE CHINA EFFECT</div>
        <h1 class="h1">FULL GUIDE</h1>
        <div class="pdf-rule" aria-hidden="true"></div>
        <p class="p" style="margin-left:auto; margin-right:auto; max-width: 70ch">Everything is currently unlocked. Replace TODO content with the exact text from the PDF.</p>
        <div class="hero-cta" style="justify-content:center">
          ${Button({ href: '/preview', label: 'Back to Preview', variant: 'ghost' })}
          ${Button({ href: '/', label: 'Home', variant: 'ghost' })}
        </div>
      </div>
    </section>

    ${Page({
      children: `
        ${Card({
          children: `
            <div class="kicker">Contents</div>
            <div class="section-grid">
              <div>
                <div class="h2">Table of contents</div>
                <ul style="margin:0; padding-left: 18px; display:grid; gap: 8px">${toc}</ul>
              </div>
              <div>
                <div class="h2">Important</div>
                <p class="p">${guideMeta.disclaimer}</p>
                <div class="small">TODO: Make sure this matches the PDF’s disclaimer verbatim.</div>
              </div>
            </div>
          `,
        })}

        ${Divider()}

        <div style="display:grid; gap: var(--space-5)">
          ${guideSections.map(renderGuideSection).join('')}
        </div>

        ${Divider()}

        <div style="text-align:center">
          <h2 class="h2">Done for today?</h2>
          <p class="p">Bookmark this page for quick access from your TikTok bio link.</p>
          <div style="display:flex; gap: var(--space-3); justify-content:center; flex-wrap:wrap">
            ${Button({ href: '/guide', label: 'Back to top' })}
            ${Button({ href: '/', label: 'Home', variant: 'ghost' })}
          </div>
        </div>
      `,
    })}

    <div class="sticky-cta" aria-hidden="false">
      <div class="sticky-cta-inner">
        <a class="btn btn-primary" href="#/guide" data-link>Back to Top</a>
        <a class="btn btn-ghost" href="#/preview" data-link>Preview</a>
      </div>
    </div>
  `;
}
