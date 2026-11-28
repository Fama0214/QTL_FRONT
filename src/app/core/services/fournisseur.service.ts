import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Fournisseur } from '../models/models';

@Injectable({ providedIn: 'root' })
export class FournisseurService {
  private base = `${environment.apiUrl}/fournisseurs`;
  constructor(private http: HttpClient) {}

  list(): Observable<Fournisseur[]> {
    return this.http.get<Fournisseur[]>(this.base);
  }

  get(id: number): Observable<Fournisseur> {
    return this.http.get<Fournisseur>(`${this.base}/${id}`);
  }

  create(payload: Partial<Fournisseur>): Observable<Fournisseur> {
    return this.http.post<Fournisseur>(this.base, payload);
  }

  update(id: number, payload: Partial<Fournisseur>): Observable<Fournisseur> {
    return this.http.put<Fournisseur>(`${this.base}/${id}`, payload);
  }
}
