import { environment } from '../../environments/environment';

export const SITE_CONFIG = {
  name: 'AdExOrbit',
  siteUrl: environment.siteUrl,
  contactEndpoint: environment.contactEndpoint,
  logo: `${environment.siteUrl}/adexorbit/png/adexorbit_symbol_white_3000w.png`,
  socialImage: `${environment.siteUrl}/adexorbit-og.svg`
} as const;
