import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { PanierService } from '../../core/services/panier.service';
import { BoutiqueService } from '../../core/services/boutique.service';
import { ClientAuthService } from '../../core/services/client-auth.service';

@Component({
  selector: 'app-panier',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './panier.component.html',
  styleUrl: './panier.component.scss',
})
export class PanierComponent {
  envoi = false;
  succes = false;
  erreur = '';

  form!: ReturnType<FormBuilder['group']>;

  constructor(
    private fb: FormBuilder,
    public panier: PanierService,
    private boutiqueService: BoutiqueService,
    public clientAuth: ClientAuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      mode_paiement: ['especes', Validators.required],
      adresse_livraison: ['', Validators.required],
      telephone_livraison: ['', Validators.required],
    });
  }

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

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.erreur = 'Merci de renseigner le mode de paiement et vos informations de livraison.';
      return;
    }

    this.envoi = true;
    this.erreur = '';
    const lignes = this.panier.items().map((l) => ({ produit_id: l.produit.id, quantite: l.quantite }));
    const payload = { lignes, ...(this.form.value as any) };

    this.boutiqueService.commander(payload).subscribe({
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
