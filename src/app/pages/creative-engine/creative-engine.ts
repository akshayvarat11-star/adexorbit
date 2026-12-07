import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo.service';
import { StatusBadge } from '../../shared/components/status-badge/status-badge';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-creative-engine',
  standalone: true,
  imports: [RouterLink, StatusBadge, RevealDirective],
  templateUrl: './creative-engine.html',
  styleUrl: './creative-engine.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CreativeEngine {
  private readonly seo = inject(SeoService);
  readonly destinations = [
    { title: 'Choose a placement', text: 'Plan for web or mobile destinations. The experience is being designed to help adapt the creative composition to the selected screen or placement dimensions.' },
    { title: 'Select a format', text: 'Explore planned formats such as standard display banners, carousels and popup-style placements. Format availability will depend on the supported publisher and placement specifications.' },
    { title: 'Preview the experience', text: 'Review how the creative is expected to appear before moving toward publishing. The aim is to make the creative review process more visual and straightforward.' }
  ];
  readonly workflow = [
    'Add your campaign idea, message and creative assets.',
    'Select the intended destination, such as web or mobile.',
    'Choose a supported creative format, such as a banner, carousel or popup.',
    'Review the generated or arranged creative preview and refine the content.',
    'When integrations and publishing workflows are available, select an eligible publisher or placement and proceed through the campaign workflow.'
  ];
  readonly audiences = [
    'Brands that need to prepare campaign creative for multiple digital placements.',
    'Marketing teams looking for a more structured creative preparation workflow.',
    'Agencies managing creative variations across web and mobile environments.',
    'Businesses that want their creative workflow to sit closer to their advertising distribution process.'
  ];

  constructor() {
    this.seo.set({
      title: 'Creative Engine │ Dynamic Ad Creative Platform — AdExOrbit',
      description: 'Explore the AdExOrbit Creative Engine, an upcoming workflow for preparing digital ad creatives across web and mobile placements, with flexible formats and previews.',
      path: '/creative-engine'
    });
  }
}
