import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FournisseurService } from '../../../core/services/fournisseur.service';
import { Fournisseur } from '../../../core/models/models';

@Component({
  selector: 'app-fournisseur-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './fournisseur-list.component.html',
  styleUrl: './fournisseur-list.component.scss',
})
export class FournisseurListComponent implements OnInit {
  fournisseurs: Fournisseur[] = [];
  loading = true;

  constructor(private fournisseurService: FournisseurService) {}

  ngOnInit(): void {
    this.fournisseurService.list().subscribe({
      next: (f) => { this.fournisseurs = f; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }
}
