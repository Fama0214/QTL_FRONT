import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { PanierService } from '../../core/services/panier.service';
import { BoutiqueService } from '../../core/services/boutique.service';
import { ClientAuthService } from '../../core/services/client-auth.service';

@Component({
  selector: 'app-panier',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './panier.component.html',
  styleUrl: './panier.component.scss',
})
export class PanierComponent {
  envoi = false;
  succes = false;
  erreur = '';

  constructor(
    public panier: PanierService,
    private boutiqueService: BoutiqueService,
    public clientAuth: ClientAuthService,
    private router: Router
  ) {}

  incrementer(produitId: number, quantite: number): void {
    this.panier.modifierQuantite(produitId, quantite + 1);
  }

  decrementer(produitId: number, quantite: number): void {
    this.panier.modifierQuantite(produitId, quantite - 1);
  }

  retirer(produitId: number): void {
    this.panier.retirer(produitId);
  }

  validerCommande(): void {
    if (!this.clientAuth.isAuthenticated()) {
      this.router.navigate(['/connexion']);
      return;
    }

    this.envoi = true;
    this.erreur = '';
    const lignes = this.panier.items().map((l) => ({ produit_id: l.produit.id, quantite: l.quantite }));

    this.boutiqueService.commander(lignes).subscribe({
      next: () => {
        this.envoi = false;
        this.succes = true;
        this.panier.vider();
      },
      error: (err) => {
        this.envoi = false;
        this.erreur = err.error?.message || 'Une erreur est survenue lors de la commande.';
      },
    });
  }
}
