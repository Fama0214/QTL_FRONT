import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Produit } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ProduitService {
  private base = `${environment.apiUrl}/produits`;
  constructor(private http: HttpClient) {}

  list(search?: string): Observable<Produit[]> {
    const url = search ? `${this.base}?q=${encodeURIComponent(search)}` : this.base;
    return this.http.get<Produit[]>(url);
  }
  get(id: number): Observable<Produit> {
    return this.http.get<Produit>(`${this.base}/${id}`);
  }

  /** payload peut contenir une clé "photo" (File) en plus des champs texte. */
  create(payload: Record<string, any>): Observable<Produit> {
    return this.http.post<Produit>(this.base, this.toFormData(payload));
  }

  update(id: number, payload: Record<string, any>): Observable<Produit> {
    const formData = this.toFormData(payload);
    formData.append('_method', 'PUT'); // Laravel : simulate PUT via POST multipart
    return this.http.post<Produit>(`${this.base}/${id}`, formData);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }

  private toFormData(payload: Record<string, any>): FormData {
    const formData = new FormData();
    Object.entries(payload).forEach(([key, value]) => {
      if (value === null || value === undefined) return;
      formData.append(key, value);
    });
    return formData;
  }
}
