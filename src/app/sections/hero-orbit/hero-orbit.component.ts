import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-hero-orbit',
  standalone: true,
  templateUrl: './hero-orbit.component.html',
  styleUrl: './hero-orbit.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroOrbitComponent {}
