import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BonLivraisonService } from '../../../core/services/bon-livraison.service';
import { CommandeService } from '../../../core/services/commande.service';
import { BonLivraison, Commande } from '../../../core/models/models';

@Component({
  selector: 'app-livraison-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './livraison-list.component.html',
  styleUrl: './livraison-list.component.scss',
})
export class LivraisonListComponent implements OnInit {
  bons: BonLivraison[] = [];
  commandesValideesSansBon: Commande[] = [];
  loading = true;
  creatingId: number | null = null;
  errorMessage = '';

  constructor(
    private bonService: BonLivraisonService,
    private commandeService: CommandeService
  ) {}

  ngOnInit(): void {
    this.fetch();
  }

  fetch(): void {
    this.loading = true;
    this.bonService.list().subscribe({
      next: (bons) => {
        this.bons = bons;
        const commandeIdsAvecBon = new Set(bons.map((b) => b.commande_id));
        this.commandeService.list().subscribe((commandes) => {
          this.commandesValideesSansBon = commandes.filter(
            (c) => c.etat === 'validee' && !commandeIdsAvecBon.has(c.id)
          );
          this.loading = false;
        });
      },
      error: () => { this.loading = false; },
    });
  }

  creerBon(commande: Commande): void {
    this.creatingId = commande.id;
    this.errorMessage = '';
    this.bonService.create(commande.id).subscribe({
      next: () => { this.creatingId = null; this.fetch(); },
      error: (err) => {
        this.creatingId = null;
        this.errorMessage = err.error?.message || 'Erreur lors de la création du bon de livraison.';
      },
    });
  }

  marquerLivre(bon: BonLivraison): void {
    this.bonService.marquerLivre(bon.id).subscribe(() => this.fetch());
  }
}
