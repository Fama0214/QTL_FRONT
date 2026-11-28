import { Injectable, computed, signal } from '@angular/core';
import { PanierLigne, ProduitCatalogue } from '../models/models';

@Injectable({ providedIn: 'root' })
export class PanierService {
  private lignes = signal<PanierLigne[]>([]);

  readonly items = this.lignes.asReadonly();
  readonly totalArticles = computed(() => this.lignes().reduce((s, l) => s + l.quantite, 0));
  readonly totalGeneral = computed(() =>
    this.lignes().reduce((s, l) => s + l.quantite * l.produit.prixVente, 0)
  );

  ajouter(produit: ProduitCatalogue): void {
    const existant = this.lignes().find((l) => l.produit.id === produit.id);
    if (existant) {
      this.lignes.update((ls) =>
        ls.map((l) => (l.produit.id === produit.id ? { ...l, quantite: l.quantite + 1 } : l))
      );
    } else {
      this.lignes.update((ls) => [...ls, { produit, quantite: 1 }]);
    }
  }

  modifierQuantite(produitId: number, quantite: number): void {
    if (quantite <= 0) {
      this.retirer(produitId);
      return;
    }
    this.lignes.update((ls) => ls.map((l) => (l.produit.id === produitId ? { ...l, quantite } : l)));
  }

  retirer(produitId: number): void {
    this.lignes.update((ls) => ls.filter((l) => l.produit.id !== produitId));
  }

  vider(): void {
    this.lignes.set([]);
  }
}
