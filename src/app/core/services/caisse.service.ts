import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CaisseOperation, CaisseResume } from '../models/models';

@Injectable({ providedIn: 'root' })
export class CaisseService {
  private base = `${environment.apiUrl}/caisse/operations`;
  constructor(private http: HttpClient) {}

  list(type?: 'encaissement' | 'decaissement'): Observable<CaisseResume> {
    const url = type ? `${this.base}?type=${type}` : this.base;
    return this.http.get<CaisseResume>(url);
  }

  create(payload: Partial<CaisseOperation>): Observable<CaisseOperation> {
    return this.http.post<CaisseOperation>(this.base, payload);
  }
}
