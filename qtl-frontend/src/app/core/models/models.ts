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
  lignes: LigneCommande[];
  facture?: Facture;
}

export interface Facture {
  id: number;
  commande_id: number;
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
  telephone: string;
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
