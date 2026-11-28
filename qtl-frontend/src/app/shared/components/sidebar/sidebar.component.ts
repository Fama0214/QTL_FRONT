import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

interface NavItem {
  label: string;
  icon: string;
  path: string;
  roles: string[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  constructor(public auth: AuthService) {}

  items: NavItem[] = [
    { label: 'Tableau de bord', icon: '📊', path: '/admin/dashboard', roles: ['administrateur', 'gerant', 'vendeur'] },
    { label: 'Produits', icon: '📦', path: '/admin/produits', roles: ['administrateur', 'gerant', 'vendeur'] },
    { label: 'Commandes', icon: '🧾', path: '/admin/commandes', roles: ['administrateur', 'gerant', 'vendeur'] },
    { label: 'Factures', icon: '💰', path: '/admin/factures', roles: ['administrateur', 'gerant'] },
    { label: 'Clients', icon: '👥', path: '/admin/clients', roles: ['administrateur', 'gerant', 'vendeur'] },
    { label: 'Achats', icon: '🛒', path: '/admin/achats', roles: ['administrateur', 'gerant'] },
    { label: 'Fournisseurs', icon: '🚚', path: '/admin/fournisseurs', roles: ['administrateur', 'gerant'] },
    { label: 'Personnel', icon: '🧑‍💼', path: '/admin/personnel', roles: ['administrateur'] },
  ];

  visibleItems() {
    const role = this.auth.currentUser()?.role;
    return this.items.filter((i) => (role ? i.roles.includes(role) : false));
  }
}
