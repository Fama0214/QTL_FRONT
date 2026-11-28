import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ChargeService } from '../../../core/services/charge.service';
import { Charge } from '../../../core/models/models';

@Component({
  selector: 'app-charge-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './charge-list.component.html',
  styleUrl: './charge-list.component.scss',
})
export class ChargeListComponent implements OnInit {
  charges: Charge[] = [];
  loading = true;

  constructor(private chargeService: ChargeService) {}

  ngOnInit(): void {
    this.chargeService.list().subscribe({
      next: (c) => { this.charges = c; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }

  get total(): number {
    return this.charges.reduce((s, c) => s + Number(c.montant), 0);
  }
}
