import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ComptabiliteService } from '../../../core/services/comptabilite.service';
import { BalanceLigne, GrandLivreCompte } from '../../../core/models/models';

@Component({
  selector: 'app-grand-livre',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './grand-livre.component.html',
  styleUrl: './grand-livre.component.scss',
})
export class GrandLivreComponent implements OnInit {
  comptes: GrandLivreCompte[] = [];
  balance: BalanceLigne[] = [];
  loading = true;
  vue: 'grand-livre' | 'balance' = 'grand-livre';

  constructor(private comptabiliteService: ComptabiliteService) {}

  ngOnInit(): void {
    this.comptabiliteService.grandLivre().subscribe((c) => (this.comptes = c));
    this.comptabiliteService.balance().subscribe((b) => {
      this.balance = b;
      this.loading = false;
    });
  }

  get totalDebitBalance(): number {
    return this.balance.reduce((s, b) => s + b.totalDebit, 0);
  }

  get totalCreditBalance(): number {
    return this.balance.reduce((s, b) => s + b.totalCredit, 0);
  }
}
