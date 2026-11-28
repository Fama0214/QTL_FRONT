import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Personnel } from '../models/models';

@Injectable({ providedIn: 'root' })
export class PersonnelService {
  private base = `${environment.apiUrl}/personnel`;
  constructor(private http: HttpClient) {}

  list(): Observable<Personnel[]> {
    return this.http.get<Personnel[]>(this.base);
  }

  get(id: number): Observable<Personnel> {
    return this.http.get<Personnel>(`${this.base}/${id}`);
  }

  create(payload: Partial<Personnel>): Observable<Personnel> {
    return this.http.post<Personnel>(this.base, payload);
  }

  update(id: number, payload: Partial<Personnel>): Observable<Personnel> {
    return this.http.put<Personnel>(`${this.base}/${id}`, payload);
  }

  payerSalaire(id: number): Observable<any> {
    return this.http.post(`${this.base}/${id}/payer-salaire`, {});
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
