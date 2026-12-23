import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BoutiqueService } from '../../core/services/boutique.service';
import { FactureService } from '../../core/services/facture.service';
import { Commande } from '../../core/models/models';

@Component({
  selector: 'app-mes-commandes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mes-commandes.component.html',
  styleUrl: './mes-commandes.component.scss',
})
export class MesCommandesComponent implements OnInit {
  commandes: Commande[] = [];
  loading = true;

  constructor(
    private boutiqueService: BoutiqueService,
    private factureService: FactureService,
  ) {}

  ngOnInit(): void {
    this.boutiqueService.mesCommandes().subscribe({
      next: (c) => { this.commandes = c; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }

  telechargerFacture(c: Commande): void {
    if (c.facture) {
      this.factureService.telecharger(c.facture.id);
    }
  }

  etatLabel(etat: string): string {
    return { en_attente: 'En attente', validee: 'Validée', livree: 'Livrée', annulee: 'Annulée' }[etat] || etat;
  }

  etatClass(etat: string): string {
    switch (etat) {
      case 'validee': case 'livree': return 'badge-success';
      case 'en_attente': return 'badge-warning';
      case 'annulee': return 'badge-danger';
      default: return 'badge-neutral';
    }
  }

  total(c: Commande): number {
    return c.lignes.reduce((s, l) => s + l.quantite * l.prixUnitaire, 0);
  }
}