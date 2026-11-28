import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { FournisseurService } from '../../../core/services/fournisseur.service';

@Component({
  selector: 'app-fournisseur-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './fournisseur-form.component.html',
  styleUrl: './fournisseur-form.component.scss',
})
export class FournisseurFormComponent {
  saving = false;
  errorMessage = '';

  form!: ReturnType<FormBuilder['group']>;

  constructor(
    private fb: FormBuilder,
    private fournisseurService: FournisseurService,
    private router: Router
  ) {
    this.form = this.fb.group({
    nom: ['', Validators.required],
    contact: ['', Validators.required],
    adresse: ['', Validators.required],
  });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.fournisseurService.create(this.form.value as any).subscribe({
      next: () => this.router.navigate(['/admin/fournisseurs']),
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
