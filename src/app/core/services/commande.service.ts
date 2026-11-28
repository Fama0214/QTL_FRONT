import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Commande } from '../models/models';

@Injectable({ providedIn: 'root' })
export class CommandeService {
  private base = `${environment.apiUrl}/commandes`;
  constructor(private http: HttpClient) {}

  list(): Observable<Commande[]> {
    return this.http.get<Commande[]>(this.base);
  }
  get(id: number): Observable<Commande> {
    return this.http.get<Commande>(`${this.base}/${id}`);
  }
  create(payload: Partial<Commande>): Observable<Commande> {
    return this.http.post<Commande>(this.base, payload);
  }
  valider(id: number): Observable<Commande> {
    return this.http.post<Commande>(`${this.base}/${id}/valider`, {});
  }
  annuler(id: number): Observable<Commande> {
    return this.http.post<Commande>(`${this.base}/${id}/annuler`, {});
  }
}
