import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Facture } from '../models/models';

@Injectable({ providedIn: 'root' })
export class FactureService {
  private base = `${environment.apiUrl}`;
  constructor(private http: HttpClient) {}

  list(): Observable<Facture[]> {
    return this.http.get<Facture[]>(`${this.base}/factures`);
  }
  genererPourCommande(commandeId: number): Observable<Facture> {
    return this.http.post<Facture>(`${this.base}/commandes/${commandeId}/facture`, {});
  }
  telechargerUrl(factureId: number): string {
    return `${this.base}/factures/${factureId}/pdf`;
  }
}
