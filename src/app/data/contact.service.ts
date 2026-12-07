import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SITE_CONFIG } from '../core/site.config';

export interface ContactSubmission {
  name: string;
  email: string;
  company: string;
  role: string;
  topic: string;
  message: string;
  consent: boolean;
  sourcePage: string;
  submittedAt: string;
}

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly http = inject(HttpClient);

  submit(payload: ContactSubmission): Observable<unknown> {
    return this.http.post<unknown>(SITE_CONFIG.contactEndpoint, payload);
  }
}
