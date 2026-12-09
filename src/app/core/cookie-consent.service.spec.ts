import { CookieConsentService } from './cookie-consent.service';

const storageKey = 'adexorbit-cookie-consent';

describe('CookieConsentService', () => {
  beforeEach(() => localStorage.removeItem(storageKey));
  afterEach(() => localStorage.removeItem(storageKey));

  it('shows the banner when there is no saved preference', () => {
    const service = new CookieConsentService();

    expect(service.shouldShowBanner()).toBe(true);
    expect(service.analyticsAllowed()).toBe(false);
    expect(service.advertisingAllowed()).toBe(false);
  });

  it('persists necessary-only consent and keeps optional categories disabled', () => {
    const service = new CookieConsentService();
    service.necessaryOnly();

    const reloadedService = new CookieConsentService();
    expect(reloadedService.shouldShowBanner()).toBe(false);
    expect(reloadedService.consent()?.necessary).toBe(true);
    expect(reloadedService.analyticsAllowed()).toBe(false);
    expect(reloadedService.advertisingAllowed()).toBe(false);
  });

  it('persists optional consent only after Accept All', () => {
    const service = new CookieConsentService();
    service.acceptAll();

    const reloadedService = new CookieConsentService();
    expect(reloadedService.shouldShowBanner()).toBe(false);
    expect(reloadedService.analyticsAllowed()).toBe(true);
    expect(reloadedService.advertisingAllowed()).toBe(true);
  });
});
