import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MouvementStockService } from '../../../core/services/mouvement-stock.service';
import { ProduitService } from '../../../core/services/produit.service';
import { Produit } from '../../../core/models/models';

@Component({
  selector: 'app-ajustement-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './ajustement-form.component.html',
  styleUrl: './ajustement-form.component.scss',
})
export class AjustementFormComponent implements OnInit {
  saving = false;
  errorMessage = '';
  produits: Produit[] = [];
  stockActuel: number | null = null;

  form!: ReturnType<FormBuilder['group']>;

  constructor(
    private fb: FormBuilder,
    private mouvementService: MouvementStockService,
    private produitService: ProduitService,
    private router: Router
  ) {
    this.form = this.fb.group({
    produit_id: [null as number | null, Validators.required],
    nouvelle_quantite: [0, [Validators.required, Validators.min(0)]],
    motif: ['', Validators.required],
  });
  }

  ngOnInit(): void {
    this.produitService.list().subscribe((p) => (this.produits = p));
  }

  onProduitChange(): void {
    const id = this.form.get('produit_id')?.value;
    const produit = this.produits.find((p) => p.id === Number(id));
    this.stockActuel = produit ? produit.quantiteStock : null;
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.errorMessage = '';
    this.mouvementService.ajuster(this.form.value as any).subscribe({
      next: () => this.router.navigate(['/admin/stock']),
      error: (err) => {
        this.saving = false;
        this.errorMessage = err.error?.message || "Une erreur est survenue lors de l'ajustement.";
      },
    });
  }
}
