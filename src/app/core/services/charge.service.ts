import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Charge } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ChargeService {
  private base = `${environment.apiUrl}/charges`;
  constructor(private http: HttpClient) {}

  list(): Observable<Charge[]> {
    return this.http.get<Charge[]>(this.base);
  }

  create(payload: Partial<Charge>): Observable<Charge> {
    return this.http.post<Charge>(this.base, payload);
  }
}
