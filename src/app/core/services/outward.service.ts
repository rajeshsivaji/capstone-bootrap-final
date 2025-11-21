import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OutwardPayment } from '../models/outward-payment.model';

@Injectable({
  providedIn: 'root'
})
export class OutwardService {
  private baseUrl = 'http://localhost:3000/outward-payments';

  constructor(private http: HttpClient) {}

  getOutwardPayments(): Observable<OutwardPayment[]> {
    return this.http.get<OutwardPayment[]>(this.baseUrl);
  }

  getOutwardPayment(id: number): Observable<OutwardPayment> {
    return this.http.get<OutwardPayment>(`${this.baseUrl}/${id}`);
  }

  createOutwardPayment(payment: Omit<OutwardPayment, 'id'>): Observable<OutwardPayment> {
    return this.http.post<OutwardPayment>(this.baseUrl, payment);
  }

  updateOutwardPayment(id: number, payment: Partial<OutwardPayment>): Observable<OutwardPayment> {
    return this.http.put<OutwardPayment>(`${this.baseUrl}/${id}`, payment);
  }

  approvePayment(id: number, checkerUserId: number, comments?: string): Observable<OutwardPayment> {
    const updateData = {
      status: 'Approved',
      checkerUserId: checkerUserId,
      checkerComments: comments || '',
      approvalDate: new Date().toISOString().split('T')[0]
    };
    console.log('Approving payment:', id, updateData);
    return this.http.put<OutwardPayment>(`${this.baseUrl}/${id}`, updateData);
  }

  rejectPayment(id: number, checkerUserId: number, comments: string): Observable<OutwardPayment> {
    const updateData = {
      status: 'Rejected',
      checkerUserId: checkerUserId,
      checkerComments: comments,
      approvalDate: new Date().toISOString().split('T')[0]
    };
    console.log('Rejecting payment:', id, updateData);
    return this.http.patch<OutwardPayment>(`${this.baseUrl}/${id}`, updateData);
  }

  deleteOutwardPayment(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}