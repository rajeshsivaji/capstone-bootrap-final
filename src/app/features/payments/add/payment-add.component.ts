import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Payment } from '../../../core/models/payment.model';
import { Family } from '../../../core/models/family.model';
import { PaymentService } from '../../../core/services/payment.service';
import { FamilyService } from '../../../core/services/family.service';

@Component({
  selector: 'app-payment-add',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './payment-add.component.html',
  styleUrls: ['./payment-add.component.scss']
})
export class PaymentAddComponent implements OnInit {
  payment: Partial<Payment> = {
    familyId: 0,
    amount: 0,
    fine: 0,
    dueMonth: this.getCurrentMonth(),
    status: 'Paid',
    paymentMethod: 'Cash',
    paymentDate: new Date(),
    remarks: ''
  };
  
  families: Family[] = [];
  loading = false;
  errors: any = {};

  constructor(
    private paymentService: PaymentService,
    private familyService: FamilyService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadFamilies();
  }

  loadFamilies(): void {
    this.familyService.getFamilies().subscribe({
      next: (families) => {
        this.families = families.filter(f => f.isActive);
      },
      error: (error) => {
        console.error('Error loading families:', error);
      }
    });
  }

  getCurrentMonth(): string {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  }

  onFamilyChange(): void {
    const selectedFamily = this.families.find(f => f.id === this.payment.familyId);
    if (selectedFamily) {
      this.payment.amount = selectedFamily.monthlyDue;
      this.calculateFine();
    }
  }

  calculateFine(): void {
    if (this.payment.paymentDate && this.payment.dueMonth) {
      const dueDate = new Date(this.payment.dueMonth + '-10'); // Due on 10th of the month
      const paymentDate = new Date(this.payment.paymentDate);
      this.payment.fine = this.paymentService.calculateFine(dueDate, paymentDate);
    }
  }

  validateForm(): boolean {
    this.errors = {};
    
    if (!this.payment.familyId) {
      this.errors.familyId = 'Please select a family';
    }
    
    if (!this.payment.amount || this.payment.amount <= 0) {
      this.errors.amount = 'Amount must be greater than 0';
    }
    
    if (!this.payment.dueMonth) {
      this.errors.dueMonth = 'Due month is required';
    }
    
    if (!this.payment.paymentDate) {
      this.errors.paymentDate = 'Payment date is required';
    }
    
    return Object.keys(this.errors).length === 0;
  }

  onSubmit(): void {
    if (!this.validateForm()) {
      return;
    }

    this.loading = true;
    
    this.paymentService.createPayment(this.payment as Omit<Payment, 'id'>).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/payments']);
      },
      error: (error) => {
        console.error('Error saving payment:', error);
        this.loading = false;
        alert('Error saving payment. Please try again.');
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/payments']);
  }
}