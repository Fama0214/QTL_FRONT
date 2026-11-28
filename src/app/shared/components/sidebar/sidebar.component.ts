import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

interface NavItem {
  label: string;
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
    { label: 'Tableau de bord', path: '/admin/dashboard', roles: ['administrateur', 'gerant', 'vendeur'] },
    { label: 'Produits', path: '/admin/produits', roles: ['administrateur', 'gerant', 'vendeur'] },
    { label: 'Commandes', path: '/admin/commandes', roles: ['administrateur', 'gerant', 'vendeur'] },
    { label: 'Devis', path: '/admin/devis', roles: ['administrateur', 'gerant', 'vendeur'] },
    { label: 'Factures', path: '/admin/factures', roles: ['administrateur', 'gerant'] },
    { label: 'Livraisons', path: '/admin/livraisons', roles: ['administrateur', 'gerant', 'vendeur'] },
    { label: 'Clients', path: '/admin/clients', roles: ['administrateur', 'gerant', 'vendeur'] },
    { label: 'Achats', path: '/admin/achats', roles: ['administrateur', 'gerant'] },
    { label: 'Fournisseurs', path: '/admin/fournisseurs', roles: ['administrateur', 'gerant'] },
    { label: 'Mouvements de stock', path: '/admin/stock', roles: ['administrateur', 'gerant'] },
    { label: 'Inventaire', path: '/admin/inventaire', roles: ['administrateur', 'gerant'] },
    { label: 'Caisse', path: '/admin/caisse', roles: ['administrateur', 'gerant'] },
    { label: 'Charges', path: '/admin/charges', roles: ['administrateur', 'gerant'] },
    { label: 'Journal comptable', path: '/admin/comptabilite/journal', roles: ['administrateur'] },
    { label: 'Grand livre & Balance', path: '/admin/comptabilite/grand-livre', roles: ['administrateur'] },
    { label: 'État des ventes', path: '/admin/comptabilite/etat-ventes', roles: ['administrateur', 'gerant'] },
    { label: 'Statistiques', path: '/admin/statistiques', roles: ['administrateur', 'gerant'] },
    { label: 'Personnel', path: '/admin/personnel', roles: ['administrateur'] },
  ];

  visibleItems() {
    const role = this.auth.currentUser()?.role;
    return this.items.filter((i) => (role ? i.roles.includes(role) : false));
  }
}
