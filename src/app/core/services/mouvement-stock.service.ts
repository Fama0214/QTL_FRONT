import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { MouvementStock } from '../models/models';

@Injectable({ providedIn: 'root' })
export class MouvementStockService {
  constructor(private http: HttpClient) {}

  list(produitId?: number): Observable<MouvementStock[]> {
    const url = produitId
      ? `${environment.apiUrl}/stocks/mouvements?produit_id=${produitId}`
      : `${environment.apiUrl}/stocks/mouvements`;
    return this.http.get<MouvementStock[]>(url);
  }

  ajuster(payload: { produit_id: number; nouvelle_quantite: number; motif: string }): Observable<MouvementStock> {
    return this.http.post<MouvementStock>(`${environment.apiUrl}/stocks/ajustement`, payload);
  }
}
