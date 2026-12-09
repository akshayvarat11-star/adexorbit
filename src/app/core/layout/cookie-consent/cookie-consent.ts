import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CookieConsentService } from '../../cookie-consent.service';

@Component({
  selector: 'app-cookie-consent',
  standalone: true,
  templateUrl: './cookie-consent.html',
  styleUrl: './cookie-consent.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CookieConsentBanner {
  readonly consent = inject(CookieConsentService);
}
