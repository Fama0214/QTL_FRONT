import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ComptabiliteService } from '../../../core/services/comptabilite.service';
import { EcritureComptable } from '../../../core/models/models';

@Component({
  selector: 'app-journal-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './journal-list.component.html',
  styleUrl: './journal-list.component.scss',
})
export class JournalListComponent implements OnInit {
  ecritures: EcritureComptable[] = [];
  loading = true;

  constructor(private comptabiliteService: ComptabiliteService) {}

  ngOnInit(): void {
    this.comptabiliteService.journal().subscribe({
      next: (e) => { this.ecritures = e; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }
}
