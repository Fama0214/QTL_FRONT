import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AchatService } from '../../../core/services/achat.service';
import { FournisseurService } from '../../../core/services/fournisseur.service';
import { ProduitService } from '../../../core/services/produit.service';
import { Fournisseur, Produit } from '../../../core/models/models';

@Component({
  selector: 'app-achat-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './achat-form.component.html',
  styleUrl: './achat-form.component.scss',
})
export class AchatFormComponent implements OnInit {
  saving = false;
  errorMessage = '';
  fournisseurs: Fournisseur[] = [];
  produits: Produit[] = [];

  form!: ReturnType<FormBuilder['group']>;

  constructor(
    private fb: FormBuilder,
    private achatService: AchatService,
    private fournisseurService: FournisseurService,
    private produitService: ProduitService,
    private router: Router
  ) {
    this.form = this.fb.group({
      fournisseur_id: [null as number | null, Validators.required],
      lignes: this.fb.array([this.creerLigne()]),
    });
  }

  ngOnInit(): void {
    this.fournisseurService.list().subscribe((f) => (this.fournisseurs = f));
    this.produitService.list().subscribe((p) => (this.produits = p));
  }

  get lignes(): FormArray {
    return this.form.get('lignes') as FormArray;
  }

  creerLigne() {
    return this.fb.group({
      produit_id: [null as number | null, Validators.required],
      quantite: [1, [Validators.required, Validators.min(1)]],
      prixUnitaire: [0, [Validators.required, Validators.min(0)]],
    });
  }

  ajouterLigne(): void {
    this.lignes.push(this.creerLigne());
  }

  supprimerLigne(index: number): void {
    if (this.lignes.length > 1) this.lignes.removeAt(index);
  }

  stockActuel(produitId: number): number {
    const produit = this.produits.find((p) => p.id === Number(produitId));
    return produit ? produit.quantiteStock : 0;
  }

  prixVenteActuel(produitId: number): number {
    const produit = this.produits.find((p) => p.id === Number(produitId));
    return produit ? produit.prixVente : 0;
  }

  get totalGeneral(): number {
    return this.lignes.controls.reduce((sum, l) => {
      const q = Number(l.get('quantite')?.value) || 0;
      const pu = Number(l.get('prixUnitaire')?.value) || 0;
      return sum + q * pu;
    }, 0);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.achatService.create(this.form.value as any).subscribe({
      next: () => this.router.navigate(['/admin/achats']),
      error: (err) => {
        this.saving = false;
        if (err.status === 422 && err.error?.errors) {
          const premiereErreur = Object.values(err.error.errors)[0] as string[];
          this.errorMessage = premiereErreur[0];
        } else {
          this.errorMessage = "Une erreur est survenue lors de l'enregistrement. Vérifiez votre connexion à l'API.";
        }
      },
    });
  }
}
