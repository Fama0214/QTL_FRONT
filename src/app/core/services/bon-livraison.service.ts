import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { BonLivraison } from '../models/models';

@Injectable({ providedIn: 'root' })
export class BonLivraisonService {
  private base = `${environment.apiUrl}/bons-livraison`;
  constructor(private http: HttpClient) {}

  list(): Observable<BonLivraison[]> {
    return this.http.get<BonLivraison[]>(this.base);
  }

  create(commandeId: number): Observable<BonLivraison> {
    return this.http.post<BonLivraison>(this.base, { commande_id: commandeId });
  }

  marquerLivre(id: number): Observable<BonLivraison> {
    return this.http.post<BonLivraison>(`${this.base}/${id}/livrer`, {});
  }
}
