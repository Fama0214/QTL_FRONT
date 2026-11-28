import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BoutiqueService } from '../../core/services/boutique.service';
import { CategorieService } from '../../core/services/categorie.service';
import { PanierService } from '../../core/services/panier.service';
import { Categorie, ProduitCatalogue } from '../../core/models/models';
import { photoUrl as buildPhotoUrl } from '../../core/utils/photo-url';


@Component({
  selector: 'app-catalogue',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './catalogue.component.html',
  styleUrl: './catalogue.component.scss',
})
export class CatalogueComponent implements OnInit {
  photoUrl = photoUrl;
  produits: ProduitCatalogue[] = [];
  categories: Categorie[] = [];
  loading = true;
  search = '';
  categorieId: number | null = null;
  ajoutes = new Set<number>();

  constructor(
    private boutiqueService: BoutiqueService,
    private categorieService: CategorieService,
    public panier: PanierService
  ) {}

  ngOnInit(): void {
    this.categorieService.list().subscribe((c) => (this.categories = c));
    this.fetch();
  }

  fetch(): void {
    this.loading = true;
    this.boutiqueService.catalogue(this.search, this.categorieId).subscribe({
      next: (p) => { this.produits = p; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }

  onCategorieChange(): void {
    this.fetch();
  }

  ajouterAuPanier(p: ProduitCatalogue): void {
    this.panier.ajouter(p);
    this.ajoutes.add(p.id);
    setTimeout(() => this.ajoutes.delete(p.id), 1200);
  }
}
