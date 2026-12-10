import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { interval } from 'rxjs';
import { ContactService, ContactSubmission } from '../../data/contact.service';
import { SeoService } from '../../core/seo.service';
import { HeroOrbitComponent } from '../../sections/hero-orbit/hero-orbit.component';
import { JourneyFlowComponent } from '../../sections/journey-flow/journey-flow.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, HeroOrbitComponent, JourneyFlowComponent, RevealDirective],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Home {
  private readonly heroWords = [
    'Possibilities.',
    'Innovations.',
    'Connections.',
    'Experiences.',
    'Solutions.',
    'Impact.',
    'Growth.'
  ];
  readonly heroWord = signal(this.heroWords[0]);
  private heroWordIndex = 0;
  private heroCharacterIndex = this.heroWords[0].length;
  private deletingHeroWord = false;
  private heroPauseTicks = 20;
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly contact = inject(ContactService);
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);
  readonly submitting = signal(false);
  readonly success = signal(false);
  readonly submitError = signal('');
  readonly roles = ['Advertiser', 'Agency', 'Publisher', 'Technology partner', 'Other'];
  readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    company: ['', [Validators.maxLength(120)]],
    role: ['', [Validators.required]],
    topic: ['', [Validators.maxLength(160)]],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(2000)]],
    consent: [false, [Validators.requiredTrue]],
    website: ['']
  });

  readonly steps = [
    { title: 'Start with your objective.', text: 'Define the product, service, audience and outcome you want your advertising to support.' },
    { title: 'Prepare the creative.', text: 'Use the planned creative workflow to shape assets for the intended digital placement and format.' },
    { title: 'Choose the channel.', text: 'Select the intended destination, such as a web or mobile placement, or an email campaign workflow when available.' },
    { title: 'Connect to distribution.', text: 'The AdExOrbit exchange is designed to connect demand and supply partners; campaign delivery depends on supported integrations and product availability.' },
    { title: 'Move toward your audience.', text: 'Build a campaign journey that can grow across relevant digital touchpoints as the ecosystem expands.' }
  ];

  readonly reasons = [
    { title: 'An exchange-led foundation', text: 'A programmatic exchange connecting DSP and SSP partners.' },
    { title: 'A broader product vision', text: 'Creative production and campaign workflows are being developed alongside the exchange.' },
    { title: 'A joined-up journey', text: 'Reduce the distance between the idea, the creative and the intended distribution channel.' },
    { title: 'Built to evolve', text: 'A technology-first approach designed to expand as integrations and product capabilities mature.' }
  ];

  readonly contactTypes = [
    { title: 'For Brand & Advertisers', text: 'Tell us about your product, audience and campaign objective.' },
    { title: 'For Publishers and SSP partners', text: 'Share your inventory or integration opportunity.' },
    { title: 'For DSP and technology partners', text: "Let's explore how our platforms can connect." },
    { title: 'For Businesses owners', text: "Grow your business with smart advertising and digital solutions." },
    { title: 'For startups and entrepreneurs', text: "Turn your ideas into reality with the right digital solutions." },
    { title: 'For website and app development', text: "Build powerful websites and apps tailored to your business." }
  ];

  constructor() {
    this.seo.set({
      title: 'AdExOrbit │ Programmatic Advertising & Ad Exchange Solutions',
      description: 'Discover AdExOrbit, a programmatic advertising technology company connecting DSP and SSP partners and building an integrated ecosystem for creative production and campaign distribution.',
      path: '/'
    });
    this.seo.setOrganizationSchema('Programmatic technology for a more connected advertising journey.');
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe(params => {
      const role = params.get('role');
      if (role && this.roles.includes(role)) this.form.controls.role.setValue(role);
    });

    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      interval(65).pipe(takeUntilDestroyed()).subscribe(() => this.animateHeroWord());
    }
  }

  private animateHeroWord(): void {
    if (this.heroPauseTicks > 0) {
      this.heroPauseTicks--;
      return;
    }

    const word = this.heroWords[this.heroWordIndex];
    if (!this.deletingHeroWord) {
      this.heroCharacterIndex = Math.min(this.heroCharacterIndex + 1, word.length);
      this.heroWord.set(word.slice(0, this.heroCharacterIndex));
      if (this.heroCharacterIndex === word.length) {
        this.deletingHeroWord = true;
        this.heroPauseTicks = 20;
      }
      return;
    }

    this.heroCharacterIndex = Math.max(0, this.heroCharacterIndex - 2);
    this.heroWord.set(word.slice(0, this.heroCharacterIndex));
    if (this.heroCharacterIndex === 0) {
      this.deletingHeroWord = false;
      this.heroWordIndex = (this.heroWordIndex + 1) % this.heroWords.length;
      this.heroPauseTicks = 3;
    }
  }

  submit(): void {
    this.submitError.set('');
    if (this.form.invalid || this.submitting()) {
      this.form.markAllAsTouched();
      return;
    }

    const formValue = this.form.getRawValue();
    if (formValue.website) return;

    const payload: ContactSubmission = {
      name: formValue.name.trim(),
      email: formValue.email.trim(),
      company: formValue.company.trim(),
      role: formValue.role,
      topic: formValue.topic.trim(),
      message: formValue.message.trim(),
      consent: formValue.consent,
      sourcePage: window.location.pathname,
      submittedAt: new Date().toISOString()
    };
    this.submitting.set(true);
    this.contact.submit(payload).subscribe({
      next: () => {
        this.success.set(true);
        this.submitting.set(false);
      },
      error: () => {
        this.submitError.set('Something went wrong. Please try again or email us.');
        this.submitting.set(false);
      }
    });
  }
}
