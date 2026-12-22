import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Facture } from '../models/models';

@Injectable({ providedIn: 'root' })
export class FactureService {
  private base = `${environment.apiUrl}`;
  constructor(private http: HttpClient) {}

  list(): Observable<Facture[]> {
    return this.http.get<Facture[]>(`${this.base}/factures`);
  }

  genererPourCommande(commandeId: number): Observable<Facture> {
    return this.http.post<Facture>(`${this.base}/commandes/${commandeId}/facture`, {});
  }

  telechargerUrl(factureId: number): string {
    return `${this.base}/factures/${factureId}/pdf`;
  }

  /** Recupere le PDF avec le jeton de connexion. */
  pdf(factureId: number): Observable<Blob> {
    return this.http.get(`${this.base}/factures/${factureId}/pdf`, { responseType: 'blob' });
  }

  /** Ouvre le PDF dans un nouvel onglet. */
  ouvrirPdf(factureId: number): void {
    const fenetre = window.open('', '_blank');
    this.pdf(factureId).subscribe({
      next: (blob) => {
        const url = URL.createObjectURL(new Blob([blob], { type: 'application/pdf' }));
        if (fenetre) {
          fenetre.location.href = url;
        } else {
          window.location.href = url;
        }
      },
      error: () => {
        fenetre?.close();
        alert('Impossible de charger la facture PDF.');
      },
    });
  }

  /** Telecharge le PDF sur l'ordinateur. */
  telecharger(factureId: number): void {
    this.pdf(factureId).subscribe({
      next: (blob) => {
        const url = URL.createObjectURL(new Blob([blob], { type: 'application/pdf' }));
        const a = document.createElement('a');
        a.href = url;
        a.download = `facture-${factureId}.pdf`;
        a.click();
        URL.revokeObjectURL(url);
      },
      error: () => alert('Impossible de telecharger la facture PDF.'),
    });
  }
}