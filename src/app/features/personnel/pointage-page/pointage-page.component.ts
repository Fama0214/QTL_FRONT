import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { PointageService } from '../../../core/services/pointage.service';
import { PointageLigne } from '../../../core/models/models';

@Component({
  selector: 'app-pointage-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './pointage-page.component.html',
  styleUrl: './pointage-page.component.scss',
})
export class PointagePageComponent implements OnInit {
  date = new Date().toISOString().substring(0, 10);
  lignes: PointageLigne[] = [];
  loading = true;
  savingId: number | null = null;

  constructor(private pointageService: PointageService) {}

  ngOnInit(): void {
    this.fetch();
  }

  fetch(): void {
    this.loading = true;
    this.pointageService.list(this.date).subscribe({
      next: (l) => { this.lignes = l; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }

  pointer(ligne: PointageLigne, statut: 'present' | 'absent' | 'retard'): void {
    this.savingId = ligne.personnel.id;
    this.pointageService
      .pointer({ personnel_id: ligne.personnel.id, date_pointage: this.date, statut })
      .subscribe({
        next: () => {
          this.savingId = null;
          ligne.statut = statut;
        },
        error: () => { this.savingId = null; },
      });
  }

  statutClass(statut?: string): string {
    switch (statut) {
      case 'present': return 'badge-success';
      case 'retard': return 'badge-warning';
      case 'absent': return 'badge-danger';
      default: return 'badge-neutral';
    }
  }

  statutLabel(statut?: string): string {
    return { present: 'Présent', absent: 'Absent', retard: 'Retard' }[statut || ''] || 'Non pointé';
  }
}
