import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FactureService } from '../../../core/services/facture.service';
import { Facture } from '../../../core/models/models';

@Component({
  selector: 'app-facture-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './facture-list.component.html',
  styleUrl: './facture-list.component.scss',
})
export class FactureListComponent implements OnInit {
  factures: Facture[] = [];
  loading = true;

  constructor(private factureService: FactureService) {}

  ngOnInit(): void {
    this.factureService.list().subscribe({
      next: (f) => { this.factures = f; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }

  voirPdf(f: Facture): void {
    this.factureService.ouvrirPdf(f.id);
  }

  telechargerPdf(f: Facture): void {
    this.factureService.telecharger(f.id);
  }

  telechargerUrl(f: Facture): string {
    return this.factureService.telechargerUrl(f.id);
  }
}
