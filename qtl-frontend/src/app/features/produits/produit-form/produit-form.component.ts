import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProduitService } from '../../../core/services/produit.service';
import { CategorieService } from '../../../core/services/categorie.service';
import { Categorie } from '../../../core/models/models';
import {photoUrl, photoUrl as buildPhotoUrl} from '../../../core/utils/photo-url';

@Component({
  selector: 'app-produit-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './produit-form.component.html',
  styleUrl: './produit-form.component.scss',
})
export class ProduitFormComponent implements OnInit {
  photoUrl(photo?: string | null): string {
    return buildPhotoUrl(photo);
  }
  isEdit = false;
  produitId: number | null = null;
  saving = false;
  errorMessage = '';
  categories: Categorie[] = [];

  photoFile: File | null = null;
  photoPreview: string | null = null;

  form!: ReturnType<FormBuilder['group']>;

  constructor(
    private fb: FormBuilder,
    private produitService: ProduitService,
    private categorieService: CategorieService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.fb.group({
      reference: ['', Validators.required],
      designation: ['', Validators.required],
      categorie_id: [null as number | null, Validators.required],
      prixAchat: [0, [Validators.required, Validators.min(0)]],
      prixVente: [0, [Validators.required, Validators.min(0)]],
      quantiteStock: [0, [Validators.required, Validators.min(0)]],
      seuilAlerte: [5, [Validators.required, Validators.min(0)]],
    });
  }

  ngOnInit(): void {
    this.categorieService.list().subscribe((c) => (this.categories = c));

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEdit = true;
      this.produitId = Number(idParam);
      this.produitService.get(this.produitId).subscribe((p) => {
        this.form.patchValue(p as any);
        this.photoPreview = p.photo ? photoUrl(p.photo) : null;
      });
    }
  }

  onPhotoSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    this.photoFile = file;
    const reader = new FileReader();
    reader.onload = () => (this.photoPreview = reader.result as string);
    reader.readAsDataURL(file);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.errorMessage = 'Merci de renseigner tous les champs obligatoires.';
      return;
    }
    this.saving = true;
    this.errorMessage = '';

    const payload: Record<string, any> = { ...this.form.value };
    if (this.photoFile) {
      payload['photo'] = this.photoFile;
    }

    const req = this.isEdit
      ? this.produitService.update(this.produitId!, payload)
      : this.produitService.create(payload);

    req.subscribe({
      next: () => this.router.navigate(['/admin/produits']),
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
