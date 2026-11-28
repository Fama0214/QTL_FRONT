import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InventaireService } from '../../../core/services/inventaire.service';
import { Inventaire } from '../../../core/models/models';

@Component({
  selector: 'app-inventaire-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './inventaire-page.component.html',
  styleUrl: './inventaire-page.component.scss',
})
export class InventairePageComponent implements OnInit {
  inventaire: Inventaire | null = null;
  loading = true;
  search = '';

  constructor(private inventaireService: InventaireService) {}

  ngOnInit(): void {
    this.inventaireService.get().subscribe({
      next: (i) => { this.inventaire = i; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }

  get produitsFiltres() {
    if (!this.inventaire) return [];
    if (!this.search.trim()) return this.inventaire.produits;
    const s = this.search.toLowerCase();
    return this.inventaire.produits.filter(
      (p) => p.designation.toLowerCase().includes(s) || p.reference.toLowerCase().includes(s)
    );
  }
}
