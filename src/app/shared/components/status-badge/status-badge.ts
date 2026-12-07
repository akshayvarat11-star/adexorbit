import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type Status = 'live' | 'in-development' | 'roadmap';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  template: `
    <span class="badge" [class.live]="status() === 'live'" [class.development]="status() === 'in-development'" [class.roadmap]="status() === 'roadmap'">
      <span class="dot" aria-hidden="true"></span>{{ label }}
    </span>
  `,
  styles: [`
    .badge { display: inline-flex; min-height: 28px; align-items: center; gap: 8px; border: 1px solid var(--line); border-radius: 999px; padding: 3px 11px; color: var(--text-1); font-size: .78rem; font-weight: 600; white-space: nowrap; }
    .dot { width: 7px; height: 7px; flex: 0 0 7px; border-radius: 50%; background: #fff; }
    .development .dot { background: transparent; border: 1px solid #fff; animation: pulse 2s ease-in-out infinite; }
    .roadmap { border-style: dashed; }
    @keyframes pulse { 50% { box-shadow: 0 0 0 4px rgba(255,255,255,.12); } }
    @media (prefers-reduced-motion: reduce) { .development .dot { animation: none; } }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StatusBadge {
  readonly status = input.required<Status>();

  get label(): string {
    switch (this.status()) {
      case 'live': return 'Live';
      case 'in-development': return 'In development';
      case 'roadmap': return 'Roadmap';
    }
  }
}
