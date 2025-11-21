import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { OutwardPayment } from '../../../core/models/outward-payment.model';
import { User } from '../../../core/models/user.model';
import { OutwardService } from '../../../core/services/outward.service';
import { AuthService } from '../../../core/services/auth.service';
import { forkJoin } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-outward-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './outward-list.component.html',
  styleUrls: ['./outward-list.component.scss']
})
export class OutwardListComponent implements OnInit {
  outwardPayments: OutwardPayment[] = [];
  users: User[] = [];
  loading = true;
  selectedStatus = '';
  selectedCategory = '';
  searchTerm = '';

  constructor(
    private outwardService: OutwardService,
    private authService: AuthService,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading = true;
    forkJoin({
      payments: this.outwardService.getOutwardPayments(),
      users: this.http.get<User[]>('http://localhost:3000/users')
    }).subscribe({
      next: (data) => {
        this.outwardPayments = data.payments;
        this.users = data.users;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading data:', error);
        this.loading = false;
      }
    });
  }

  getUserName(userId: number): string {
    const user = this.users.find(u => u.id === userId);
    return user ? user.username : 'Unknown';
  }

  get filteredPayments(): OutwardPayment[] {
    return this.outwardPayments.filter(payment => {
      const matchesStatus = !this.selectedStatus || payment.status === this.selectedStatus;
      const matchesCategory = !this.selectedCategory || payment.category === this.selectedCategory;
      const matchesSearch = !this.searchTerm || 
        payment.description.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        payment.vendorName.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      return matchesStatus && matchesCategory && matchesSearch;
    });
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'Approved': return 'bg-success';
      case 'Pending': return 'bg-warning';
      case 'Rejected': return 'bg-danger';
      case 'Paid': return 'bg-primary';
      default: return 'bg-secondary';
    }
  }

  canCreateRequest(): boolean {
    return this.authService.hasRole('Admin') || this.authService.hasRole('Maker');
  }

  canApprove(): boolean {
    return this.authService.hasRole('Checker') || this.authService.hasRole('Admin');
  }

  getTotalAmount(): number {
    return this.filteredPayments.reduce((total, payment) => total + payment.amount, 0);
  }

  getPaymentCountByStatus(status: string): number {
    return this.filteredPayments.filter(p => p.status === status).length;
  }

  deletePayment(id: number, description: string): void {
    if (confirm(`Are you sure you want to delete "${description}"?`)) {
      this.outwardService.deleteOutwardPayment(id).subscribe({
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