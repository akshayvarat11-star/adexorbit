import { Injectable, computed, signal } from '@angular/core';

export interface CookieConsent {
  version: 1;
  necessary: true;
  analytics: boolean;
  advertising: boolean;
  decidedAt: string;
}

const CONSENT_STORAGE_KEY = 'adexorbit-cookie-consent';

@Injectable({ providedIn: 'root' })
export class CookieConsentService {
  readonly persistenceError = signal('');
  private readonly currentConsent = signal<CookieConsent | null>(this.readStoredConsent());
  readonly consent = this.currentConsent.asReadonly();
  readonly shouldShowBanner = computed(() => this.currentConsent() === null);
  readonly analyticsAllowed = computed(() => this.currentConsent()?.analytics === true);
  readonly advertisingAllowed = computed(() => this.currentConsent()?.advertising === true);

  acceptAll(): void {
    this.saveConsent(true, true);
  }

  necessaryOnly(): void {
    this.saveConsent(false, false);
  }

  private saveConsent(analytics: boolean, advertising: boolean): void {
    const consent: CookieConsent = {
      version: 1,
      necessary: true,
      analytics,
      advertising,
      decidedAt: new Date().toISOString()
    };

    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(consent));
    } catch (error) {
      console.error('Unable to save cookie preferences to localStorage.', error);
      this.persistenceError.set('Your cookie preference could not be saved. Check your browser storage settings and try again.');
      return;
    }

    this.currentConsent.set(consent);
    this.persistenceError.set('');
  }

  private readStoredConsent(): CookieConsent | null {
    try {
      const stored = localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!stored) return null;

      const parsed: unknown = JSON.parse(stored);
      if (this.isCookieConsent(parsed)) return parsed;

      this.persistenceError.set('Stored cookie preferences are invalid. Please choose an option again.');
      return null;
    } catch (error) {
      console.error('Unable to read cookie preferences from localStorage.', error);
      this.persistenceError.set('Cookie preferences could not be read. Please choose an option again.');
      return null;
    }
  }

  private isCookieConsent(value: unknown): value is CookieConsent {
    return typeof value === 'object'
      && value !== null
      && 'version' in value
      && value.version === 1
      && 'necessary' in value
      && value.necessary === true
      && 'analytics' in value
      && typeof value.analytics === 'boolean'
      && 'advertising' in value
      && typeof value.advertising === 'boolean'
      && 'decidedAt' in value
      && typeof value.decidedAt === 'string';
  }
}
