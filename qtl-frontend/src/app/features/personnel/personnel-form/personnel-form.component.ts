import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { PersonnelService } from '../../../core/services/personnel.service';

@Component({
  selector: 'app-personnel-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './personnel-form.component.html',
  styleUrl: './personnel-form.component.scss',
})
export class PersonnelFormComponent {
  saving = false;
  errorMessage = '';

  form!: ReturnType<FormBuilder['group']>;

  constructor(
    private fb: FormBuilder,
    private personnelService: PersonnelService,
    private router: Router
  ) {
    this.form = this.fb.group({
    nom: ['', Validators.required],
    prenom: ['', Validators.required],
    poste: ['', Validators.required],
    telephone: ['', Validators.required],
  });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.personnelService.create(this.form.value as any).subscribe({
      next: () => this.router.navigate(['/admin/personnel']),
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
