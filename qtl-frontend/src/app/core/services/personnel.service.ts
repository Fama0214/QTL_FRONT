import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Personnel } from '../models/models';

@Injectable({ providedIn: 'root' })
export class PersonnelService {
  private base = `${environment.apiUrl}/personnel`;
  constructor(private http: HttpClient) {}

  list(): Observable<Personnel[]> {
    return this.http.get<Personnel[]>(this.base);
  }
  create(payload: Partial<Personnel>): Observable<Personnel> {
    return this.http.post<Personnel>(this.base, payload);
  }
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
