import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatistiqueService } from '../../../core/services/statistique.service';
import { StatClient, StatFournisseur, StatProduit } from '../../../core/models/models';

@Component({
  selector: 'app-statistiques-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './statistiques-dashboard.component.html',
  styleUrl: './statistiques-dashboard.component.scss',
})
export class StatistiquesDashboardComponent implements OnInit {
  produits: StatProduit[] = [];
  clients: StatClient[] = [];
  fournisseurs: StatFournisseur[] = [];
  loading = true;

  constructor(private statistiqueService: StatistiqueService) {}

  ngOnInit(): void {
    this.statistiqueService.produits().subscribe((p) => (this.produits = p.slice(0, 10)));
    this.statistiqueService.clients().subscribe((c) => (this.clients = c.slice(0, 10)));
    this.statistiqueService.fournisseurs().subscribe((f) => {
      this.fournisseurs = f.slice(0, 10);
      this.loading = false;
    });
  }
}
