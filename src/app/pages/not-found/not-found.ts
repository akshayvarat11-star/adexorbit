import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo.service';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="section">
      <div class="container not-found glass">
        <span class="eyebrow">404 · NOT FOUND</span>
        <h1>This page is outside the orbit.</h1>
        <p>The address may have changed, or the page may no longer be available.</p>
        <a class="primary-btn" routerLink="/">Back to Home <span aria-hidden="true">→</span></a>
      </div>
    </section>
  `,
  styles: [`
    .not-found { max-width: 760px; margin: 5vh auto; padding: clamp(28px,6vw,60px); }
    h1 { margin: 16px 0; font-size: clamp(2.2rem,5vw,3.8rem); }
    p { margin-bottom: 24px; color: var(--text-1); }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NotFound {
  private readonly seo = inject(SeoService);

  constructor() {
    this.seo.set({
      title: 'Page Not Found | AdExOrbit',
      description: 'The page you are looking for could not be found.',
      path: '/404',
      noindex: true
    });
  }
}
