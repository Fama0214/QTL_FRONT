export type Role = 'administrateur' | 'gerant' | 'vendeur';

export interface Utilisateur {
  id: number;
  nom: string;
  email: string;
  role: Role;
}

export interface Categorie {
  id: number;
  nom: string;
}

export interface Produit {
  id: number;
  reference: string;
  designation: string;
  categorie_id: number;
  categorie?: Categorie;
  prixAchat: number;
  prixVente: number;
  quantiteStock: number;
  seuilAlerte: number;
  photo?: string;
}

export interface Client {
  id: number;
  nom: string;
  prenom: string;
  telephone: string;
  email?: string;
  photo?: string;
}

export interface LigneCommande {
  id?: number;
  produit_id: number;
  produit?: Produit;
  quantite: number;
  prixUnitaire: number;
}

export type EtatCommande = 'en_attente' | 'validee' | 'livree' | 'annulee';

export interface Commande {
  id: number;
  dateCommande: string;
  etat: EtatCommande;
  client_id: number;
  client?: Client;
  vendeur_id: number;
  vendeur?: Utilisateur;
  modePaiement?: 'especes' | 'cheque' | 'virement' | 'mobile_money';
  adresseLivraison?: string;
  telephoneLivraison?: string;
  lignes: LigneCommande[];
  facture?: Facture;
}

export interface Facture {
  id: number;
  commande_id: number;
  commande?: Commande;
  dateEmission: string;
  total: number;
  cheminPDF: string;
  emailEnvoye?: boolean;
}

export interface Fournisseur {
  id: number;
  nom: string;
  contact: string;
  adresse: string;
}

export interface LigneAchat {
  id?: number;
  produit_id: number;
  produit?: Produit;
  quantite: number;
  prixUnitaire: number;
}

export interface Achat {
  id: number;
  dateAchat: string;
  statut: string;
  fournisseur_id: number;
  fournisseur?: Fournisseur;
  lignes: LigneAchat[];
}

export interface LoginResponse {
  token: string;
  user: Utilisateur;
}

export interface DashboardStats {
  produitsCount: number;
  commandesEnAttente: number;
  chiffreAffairesMois: number;
  alertesStock: Produit[];
}

export interface Personnel {
  id: number;
  nom: string;
  prenom: string;
  poste: string;
  salaire?: number;
  telephone: string;
}

export interface PointageLigne {
  personnel: { id: number; nom: string; prenom: string; poste: string };
  date: string;
  pointageId?: number;
  statut?: 'present' | 'absent' | 'retard';
  heureArrivee?: string;
}

export interface ProduitCatalogue {
  id: number;
  designation: string;
  categorie?: string;
  categorie_id?: number;
  prixVente: number;
  disponible: boolean;
  photo?: string;
}

export interface ClientCompte {
  id: number;
  nom: string;
  prenom: string;
  email: string;
}

export interface PanierLigne {
  produit: ProduitCatalogue;
  quantite: number;
}

export interface MouvementStock {
  id: number;
  produit_id: number;
  produit?: Produit;
  type: 'entree' | 'sortie' | 'ajustement';
  quantite: number;
  motif: string;
  referenceType?: string;
  referenceId?: number;
  utilisateur?: Utilisateur;
  dateMouvement: string;
}

export interface Charge {
  id: number;
  libelle: string;
  montant: number;
  categorie: string;
  dateCharge: string;
}

export interface CaisseOperation {
  id: number;
  type: 'encaissement' | 'decaissement';
  montant: number;
  motif: string;
  modePaiement: 'especes' | 'cheque' | 'virement' | 'mobile_money';
  dateOperation: string;
}

export interface CaisseResume {
  operations: CaisseOperation[];
  solde: number;
  totalEncaissements: number;
  totalDecaissements: number;
}

export interface BonLivraison {
  id: number;
  commande_id: number;
  commande?: Commande;
  dateLivraison: string;
  statut: 'prepare' | 'livre';
}

export interface EcritureComptable {
  id: number;
  dateEcriture: string;
  libelle: string;
  compteDebit: string;
  compteCredit: string;
  montant: number;
}

export interface EtatVentes {
  periode: { debut: string; fin: string };
  nombreVentes: number;
  chiffreAffaires: number;
  factures: Facture[];
}

export interface StatProduit {
  produit: Produit;
  quantiteVendue: number;
  chiffreAffaires: number;
}

export interface StatClient {
  client: Client;
  nombreCommandes: number;
  montantTotal: number;
  derniereCommande: string | null;
}

export interface StatFournisseur {
  fournisseur: Fournisseur;
  nombreAchats: number;
  montantTotal: number;
  dernierAchat: string | null;
}

export interface InventaireLigne {
  id: number;
  reference: string;
  designation: string;
  categorie?: string;
  quantiteStock: number;
  seuilAlerte: number;
  prixAchat: number;
  prixVente: number;
  valeurStock: number;
  enAlerte: boolean;
}

export interface Inventaire {
  produits: InventaireLigne[];
  nombreProduits: number;
  nombreArticlesEnStock: number;
  valeurTotaleStock: number;
  nombreProduitsEnAlerte: number;
}

export interface CompteComptable {
  id: number;
  code: string;
  libelle: string;
  classe: string;
}

export interface GrandLivreCompte {
  compte: string;
  mouvements: { date: string; libelle: string; sens: 'debit' | 'credit'; montant: number }[];
  totalDebit: number;
  totalCredit: number;
}

export interface BalanceLigne {
  compte: string;
  totalDebit: number;
  totalCredit: number;
  solde: number;
}

export interface LigneDevis {
  id?: number;
  produit_id: number;
  produit?: Produit;
  quantite: number;
  prixUnitaire: number;
}

export type StatutDevis = 'en_attente' | 'accepte' | 'refuse' | 'expire' | 'converti';

export interface Devis {
  id: number;
  dateDevis: string;
  dateValidite: string;
  statut: StatutDevis;
  client_id: number;
  client?: Client;
  vendeur_id: number;
  vendeur?: Utilisateur;
  commande_id?: number;
  lignes: LigneDevis[];
}
