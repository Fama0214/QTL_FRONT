import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Achat } from '../models/models';

@Injectable({ providedIn: 'root' })
export class AchatService {
  private base = `${environment.apiUrl}/achats`;
  constructor(private http: HttpClient) {}

  list(): Observable<Achat[]> {
    return this.http.get<Achat[]>(this.base);
  }
  create(payload: Partial<Achat>): Observable<Achat> {
    return this.http.post<Achat>(this.base, payload);
  }
}
