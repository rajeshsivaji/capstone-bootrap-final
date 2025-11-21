import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { OutwardService } from '../../../core/services/outward.service';
import { AuthService } from '../../../core/services/auth.service';
import { OutwardPayment } from '../../../core/models/outward-payment.model';

@Component({
  selector: 'app-outward-add',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="container-fluid py-4">
      <div class="row mb-4">
        <div class="col-12">
          <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
              <li class="breadcrumb-item">
                <a routerLink="/outward" class="text-decoration-none">Outward Payments</a>
              </li>
              <li class="breadcrumb-item active">New Request</li>
            </ol>
          </nav>
          <h1 class="h3 mb-1">Create Payment Request</h1>
          <p class="text-muted mb-0">Submit a new outward payment request for approval</p>
        </div>
      </div>

      <div class="row justify-content-center">
        <div class="col-lg-8">
          <div class="card border-0 shadow-sm">
            <div class="card-body p-4">
              <form (ngSubmit)="onSubmit()" #requestForm="ngForm">
                <div class="row g-3">
                  <div class="col-12">
                    <label class="form-label">Description *</label>
                    <input type="text" class="form-control" [(ngModel)]="request.description" 
                           name="description" required placeholder="Enter payment description">
                  </div>
                  
                  <div class="col-md-6">
                    <label class="form-label">Vendor Name *</label>
                    <input type="text" class="form-control" [(ngModel)]="request.vendorName" 
                           name="vendorName" required placeholder="Enter vendor name">
                  </div>
                  
                  <div class="col-md-6">
                    <label class="form-label">Amount (₹) *</label>
                    <input type="number" class="form-control" [(ngModel)]="request.amount" 
                           name="amount" required min="1" placeholder="Enter amount">
                  </div>
                  
                  <div class="col-md-6">
                    <label class="form-label">Invoice Number *</label>
                    <input type="text" class="form-control" [(ngModel)]="request.invoiceNumber" 
                           name="invoiceNumber" required placeholder="Enter invoice number">
                  </div>
                  
                  <div class="col-md-6">
                    <label class="form-label">Category *</label>
                    <select class="form-select" [(ngModel)]="request.category" name="category" required>
                      <option value="">Select category</option>
                      <option value="Security">Security</option>
                      <option value="Maintenance">Maintenance</option>
                      <option value="Utilities">Utilities</option>
                      <option value="Salary">Salary</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div class="mt-4">
                  <div class="d-flex gap-2 justify-content-end">
                    <button type="button" class="btn btn-outline-secondary" (click)="cancel()">
                      Cancel
                    </button>
                    <button type="submit" class="btn btn-primary" [disabled]="loading || !requestForm.valid">
                      <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
                      {{ loading ? 'Submitting...' : 'Submit Request' }}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class OutwardAddComponent {
  loading = false;
  request: Partial<OutwardPayment> = {
    description: '',
    vendorName: '',
    amount: 0,
    invoiceNumber: '',
    category: 'Other',
    status: 'Pending'
  };

  constructor(
    private outwardService: OutwardService,
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) return;

    this.loading = true;
    
    const requestData = {
      ...this.request,
      requestedBy: currentUser.id,
      requestDate: new Date()
    };

    this.outwardService.createOutwardPayment(requestData as Omit<OutwardPayment, 'id'>).subscribe({
      next: () => {
        alert('Payment request submitted successfully!');
        this.router.navigate(['/outward']);
      },
      error: () => {
        this.loading = false;
        alert('Failed to submit request. Please try again.');
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/outward']);
  }
}