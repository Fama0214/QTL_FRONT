import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommandeService } from '../../../core/services/commande.service';
import { ClientService } from '../../../core/services/client.service';
import { ProduitService } from '../../../core/services/produit.service';
import { Client, Produit } from '../../../core/models/models';

@Component({
  selector: 'app-commande-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './commande-form.component.html',
  styleUrl: './commande-form.component.scss',
})
export class CommandeFormComponent implements OnInit {
  saving = false;
  errorMessage = '';
  clients: Client[] = [];
  produits: Produit[] = [];

  form!: ReturnType<FormBuilder['group']>;

  constructor(
    private fb: FormBuilder,
    private commandeService: CommandeService,
    private clientService: ClientService,
    private produitService: ProduitService,
    private router: Router
  ) {
    this.form = this.fb.group({
      client_id: [null as number | null, Validators.required],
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

  stockDisponible(produitId: number): number {
    const produit = this.produits.find((p) => p.id === Number(produitId));
    return produit ? produit.quantiteStock : 0;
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
    this.commandeService.create(this.form.value as any).subscribe({
      next: () => this.router.navigate(['/admin/commandes']),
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
