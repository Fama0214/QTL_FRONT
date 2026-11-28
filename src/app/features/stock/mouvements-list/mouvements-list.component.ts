import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MouvementStockService } from '../../../core/services/mouvement-stock.service';
import { MouvementStock } from '../../../core/models/models';

@Component({
  selector: 'app-mouvements-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './mouvements-list.component.html',
  styleUrl: './mouvements-list.component.scss',
})
export class MouvementsListComponent implements OnInit {
  mouvements: MouvementStock[] = [];
  loading = true;

  constructor(private mouvementService: MouvementStockService) {}

  ngOnInit(): void {
    this.mouvementService.list().subscribe({
      next: (m) => { this.mouvements = m; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }

  typeLabel(type: string): string {
    return { entree: 'Entrée', sortie: 'Sortie', ajustement: 'Ajustement' }[type] || type;
  }

  typeClass(type: string): string {
    switch (type) {
      case 'entree': return 'badge-success';
      case 'sortie': return 'badge-warning';
      case 'ajustement': return 'badge-neutral';
      default: return 'badge-neutral';
    }
  }
}
