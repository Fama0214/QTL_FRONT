import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CaisseService } from '../../../core/services/caisse.service';
import { CaisseResume } from '../../../core/models/models';

@Component({
  selector: 'app-caisse-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './caisse-list.component.html',
  styleUrl: './caisse-list.component.scss',
})
export class CaisseListComponent implements OnInit {
  resume: CaisseResume | null = null;
  loading = true;

  constructor(private caisseService: CaisseService) {}

  ngOnInit(): void {
    this.caisseService.list().subscribe({
      next: (r) => { this.resume = r; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }

  modePaiementLabel(mode: string): string {
    return {
      especes: 'Espèces',
      cheque: 'Chèque',
      virement: 'Virement',
      mobile_money: 'Mobile Money',
    }[mode] || mode;
  }
}
