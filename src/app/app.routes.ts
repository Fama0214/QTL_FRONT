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
import { MouvementsListComponent } from './features/stock/mouvements-list/mouvements-list.component';
import { AjustementFormComponent } from './features/stock/ajustement-form/ajustement-form.component';
import { ChargeListComponent } from './features/charges/charge-list/charge-list.component';
import { ChargeFormComponent } from './features/charges/charge-form/charge-form.component';
import { CaisseListComponent } from './features/caisse/caisse-list/caisse-list.component';
import { CaisseFormComponent } from './features/caisse/caisse-form/caisse-form.component';
import { LivraisonListComponent } from './features/livraisons/livraison-list/livraison-list.component';
import { JournalListComponent } from './features/comptabilite/journal-list/journal-list.component';
import { EtatVentesComponent } from './features/comptabilite/etat-ventes/etat-ventes.component';
import { StatistiquesDashboardComponent } from './features/statistiques/statistiques-dashboard/statistiques-dashboard.component';
import { InventairePageComponent } from './features/inventaire/inventaire-page/inventaire-page.component';
import { DevisListComponent } from './features/devis/devis-list/devis-list.component';
import { DevisFormComponent } from './features/devis/devis-form/devis-form.component';
import { GrandLivreComponent } from './features/comptabilite/grand-livre/grand-livre.component';
import { PointagePageComponent } from './features/personnel/pointage-page/pointage-page.component';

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
      { path: 'fournisseurs/:id/modifier', component: FournisseurFormComponent },
      { path: 'personnel', component: PersonnelListComponent },
      { path: 'personnel/nouveau', component: PersonnelFormComponent },
      { path: 'personnel/pointage', component: PointagePageComponent },
      { path: 'personnel/:id/modifier', component: PersonnelFormComponent },

      // --- Nouveaux modules : inventaire, caisse, comptabilité, statistiques ---
      { path: 'stock', component: MouvementsListComponent },
      { path: 'stock/ajustement', component: AjustementFormComponent },
      { path: 'inventaire', component: InventairePageComponent },
      { path: 'devis', component: DevisListComponent },
      { path: 'devis/nouveau', component: DevisFormComponent },
      { path: 'comptabilite/grand-livre', component: GrandLivreComponent },
      { path: 'charges', component: ChargeListComponent },
      { path: 'charges/nouvelle', component: ChargeFormComponent },
      { path: 'caisse', component: CaisseListComponent },
      { path: 'caisse/nouvelle', component: CaisseFormComponent },
      { path: 'livraisons', component: LivraisonListComponent },
      { path: 'comptabilite/journal', component: JournalListComponent },
      { path: 'comptabilite/etat-ventes', component: EtatVentesComponent },
      { path: 'statistiques', component: StatistiquesDashboardComponent },
    ],
  },

  { path: '**', redirectTo: '' },
];
