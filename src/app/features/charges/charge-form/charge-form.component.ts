import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ChargeService } from '../../../core/services/charge.service';

@Component({
  selector: 'app-charge-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './charge-form.component.html',
  styleUrl: './charge-form.component.scss',
})
export class ChargeFormComponent {
  saving = false;
  errorMessage = '';

  categories = ['Loyer', 'Salaires', 'Électricité', 'Eau', 'Transport', 'Fournitures', 'Autre'];

  form!: ReturnType<FormBuilder['group']>;

  constructor(private fb: FormBuilder, private chargeService: ChargeService, private router: Router) {
    this.form = this.fb.group({
    libelle: ['', Validators.required],
    montant: [0, [Validators.required, Validators.min(0)]],
    categorie: ['', Validators.required],
    date_charge: [new Date().toISOString().substring(0, 10), Validators.required],
  });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.errorMessage = '';
    this.chargeService.create(this.form.value as any).subscribe({
      next: () => this.router.navigate(['/admin/charges']),
      error: (err) => {
        this.saving = false;
        this.errorMessage = err.error?.message || "Une erreur est survenue lors de l'enregistrement.";
      },
    });
  }
}
