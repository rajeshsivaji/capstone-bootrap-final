import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Payment } from '../../../core/models/payment.model';
import { Family } from '../../../core/models/family.model';
import { PaymentService } from '../../../core/services/payment.service';
import { FamilyService } from '../../../core/services/family.service';
import { AuthService } from '../../../core/services/auth.service';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-payment-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './payment-list.component.html',
  styleUrls: ['./payment-list.component.scss']
})
export class PaymentListComponent implements OnInit {
  payments: Payment[] = [];
  families: Family[] = [];
  loading = true;
  selectedMonth = '';
  selectedStatus = '';
  searchTerm = '';

  constructor(
    private paymentService: PaymentService,
    private familyService: FamilyService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.selectedMonth = this.getCurrentMonth();
    this.loadData();
  }

  loadData(): void {
    this.loading = true;
    forkJoin({
      payments: this.paymentService.getPayments(),
      families: this.familyService.getFamilies()
    }).subscribe({
      next: (data) => {
        this.payments = data.payments;
        this.families = data.families;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading data:', error);
        this.loading = false;
      }
    });
  }

  getFamilyName(familyId: number): string {
    const family = this.families.find(f => f.id === familyId);
    return family ? family.ownerName : 'Unknown';
  }

  getFamilyApartment(familyId: number): string {
    const family = this.families.find(f => f.id === familyId);
    return family ? family.apartmentNo : 'N/A';
  }

  getCurrentMonth(): string {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  }

  get filteredPayments(): Payment[] {
    return this.payments.filter(payment => {
      const paymentMonth = payment.dueMonth;
      const matchesMonth = !this.selectedMonth || paymentMonth === this.selectedMonth;
      const matchesStatus = !this.selectedStatus || payment.status === this.selectedStatus;
      const matchesSearch = !this.searchTerm || 
        this.getFamilyName(payment.familyId).toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        this.getFamilyApartment(payment.familyId).toLowerCase().includes(this.searchTerm.toLowerCase());
      
      return matchesMonth && matchesStatus && matchesSearch;
    });
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'Paid': return 'bg-primary';
      case 'Pending': return 'bg-warning';
      case 'Overdue': return 'bg-danger';
      default: return 'bg-secondary';
    }
  }

  canEdit(): boolean {
    return this.authService.hasRole('Admin') || this.authService.hasRole('Maker');
  }

  markAsPaid(payment: Payment): void {
    const updatedPayment = {
      ...payment,
      status: 'Paid' as const,
      paymentDate: new Date(),
      paymentMethod: 'Cash'
    };

    this.paymentService.updatePayment(payment.id, updatedPayment).subscribe({
      next: () => {
        this.loadData();
      },
      error: (error) => {
        console.error('Error updating payment:', error);
        alert('Error updating payment');
      }
    });
  }

  getTotalCollected(): number {
    return this.filteredPayments
      .filter(p => p.status === 'Paid')
      .reduce((total, p) => total + p.amount + p.fine, 0);
  }

  getPaymentCountByStatus(status: string): number {
    return this.filteredPayments.filter(p => p.status === status).length;
  }

  deletePayment(id: number, familyName: string): void {
    if (confirm(`Are you sure you want to delete payment for ${familyName}?`)) {
      this.paymentService.deletePayment(id).subscribe({
        next: () => {
          this.loadData();
        },
        error: (error) => {
          console.error('Error deleting payment:', error);
          alert('Error deleting payment');
        }
      });
    }
  }
}