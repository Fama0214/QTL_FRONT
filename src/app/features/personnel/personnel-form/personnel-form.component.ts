import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PersonnelService } from '../../../core/services/personnel.service';

@Component({
  selector: 'app-personnel-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './personnel-form.component.html',
  styleUrl: './personnel-form.component.scss',
})
export class PersonnelFormComponent implements OnInit {
  isEdit = false;
  personnelId: number | null = null;
  saving = false;
  errorMessage = '';

  form!: ReturnType<FormBuilder['group']>;

  constructor(
    private fb: FormBuilder,
    private personnelService: PersonnelService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      poste: ['', Validators.required],
      salaire: [null as number | null],
      telephone: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEdit = true;
      this.personnelId = Number(idParam);
      this.personnelService.get(this.personnelId).subscribe((p) => this.form.patchValue(p));
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.errorMessage = '';
    const payload = this.form.value as any;
    const req = this.isEdit
      ? this.personnelService.update(this.personnelId!, payload)
      : this.personnelService.create(payload);

    req.subscribe({
      next: () => this.router.navigate(['/admin/personnel']),
      error: (err) => {
        this.saving = false;
        if (err.status === 422 && err.error?.errors) {
          const premiereErreur = Object.values(err.error.errors)[0] as string[];
          this.errorMessage = premiereErreur[0];
        } else {
          this.errorMessage = err.error?.message || "Une erreur est survenue lors de l'enregistrement.";
        }
      },
    });
  }
}
