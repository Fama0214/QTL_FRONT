import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Commande, Devis } from '../models/models';

@Injectable({ providedIn: 'root' })
export class DevisService {
  private base = `${environment.apiUrl}/devis`;
  constructor(private http: HttpClient) {}

  list(): Observable<Devis[]> {
    return this.http.get<Devis[]>(this.base);
  }

  create(payload: { client_id: number; date_validite: string; lignes: { produit_id: number; quantite: number; prixUnitaire: number }[] }): Observable<Devis> {
    return this.http.post<Devis>(this.base, payload);
  }

  accepter(id: number): Observable<Devis> {
    return this.http.post<Devis>(`${this.base}/${id}/accepter`, {});
  }

  refuser(id: number): Observable<Devis> {
    return this.http.post<Devis>(`${this.base}/${id}/refuser`, {});
  }

  convertir(id: number): Observable<Commande> {
    return this.http.post<Commande>(`${this.base}/${id}/convertir`, {});
  }
}
