import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Categorie } from '../models/models';

@Injectable({ providedIn: 'root' })
export class CategorieService {
  private base = `${environment.apiUrl}/categories`;
  constructor(private http: HttpClient) {}

  list(): Observable<Categorie[]> {
    return this.http.get<Categorie[]>(this.base);
  }
}
