import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { BalanceLigne, EcritureComptable, EtatVentes, GrandLivreCompte } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ComptabiliteService {
  constructor(private http: HttpClient) {}

  journal(debut?: string, fin?: string): Observable<EcritureComptable[]> {
    const params = new URLSearchParams();
    if (debut) params.set('debut', debut);
    if (fin) params.set('fin', fin);
    const qs = params.toString();
    return this.http.get<EcritureComptable[]>(`${environment.apiUrl}/comptabilite/journal${qs ? '?' + qs : ''}`);
  }

  etatVentes(debut?: string, fin?: string): Observable<EtatVentes> {
    const params = new URLSearchParams();
    if (debut) params.set('debut', debut);
    if (fin) params.set('fin', fin);
    const qs = params.toString();
    return this.http.get<EtatVentes>(`${environment.apiUrl}/comptabilite/etat-ventes${qs ? '?' + qs : ''}`);
  }

  grandLivre(): Observable<GrandLivreCompte[]> {
    return this.http.get<GrandLivreCompte[]>(`${environment.apiUrl}/comptabilite/grand-livre`);
  }

  balance(): Observable<BalanceLigne[]> {
    return this.http.get<BalanceLigne[]>(`${environment.apiUrl}/comptabilite/balance`);
  }
}
