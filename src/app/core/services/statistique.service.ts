import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { StatClient, StatFournisseur, StatProduit } from '../models/models';

@Injectable({ providedIn: 'root' })
export class StatistiqueService {
  constructor(private http: HttpClient) {}

  produits(): Observable<StatProduit[]> {
    return this.http.get<StatProduit[]>(`${environment.apiUrl}/statistiques/produits`);
  }

  ventes(): Observable<{ date: string; nombreCommandes: number }[]> {
    return this.http.get<{ date: string; nombreCommandes: number }[]>(`${environment.apiUrl}/statistiques/ventes`);
  }

  clients(): Observable<StatClient[]> {
    return this.http.get<StatClient[]>(`${environment.apiUrl}/statistiques/clients`);
  }

  fournisseurs(): Observable<StatFournisseur[]> {
    return this.http.get<StatFournisseur[]>(`${environment.apiUrl}/statistiques/fournisseurs`);
  }
}
