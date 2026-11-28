import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ClientCompte } from '../models/models';

const TOKEN_KEY = 'qtl_client_token';
const CLIENT_KEY = 'qtl_client';

@Injectable({ providedIn: 'root' })
export class ClientAuthService {
  currentClient = signal<ClientCompte | null>(this.readClient());

  constructor(private http: HttpClient, private router: Router) {}

  inscription(payload: {
    nom: string; prenom: string; telephone: string; email: string; motDePasse: string;
  }): Observable<{ token: string; client: ClientCompte }> {
    return this.http
      .post<{ token: string; client: ClientCompte }>(`${environment.apiUrl}/client/inscription`, payload)
      .pipe(tap((res) => this.storeSession(res.token, res.client)));
  }

  login(email: string, motDePasse: string): Observable<{ token: string; client: ClientCompte }> {
    return this.http
      .post<{ token: string; client: ClientCompte }>(`${environment.apiUrl}/client/login`, { email, motDePasse })
      .pipe(tap((res) => this.storeSession(res.token, res.client)));
  }

  logout(): void {
    this.http.post(`${environment.apiUrl}/client/logout`, {}).subscribe({
      complete: () => this.clearSession(),
      error: () => this.clearSession(),
    });
  }

  private storeSession(token: string, client: ClientCompte): void {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(CLIENT_KEY, JSON.stringify(client));
    this.currentClient.set(client);
  }

  private clearSession(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(CLIENT_KEY);
    this.currentClient.set(null);
    this.router.navigate(['/connexion']);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  private readClient(): ClientCompte | null {
    const raw = localStorage.getItem(CLIENT_KEY);
    return raw ? JSON.parse(raw) : null;
  }
}
