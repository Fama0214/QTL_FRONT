import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ClientAuthService } from '../../core/services/client-auth.service';

@Component({
  selector: 'app-client-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './client-login.component.html',
  styleUrl: './client-login.component.scss',
})
export class ClientLoginComponent {
  loading = false;
  errorMessage = '';

  form!: ReturnType<FormBuilder['group']>;

  constructor(private fb: FormBuilder, private clientAuth: ClientAuthService, private router: Router) {
    this.form = this.fb.group({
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
    const { email, motDePasse } = this.form.value;

    this.clientAuth.login(email, motDePasse).subscribe({
      next: () => { this.loading = false; this.router.navigate(['/catalogue']); },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.status === 401
          ? 'E-mail ou mot de passe incorrect.'
          : "Une erreur est survenue. Réessayez.";
      },
    });
  }
}
