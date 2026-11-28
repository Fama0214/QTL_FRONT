import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ComptabiliteService } from '../../../core/services/comptabilite.service';
import { EtatVentes } from '../../../core/models/models';

@Component({
  selector: 'app-etat-ventes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './etat-ventes.component.html',
  styleUrl: './etat-ventes.component.scss',
})
export class EtatVentesComponent implements OnInit {
  etat: EtatVentes | null = null;
  loading = true;
  debut = '';
  fin = '';

  constructor(private comptabiliteService: ComptabiliteService) {}

  ngOnInit(): void {
    this.fetch();
  }

  fetch(): void {
    this.loading = true;
    this.comptabiliteService.etatVentes(this.debut || undefined, this.fin || undefined).subscribe({
      next: (e) => {
        this.etat = e;
        this.debut = e.periode.debut;
        this.fin = e.periode.fin;
        this.loading = false;
      },
      error: () => { this.loading = false; },
    });
  }
}
