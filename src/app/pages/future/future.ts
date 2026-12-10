import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo.service';
import { StatusBadge } from '../../shared/components/status-badge/status-badge';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-future',
  standalone: true,
  imports: [RouterLink, StatusBadge, RevealDirective],
  templateUrl: './future.html',
  styleUrl: './future.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Future {
  private readonly seo = inject(SeoService);
  readonly roadmap = [
    {
      title: 'AI-assisted creative generation',
      text: 'We are exploring AI-assisted tools that can help transform campaign inputs into creative concepts and banner variations. The goal is to make the first step of creative production faster while keeping the advertiser in control of the message, brand and final approval.',
      link: true
    },
    {
      title: 'Creative built for every screen',
      text: 'Our planned creative workflow aims to support assets for different screen sizes and digital environments. From mobile placements to website display areas, the goal is to make creative adaptation part of the workflow rather than a separate production task.',
      link: false
    },
    {
      title: 'A mobile-first creative experience',
      text: 'We plan to explore a mobile application that makes it easier to create, review and prepare advertising creatives on the move—including AI-assisted banner concepts and email creative layouts.',
      link: false
    },
    {
      title: 'Integrated email campaign workflow',
      text: 'The planned emailer workflow will allow users to select an email campaign path, preview the creative and upload a contact list for bulk distribution. We intend to build this with responsible list management, consent, unsubscribe handling and deliverability practices in mind.',
      link: false
    },
    {
      title: 'A more connected advertising ecosystem',
      text: 'Our broader ambition is to connect more of the advertising journey—from creative preparation and channel selection to programmatic infrastructure and campaign distribution. As the platform evolves, we will expand capabilities based on partner integrations, customer needs and technical readiness.',
      link: false
    }
  ];

  constructor() {
    this.seo.set({
      title: 'AdExOrbit Roadmap │ AI Creative, Mobile & Email Marketing',
      description: "See what's next at AdExOrbit: an AI-assisted creative experience, mobile-first creative tools, a dynamic ad creative engine and integrated email campaign workflows.",
      path: '/future'
    });
  }
}
