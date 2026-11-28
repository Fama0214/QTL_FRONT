import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DevisService } from '../../../core/services/devis.service';
import { Devis } from '../../../core/models/models';

@Component({
  selector: 'app-devis-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './devis-list.component.html',
  styleUrl: './devis-list.component.scss',
})
export class DevisListComponent implements OnInit {
  devisListe: Devis[] = [];
  loading = true;
  actionId: number | null = null;
  errorMessage = '';

  constructor(private devisService: DevisService) {}

  ngOnInit(): void {
    this.fetch();
  }

  fetch(): void {
    this.loading = true;
    this.devisService.list().subscribe({
      next: (d) => { this.devisListe = d; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }

  total(d: Devis): number {
    return d.lignes.reduce((s, l) => s + l.quantite * l.prixUnitaire, 0);
  }

  statutLabel(s: string): string {
    return { en_attente: 'En attente', accepte: 'Accepté', refuse: 'Refusé', expire: 'Expiré', converti: 'Converti en commande' }[s] || s;
  }

  statutClass(s: string): string {
    switch (s) {
      case 'accepte': return 'badge-success';
      case 'en_attente': return 'badge-warning';
      case 'refuse': case 'expire': return 'badge-danger';
      case 'converti': return 'badge-neutral';
      default: return 'badge-neutral';
    }
  }

  accepter(d: Devis): void {
    this.actionId = d.id;
    this.devisService.accepter(d.id).subscribe({
      next: () => { this.actionId = null; this.fetch(); },
      error: () => { this.actionId = null; },
    });
  }

  refuser(d: Devis): void {
    this.actionId = d.id;
    this.devisService.refuser(d.id).subscribe({
      next: () => { this.actionId = null; this.fetch(); },
      error: () => { this.actionId = null; },
    });
  }

  convertir(d: Devis): void {
    this.actionId = d.id;
    this.errorMessage = '';
    this.devisService.convertir(d.id).subscribe({
      next: () => { this.actionId = null; this.fetch(); },
      error: (err) => {
        this.actionId = null;
        this.errorMessage = err.error?.message || 'Erreur lors de la conversion en commande.';
      },
    });
  }
}
