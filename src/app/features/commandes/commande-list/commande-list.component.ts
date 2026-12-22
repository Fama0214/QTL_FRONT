import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CommandeService } from '../../../core/services/commande.service';
import { FactureService } from '../../../core/services/facture.service';
import { Commande } from '../../../core/models/models';

@Component({
  selector: 'app-commande-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './commande-list.component.html',
  styleUrl: './commande-list.component.scss',
})
export class CommandeListComponent implements OnInit {
  commandes: Commande[] = [];
  loading = true;
  generatingId: number | null = null;
  actionId: number | null = null;
  errorMessage = '';

  constructor(private commandeService: CommandeService, private factureService: FactureService) {}

  ngOnInit(): void {
    this.fetch();
  }

  fetch(): void {
    this.loading = true;
    this.commandeService.list().subscribe({
      next: (c) => { this.commandes = c; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }

  etatClass(etat: string): string {
    switch (etat) {
      case 'validee': return 'badge-success';
      case 'en_attente': return 'badge-warning';
      case 'livree': return 'badge-success';
      case 'annulee': return 'badge-danger';
      default: return 'badge-neutral';
    }
  }

  etatLabel(etat: string): string {
    return { en_attente: 'En attente', validee: 'Validée', livree: 'Livrée', annulee: 'Annulée' }[etat] || etat;
  }

  total(c: Commande): number {
    return c.lignes.reduce((sum, l) => sum + l.quantite * l.prixUnitaire, 0);
  }

  roleLabel(c: Commande): string {
    if (!c.vendeur) return 'Client (en ligne)';
    return { administrateur: 'Administrateur', gerant: 'Gérant', vendeur: 'Vendeur' }[c.vendeur.role] || c.vendeur.role;
  }

  modePaiementLabel(mode?: string): string {
    return {
      especes: 'Espèces',
      cheque: 'Chèque',
      virement: 'Virement',
      mobile_money: 'Mobile Money',
    }[mode || ''] || '—';
  }

  voirFacture(c: Commande): void {
    if (c.facture) {
      this.factureService.ouvrirPdf(c.facture.id);
    }
  }

  genererFacture(c: Commande): void {
    this.generatingId = c.id;
    this.errorMessage = '';
    this.factureService.genererPourCommande(c.id).subscribe({
      next: () => { this.generatingId = null; this.fetch(); },
      error: (err) => {
        this.generatingId = null;
        this.errorMessage = err.error?.message || 'Erreur lors de la génération de la facture.';
      },
    });
  }

  valider(c: Commande): void {
    if (!confirm(`Valider la commande de ${c.client?.nom} ${c.client?.prenom} ? Le stock sera décrémenté.`)) return;
    this.actionId = c.id;
    this.errorMessage = '';
    this.commandeService.valider(c.id).subscribe({
      next: () => { this.actionId = null; this.fetch(); },
      error: (err) => {
        this.actionId = null;
        this.errorMessage = err.error?.message || 'Erreur lors de la validation de la commande.';
      },
    });
  }

  annuler(c: Commande): void {
    if (!confirm(`Annuler la commande de ${c.client?.nom} ${c.client?.prenom} ?`)) return;
    this.actionId = c.id;
    this.errorMessage = '';
    this.commandeService.annuler(c.id).subscribe({
      next: () => { this.actionId = null; this.fetch(); },
      error: (err) => {
        this.actionId = null;
        this.errorMessage = err.error?.message || "Erreur lors de l'annulation de la commande.";
      },
    });
  }
}
