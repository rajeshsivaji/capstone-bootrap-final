import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin } from 'rxjs';
import { map } from 'rxjs/operators';
import { Payment } from '../models/payment.model';
import { Family } from '../models/family.model';
import { OutwardPayment } from '../models/outward-payment.model';
import { Activity } from '../models/activity.model';

export interface InwardReport {
  month: string;
  totalCollected: number;
  totalFines: number;
  paidCount: number;
  pendingCount: number;
  overdueCount: number;
}

export interface DefaulterReport {
  familyId: number;
  familyName: string;
  apartmentNo: string;
  delayedPayments: number;
  totalFines: number;
  lastPaymentDate: Date | null;
}

export interface YearlySpending {
  year: number;
  inwardTotal: number;
  outwardTotal: number;
  activityTotal: number;
  netBalance: number;
}

@Injectable({
  providedIn: 'root'
})
export class ReportService {
  private baseUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  getInwardReport(startDate: string, endDate: string): Observable<InwardReport[]> {
    return forkJoin({
      payments: this.http.get<Payment[]>(`${this.baseUrl}/payments`),
      families: this.http.get<Family[]>(`${this.baseUrl}/families`)
    }).pipe(
      map(data => {
        const filteredPayments = data.payments.filter(p => 
          p.dueMonth >= startDate && p.dueMonth <= endDate
        );
        
        const monthlyData = new Map<string, InwardReport>();
        
        filteredPayments.forEach(payment => {
          const month = payment.dueMonth;
          if (!monthlyData.has(month)) {
            monthlyData.set(month, {
              month,
              totalCollected: 0,
              totalFines: 0,
              paidCount: 0,
              pendingCount: 0,
              overdueCount: 0
            });
          }
          
          const report = monthlyData.get(month)!;
          if (payment.status === 'Paid') {
            report.totalCollected += payment.amount;
            report.totalFines += payment.fine;
            report.paidCount++;
          } else if (payment.status === 'Pending') {
            report.pendingCount++;
          } else if (payment.status === 'Overdue') {
            report.overdueCount++;
          }
        });
        
        return Array.from(monthlyData.values()).sort((a, b) => a.month.localeCompare(b.month));
      })
    );
  }

  getDefaulterReport(): Observable<DefaulterReport[]> {
    return forkJoin({
      payments: this.http.get<Payment[]>(`${this.baseUrl}/payments`),
      families: this.http.get<Family[]>(`${this.baseUrl}/families`)
    }).pipe(
      map(data => {
        const familyMap = new Map(data.families.map(f => [f.id, f]));
        const defaulterMap = new Map<number, DefaulterReport>();
        
        data.payments.forEach(payment => {
          const family = familyMap.get(payment.familyId);
          if (!family) return;
          
          if (!defaulterMap.has(payment.familyId)) {
            defaulterMap.set(payment.familyId, {
              familyId: payment.familyId,
              familyName: family.ownerName,
              apartmentNo: family.apartmentNo,
              delayedPayments: 0,
              totalFines: 0,
              lastPaymentDate: null
            });
          }
          
          const defaulter = defaulterMap.get(payment.familyId)!;
          
          if (payment.fine > 0) {
            defaulter.delayedPayments++;
            defaulter.totalFines += payment.fine;
          }
          
          if (payment.paymentDate && (!defaulter.lastPaymentDate || 
              new Date(payment.paymentDate) > new Date(defaulter.lastPaymentDate))) {
            defaulter.lastPaymentDate = payment.paymentDate;
          }
        });
        
        return Array.from(defaulterMap.values())
          .filter(d => d.delayedPayments > 0)
          .sort((a, b) => b.delayedPayments - a.delayedPayments);
      })
    );
  }

  getYearlySpending(): Observable<YearlySpending[]> {
    return forkJoin({
      payments: this.http.get<Payment[]>(`${this.baseUrl}/payments`),
      outwardPayments: this.http.get<OutwardPayment[]>(`${this.baseUrl}/outward-payments`),
      activities: this.http.get<Activity[]>(`${this.baseUrl}/activities`)
    }).pipe(
      map(data => {
        const yearlyData = new Map<number, YearlySpending>();
        
        // Process inward payments
        data.payments.forEach(payment => {
          if (payment.status === 'Paid' && payment.paymentDate) {
            const year = new Date(payment.paymentDate).getFullYear();
            if (!yearlyData.has(year)) {
              yearlyData.set(year, {
                year,
                inwardTotal: 0,
                outwardTotal: 0,
                activityTotal: 0,
                netBalance: 0
              });
            }
            yearlyData.get(year)!.inwardTotal += payment.amount + payment.fine;
          }
        });
        
        // Process outward payments
        data.outwardPayments.forEach(payment => {
          if (payment.status === 'Paid' && payment.paymentDate) {
            const year = new Date(payment.paymentDate).getFullYear();
            if (!yearlyData.has(year)) {
              yearlyData.set(year, {
                year,
                inwardTotal: 0,
                outwardTotal: 0,
                activityTotal: 0,
                netBalance: 0
              });
            }
            yearlyData.get(year)!.outwardTotal += payment.amount;
          }
        });
        
        // Process activities
        data.activities.forEach(activity => {
          if (activity.status === 'Completed' && activity.actualCost) {
            const year = new Date(activity.startDate).getFullYear();
            if (!yearlyData.has(year)) {
              yearlyData.set(year, {
                year,
                inwardTotal: 0,
                outwardTotal: 0,
                activityTotal: 0,
                netBalance: 0
              });
            }
            yearlyData.get(year)!.activityTotal += activity.actualCost;
          }
        });
        
        // Calculate net balance
        yearlyData.forEach(data => {
          data.netBalance = data.inwardTotal - data.outwardTotal - data.activityTotal;
        });
        
        return Array.from(yearlyData.values()).sort((a, b) => b.year - a.year);
      })
    );
  }
}