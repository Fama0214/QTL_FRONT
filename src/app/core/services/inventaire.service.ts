import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Inventaire } from '../models/models';

@Injectable({ providedIn: 'root' })
export class InventaireService {
  constructor(private http: HttpClient) {}

  get(): Observable<Inventaire> {
    return this.http.get<Inventaire>(`${environment.apiUrl}/inventaire`);
  }
}
