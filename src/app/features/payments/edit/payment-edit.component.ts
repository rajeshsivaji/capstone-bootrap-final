import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { Payment } from '../../../core/models/payment.model';
import { Family } from '../../../core/models/family.model';
import { PaymentService } from '../../../core/services/payment.service';
import { FamilyService } from '../../../core/services/family.service';

@Component({
  selector: 'app-payment-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './payment-edit.component.html',
  styleUrls: ['./payment-edit.component.scss']
})
export class PaymentEditComponent implements OnInit {
  payment: Partial<Payment> = {};
  families: Family[] = [];
  loading = false;
  paymentId?: number;
  errors: any = {};

  constructor(
    private paymentService: PaymentService,
    private familyService: FamilyService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.paymentId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.paymentId) {
      this.loadPayment();
      this.loadFamilies();
    } else {
      this.router.navigate(['/payments']);
    }
  }

  loadPayment(): void {
    if (this.paymentId) {
      this.loading = true;
      this.paymentService.getPayment(this.paymentId).subscribe({
        next: (payment) => {
          this.payment = payment;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading payment:', error);
          this.loading = false;
          this.router.navigate(['/payments']);
        }
      });
    }
  }

  loadFamilies(): void {
    this.familyService.getFamilies().subscribe({
      next: (families) => {
        this.families = families;
      },
      error: (error) => {
        console.error('Error loading families:', error);
      }
    });
  }

  calculateFine(): void {
    if (this.payment.paymentDate && this.payment.dueMonth) {
      const dueDate = new Date(this.payment.dueMonth + '-10');
      const paymentDate = new Date(this.payment.paymentDate);
      this.payment.fine = this.paymentService.calculateFine(dueDate, paymentDate);
    }
  }

  validateForm(): boolean {
    this.errors = {};
    
    if (!this.payment.amount || this.payment.amount <= 0) {
      this.errors.amount = 'Amount must be greater than 0';
    }
    
    if (!this.payment.dueMonth) {
      this.errors.dueMonth = 'Due month is required';
    }
    
    return Object.keys(this.errors).length === 0;
  }

  onSubmit(): void {
    if (!this.validateForm() || !this.paymentId) {
      return;
    }

    this.loading = true;
    
    this.paymentService.updatePayment(this.paymentId, this.payment).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/payments']);
      },
      error: (error) => {
        console.error('Error updating payment:', error);
        this.loading = false;
        alert('Error updating payment. Please try again.');
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/payments']);
  }

  getFamilyName(familyId: number): string {
    const family = this.families.find(f => f.id === familyId);
    return family ? `${family.ownerName} - ${family.apartmentNo}` : 'Unknown';
  }
}