import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PersonnelService } from '../../../core/services/personnel.service';
import { Personnel } from '../../../core/models/models';

@Component({
  selector: 'app-personnel-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './personnel-list.component.html',
  styleUrl: './personnel-list.component.scss',
})
export class PersonnelListComponent implements OnInit {
  personnel: Personnel[] = [];
  loading = true;

  constructor(private personnelService: PersonnelService) {}

  ngOnInit(): void {
    this.personnelService.list().subscribe({
      next: (p) => { this.personnel = p; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }

  supprimer(p: Personnel): void {
    if (!confirm(`Retirer "${p.nom} ${p.prenom}" du personnel ?`)) return;
    this.personnelService.delete(p.id).subscribe(() => {
      this.personnel = this.personnel.filter((x) => x.id !== p.id);
    });
  }
}
