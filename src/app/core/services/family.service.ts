import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Family } from '../models/family.model';

@Injectable({
  providedIn: 'root'
})
export class FamilyService {
  private baseUrl = 'http://localhost:3000/families';

  constructor(private http: HttpClient) {}

  getFamilies(): Observable<Family[]> {
    return this.http.get<Family[]>(this.baseUrl);
  }

  getFamily(id: number): Observable<Family> {
    return this.http.get<Family>(`${this.baseUrl}/${id}`);
  }

  createFamily(family: Omit<Family, 'id'>): Observable<Family> {
    return this.http.post<Family>(this.baseUrl, family);
  }

  updateFamily(id: number, family: Partial<Family>): Observable<Family> {
    return this.http.put<Family>(`${this.baseUrl}/${id}`, family);
  }

  deleteFamily(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}