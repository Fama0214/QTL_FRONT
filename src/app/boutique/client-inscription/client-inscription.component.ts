import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ClientAuthService } from '../../core/services/client-auth.service';

@Component({
  selector: 'app-client-inscription',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './client-inscription.component.html',
  styleUrl: './client-inscription.component.scss',
})
export class ClientInscriptionComponent {
  loading = false;
  errorMessage = '';

  form!: ReturnType<FormBuilder['group']>;

  constructor(private fb: FormBuilder, private clientAuth: ClientAuthService, private router: Router) {
    this.form = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      telephone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      motDePasse: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.errorMessage = '';

    this.clientAuth.inscription(this.form.value as any).subscribe({
      next: () => { this.loading = false; this.router.navigate(['/catalogue']); },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.errors?.email
          ? 'Cette adresse e-mail est déjà utilisée.'
          : 'Une erreur est survenue. Vérifiez vos informations.';
      },
    });
  }
}
