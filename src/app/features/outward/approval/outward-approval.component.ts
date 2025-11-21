import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { OutwardPayment } from '../../../core/models/outward-payment.model';
import { User } from '../../../core/models/user.model';
import { OutwardService } from '../../../core/services/outward.service';
import { AuthService } from '../../../core/services/auth.service';
import { HttpClient } from '@angular/common/http';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-outward-approval',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './outward-approval.component.html',
  styleUrls: ['./outward-approval.component.scss']
})
export class OutwardApprovalComponent implements OnInit {
  pendingPayments: OutwardPayment[] = [];
  users: User[] = [];
  selectedPayment: OutwardPayment | null = null;
  loading = true;
  processing = false;
  comments = '';
  currentUser: User | null = null;

  constructor(
    private outwardService: OutwardService,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    if (!this.canApprove()) {
      this.router.navigate(['/outward']);
      return;
    }
    
    const paymentId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadData(paymentId);
  }

  loadData(specificPaymentId?: number): void {
    this.loading = true;
    forkJoin({
      payments: this.outwardService.getOutwardPayments(),
      users: this.http.get<User[]>('http://localhost:3000/users')
    }).subscribe({
      next: (data) => {
        this.users = data.users;
        this.pendingPayments = data.payments.filter(p => p.status === 'Pending');
        
        if (specificPaymentId) {
          this.selectedPayment = data.payments.find(p => p.id === specificPaymentId) || null;
        }
        
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading data:', error);
        this.loading = false;
      }
    });
  }

  selectPayment(payment: OutwardPayment): void {
    this.selectedPayment = payment;
    this.comments = '';
  }

  getUserName(userId: number): string {
    const user = this.users.find(u => u.id === userId);
    return user ? user.username : 'Unknown';
  }

  approvePayment(): void {
    if (!this.selectedPayment || !this.currentUser) return;
    
    if (!this.comments.trim()) {
      alert('Please provide comments for approval');
      return;
    }
    
    this.processing = true;
    this.outwardService.approvePayment(
      this.selectedPayment.id, 
      this.currentUser.id, 
      this.comments.trim()
    ).subscribe({
      next: () => {
        alert('Payment approved successfully!');
        this.processing = false;
        this.loadData();
        this.selectedPayment = null;
        this.comments = '';
      },
      error: (error) => {
        console.error('Error approving payment:', error);
        this.processing = false;
        alert('Error approving payment. Please try again.');
      }
    });
  }

  rejectPayment(): void {
    if (!this.selectedPayment || !this.currentUser || !this.comments.trim()) {
      alert('Please provide comments for rejection');
      return;
    }
    
    this.processing = true;
    this.outwardService.rejectPayment(
      this.selectedPayment.id, 
      this.currentUser.id, 
      this.comments
    ).subscribe({
      next: () => {
        this.processing = false;
        this.loadData();
        this.selectedPayment = null;
        this.comments = '';
      },
      error: (error) => {
        console.error('Error rejecting payment:', error);
        this.processing = false;
        alert('Error rejecting payment');
      }
    });
  }

  canApprove(): boolean {
    return this.authService.hasRole('Checker') || this.authService.hasRole('Admin');
  }

  cancel(): void {
    this.selectedPayment = null;
    this.comments = '';
  }
}