import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CaisseService } from '../../../core/services/caisse.service';

@Component({
  selector: 'app-caisse-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './caisse-form.component.html',
  styleUrl: './caisse-form.component.scss',
})
export class CaisseFormComponent {
  saving = false;
  errorMessage = '';

  form!: ReturnType<FormBuilder['group']>;

  constructor(private fb: FormBuilder, private caisseService: CaisseService, private router: Router) {
    this.form = this.fb.group({
    type: ['encaissement', Validators.required],
    montant: [0, [Validators.required, Validators.min(0)]],
    motif: ['', Validators.required],
    mode_paiement: ['especes', Validators.required],
    date_operation: [new Date().toISOString().substring(0, 10), Validators.required],
  });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.errorMessage = '';
    this.caisseService.create(this.form.value as any).subscribe({
      next: () => this.router.navigate(['/admin/caisse']),
      error: (err) => {
        this.saving = false;
        this.errorMessage = err.error?.message || "Une erreur est survenue lors de l'enregistrement.";
      },
    });
  }
}
