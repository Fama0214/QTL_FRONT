import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Client } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ClientService {
  private base = `${environment.apiUrl}/clients`;
  constructor(private http: HttpClient) {}

  list(search?: string): Observable<Client[]> {
    const url = search ? `${this.base}?q=${encodeURIComponent(search)}` : this.base;
    return this.http.get<Client[]>(url);
  }
  get(id: number): Observable<Client> {
    return this.http.get<Client>(`${this.base}/${id}`);
  }
  create(payload: Partial<Client>): Observable<Client> {
    return this.http.post<Client>(this.base, payload);
  }
  update(id: number, payload: Partial<Client>): Observable<Client> {
    return this.http.put<Client>(`${this.base}/${id}`, payload);
  }
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
