import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-journey-flow',
  standalone: true,
  templateUrl: './journey-flow.component.html',
  styleUrl: './journey-flow.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class JourneyFlowComponent {}
