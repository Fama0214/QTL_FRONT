import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Commande, ProduitCatalogue } from '../models/models';

@Injectable({ providedIn: 'root' })
export class BoutiqueService {
  constructor(private http: HttpClient) {}

  catalogue(search?: string, categorieId?: number | null): Observable<ProduitCatalogue[]> {
    const params = new URLSearchParams();
    if (search) params.set('q', search);
    if (categorieId) params.set('categorie_id', String(categorieId));
    const qs = params.toString();
    const url = `${environment.apiUrl}/boutique/produits${qs ? '?' + qs : ''}`;
    return this.http.get<ProduitCatalogue[]>(url);
  }

  mesCommandes(): Observable<Commande[]> {
    return this.http.get<Commande[]>(`${environment.apiUrl}/boutique/mes-commandes`);
  }

  commander(payload: {
    lignes: { produit_id: number; quantite: number }[];
    mode_paiement: string;
    adresse_livraison: string;
    telephone_livraison: string;
  }): Observable<Commande> {
    return this.http.post<Commande>(`${environment.apiUrl}/boutique/commandes`, payload);
  }
}
