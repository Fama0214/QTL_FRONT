import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AchatService } from '../../../core/services/achat.service';
import { Achat } from '../../../core/models/models';

@Component({
  selector: 'app-achat-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './achat-list.component.html',
  styleUrl: './achat-list.component.scss',
})
export class AchatListComponent implements OnInit {
  achats: Achat[] = [];
  loading = true;

  constructor(private achatService: AchatService) {}

  ngOnInit(): void {
    this.achatService.list().subscribe({
      next: (a) => { this.achats = a; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }

  total(a: Achat): number {
    return a.lignes.reduce((sum, l) => sum + l.quantite * l.prixUnitaire, 0);
  }
}
