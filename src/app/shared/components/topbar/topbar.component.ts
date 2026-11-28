import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.scss',
})
export class TopbarComponent {
  constructor(public auth: AuthService) {}

  roleLabel(role?: string): string {
    switch (role) {
      case 'administrateur': return 'Administrateur';
      case 'gerant': return 'Gérant';
      case 'vendeur': return 'Vendeur';
      default: return '';
    }
  }

  logout(): void {
    this.auth.logout();
  }
}
