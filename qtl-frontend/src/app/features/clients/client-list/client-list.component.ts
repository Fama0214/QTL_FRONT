import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClientService } from '../../../core/services/client.service';
import { Client } from '../../../core/models/models';

@Component({
  selector: 'app-client-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './client-list.component.html',
  styleUrl: './client-list.component.scss',
})
export class ClientListComponent implements OnInit {
  clients: Client[] = [];
  loading = true;

  constructor(private clientService: ClientService) {}

  ngOnInit(): void {
    this.clientService.list().subscribe({
      next: (c) => { this.clients = c; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }

  supprimer(c: Client): void {
    if (!confirm(`Supprimer le client "${c.nom} ${c.prenom}" ?`)) return;
    this.clientService.delete(c.id).subscribe(() => {
      this.clients = this.clients.filter((x) => x.id !== c.id);
    });
  }
}
