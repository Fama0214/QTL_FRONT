import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { clientAuthGuard } from './core/guards/client-auth.guard';
import { LayoutComponent } from './shared/components/layout/layout.component';
import { LoginComponent } from './features/auth/login/login.component';
import { DashboardComponent } from './features/dashboard/dashboard/dashboard.component';
import { ProduitListComponent } from './features/produits/produit-list/produit-list.component';
import { ProduitFormComponent } from './features/produits/produit-form/produit-form.component';
import { CommandeListComponent } from './features/commandes/commande-list/commande-list.component';
import { CommandeFormComponent } from './features/commandes/commande-form/commande-form.component';
import { FactureListComponent } from './features/factures/facture-list/facture-list.component';
import { ClientListComponent } from './features/clients/client-list/client-list.component';
import { ClientFormComponent } from './features/clients/client-form/client-form.component';
import { AchatListComponent } from './features/achats/achat-list/achat-list.component';
import { AchatFormComponent } from './features/achats/achat-form/achat-form.component';
import { FournisseurListComponent } from './features/fournisseurs/fournisseur-list/fournisseur-list.component';
import { FournisseurFormComponent } from './features/fournisseurs/fournisseur-form/fournisseur-form.component';
import { PersonnelListComponent } from './features/personnel/personnel-list/personnel-list.component';
import { PersonnelFormComponent } from './features/personnel/personnel-form/personnel-form.component';
import { BoutiqueLayoutComponent } from './boutique/boutique-layout/boutique-layout.component';
import { CatalogueComponent } from './boutique/catalogue/catalogue.component';
import { PanierComponent } from './boutique/panier/panier.component';
import { MesCommandesComponent } from './boutique/mes-commandes/mes-commandes.component';
import { ClientLoginComponent } from './boutique/client-login/client-login.component';
import { ClientInscriptionComponent } from './boutique/client-inscription/client-inscription.component';

export const routes: Routes = [
  // --- Site public / espace client : c'est maintenant la page d'accueil ---
  {
    path: '',
    component: BoutiqueLayoutComponent,
    children: [
      { path: '', redirectTo: 'catalogue', pathMatch: 'full' },
      { path: 'connexion', component: ClientLoginComponent },
      { path: 'inscription', component: ClientInscriptionComponent },
      { path: 'catalogue', component: CatalogueComponent },
      { path: 'panier', component: PanierComponent },
      { path: 'mes-commandes', component: MesCommandesComponent, canActivate: [clientAuthGuard] },
    ],
  },

  // --- Back-office : Administrateur / Gérant / Vendeur ---
  { path: 'admin/login', component: LoginComponent },
  {
    path: 'admin',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'produits', component: ProduitListComponent },
      { path: 'produits/nouveau', component: ProduitFormComponent },
      { path: 'produits/:id/modifier', component: ProduitFormComponent },
      { path: 'commandes', component: CommandeListComponent },
      { path: 'commandes/nouvelle', component: CommandeFormComponent },
      { path: 'factures', component: FactureListComponent },
      { path: 'clients', component: ClientListComponent },
      { path: 'clients/nouveau', component: ClientFormComponent },
      { path: 'clients/:id/modifier', component: ClientFormComponent },
      { path: 'achats', component: AchatListComponent },
      { path: 'achats/nouveau', component: AchatFormComponent },
      { path: 'fournisseurs', component: FournisseurListComponent },
      { path: 'fournisseurs/nouveau', component: FournisseurFormComponent },
      { path: 'personnel', component: PersonnelListComponent },
      { path: 'personnel/nouveau', component: PersonnelFormComponent },
    ],
  },

  { path: '**', redirectTo: '' },
];
