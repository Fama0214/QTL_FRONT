import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { PointageLigne } from '../models/models';

@Injectable({ providedIn: 'root' })
export class PointageService {
  constructor(private http: HttpClient) {}

  list(date: string): Observable<PointageLigne[]> {
    return this.http.get<PointageLigne[]>(`${environment.apiUrl}/pointages?date=${date}`);
  }

  pointer(payload: { personnel_id: number; date_pointage: string; statut: string; heure_arrivee?: string }): Observable<any> {
    return this.http.post(`${environment.apiUrl}/pointages`, payload);
  }
}
