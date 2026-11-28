import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { DevisService } from '../../../core/services/devis.service';
import { ClientService } from '../../../core/services/client.service';
import { ProduitService } from '../../../core/services/produit.service';
import { Client, Produit } from '../../../core/models/models';

@Component({
  selector: 'app-devis-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './devis-form.component.html',
  styleUrl: './devis-form.component.scss',
})
export class DevisFormComponent implements OnInit {
  saving = false;
  errorMessage = '';
  clients: Client[] = [];
  produits: Produit[] = [];

  form!: ReturnType<FormBuilder['group']>;

  constructor(
    private fb: FormBuilder,
    private devisService: DevisService,
    private clientService: ClientService,
    private produitService: ProduitService,
    private router: Router
  ) {
    const dansUnMois = new Date();
    dansUnMois.setDate(dansUnMois.getDate() + 30);

    this.form = this.fb.group({
      client_id: [null as number | null, Validators.required],
      date_validite: [dansUnMois.toISOString().substring(0, 10), Validators.required],
      lignes: this.fb.array([this.creerLigne()]),
    });
  }

  ngOnInit(): void {
    this.clientService.list().subscribe((c) => (this.clients = c));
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

  onProduitChange(index: number): void {
    const produitId = this.lignes.at(index).get('produit_id')?.value;
    const produit = this.produits.find((p) => p.id === Number(produitId));
    if (produit) this.lignes.at(index).get('prixUnitaire')?.setValue(produit.prixVente);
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
    this.errorMessage = '';
    this.devisService.create(this.form.value as any).subscribe({
      next: () => this.router.navigate(['/admin/devis']),
      error: (err) => {
        this.saving = false;
        this.errorMessage = err.error?.message || "Une erreur est survenue lors de l'enregistrement.";
      },
    });
  }
}
