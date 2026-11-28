import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClientAuthService } from '../../core/services/client-auth.service';
import { PanierService } from '../../core/services/panier.service';

@Component({
  selector: 'app-boutique-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './boutique-layout.component.html',
  styleUrl: './boutique-layout.component.scss',
})
export class BoutiqueLayoutComponent {
  constructor(public clientAuth: ClientAuthService, public panier: PanierService) {}

  logout(): void {
    this.clientAuth.logout();
  }
}
