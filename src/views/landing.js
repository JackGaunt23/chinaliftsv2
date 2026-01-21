import { Button, Card, Divider, IconBullets, Page } from '../components/ui.js';
import { guideMeta } from '../content/guideContent.js';

export function renderLandingPage() {
  const hero = `
    <section class="hero">
      <div class="container" style="text-align:center">
        <div class="pdf-rule" aria-hidden="true"></div>
        <div class="kicker">Become unrecognizable and ascend to a true change</div>
        <h1 class="h1 hero-title" style="margin-left:auto; margin-right:auto">THE CHINA EFFECT</h1>
        <div class="pdf-rule" aria-hidden="true"></div>

        <div class="hero-cta" style="justify-content:center">
          ${Button({ href: '/preview', label: 'Preview the Guide', variant: 'ghost' })}
          ${Button({ href: '/guide', label: 'Buy Now' })}
        </div>
        <p class="small" style="margin-top: var(--space-4)">No payment yet. “Buy Now” takes you straight to the full guide.</p>
      </div>
    </section>
  `;

  const bullets = IconBullets([
    {
      title: 'Simple. Direct. Repeatable.',
      body: 'A PDF-like structure that reads cleanly on iPhone screens.',
    },
    {
      title: 'Tables you can follow',
      body: 'Workout tables for sets/reps/rest, formatted for quick scanning.',
    },
    {
      title: 'Notes that feel like the guide',
      body: 'Callout boxes for tips, reminders, and form cues.',
    },
  ]);

  const socialProof = `
    <div class="section-grid">
      ${Card({
        children: `
          <div class="kicker">Social proof</div>
          <div class="h2">Results & testimonials</div>
          <p class="p">TODO: Add real testimonials (or remove this block).</p>
        `,
      })}

      ${Card({
        children: `
          <div class="kicker">FAQ</div>
          <div class="h2">Quick questions</div>
          <p class="p">TODO: Add FAQs from the PDF, or keep as placeholders.</p>
          <ul class="clean">
            <li class="p"><strong>How long is the program?</strong> <span class="small">TODO</span></li>
            <li class="p"><strong>What equipment do I need?</strong> <span class="small">TODO</span></li>
            <li class="p"><strong>How do I progress week to week?</strong> <span class="small">TODO</span></li>
          </ul>
        `,
      })}
    </div>
  `;

  return (
    hero +
    Page({
      children: `
        ${bullets}
        ${Divider()}
        ${socialProof}
        <div class="divider"></div>
        <div style="display:flex; gap: var(--space-3); flex-wrap:wrap; justify-content:center">
          ${Button({ href: '/preview', label: 'Preview the Guide', variant: 'ghost' })}
          ${Button({ href: '/guide', label: 'Continue to Full Guide' })}
        </div>
      `,
    })
  );
}
