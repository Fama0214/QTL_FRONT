import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProduitService } from '../../../core/services/produit.service';
import { Produit } from '../../../core/models/models';
import { photoUrl as buildPhotoUrl } from '../../../core/utils/photo-url';

@Component({
  selector: 'app-produit-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './produit-list.component.html',
  styleUrl: './produit-list.component.scss',
})
export class ProduitListComponent implements OnInit {
  produits: Produit[] = [];
  loading = true;
  search = '';

  constructor(private produitService: ProduitService) {}

  ngOnInit(): void {
    this.fetch();
  }

  fetch(): void {
    this.loading = true;
    this.produitService.list(this.search).subscribe({
      next: (p) => { this.produits = p; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }

  onSearch(): void {
    this.fetch();
  }

  supprimer(p: Produit): void {
    if (!confirm(`Supprimer le produit "${p.designation}" ?`)) return;
    this.produitService.delete(p.id).subscribe(() => this.fetch());
  }

  stockClass(p: Produit): string {
    return p.quantiteStock <= p.seuilAlerte ? 'badge-danger' : 'badge-success';
  }
}
