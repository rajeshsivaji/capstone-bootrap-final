import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { FamilyService } from '../../core/services/family.service';
import { PaymentService } from '../../core/services/payment.service';
import { OutwardService } from '../../core/services/outward.service';
import { ActivityService } from '../../core/services/activity.service';
import { User } from '../../core/models/user.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  currentUser: User | null = null;
  stats = {
    totalFamilies: 0,
    totalCollected: 1500,
    pendingPayments: 0,
    pendingApprovals: 0,
    thisMonthCollection: 1500,
    defaulters: 0,
    upcomingActivities: 0,
    totalActivityBudget: 0
  };

  recentActivities = [
    { type: 'payment', message: 'Payment received from Rajesh Sivaji', time: '2 hours ago', icon: 'bi-cash-coin', color: 'success' },
    { type: 'family', message: 'New family registered: A101', time: '1 day ago', icon: 'bi-people', color: 'info' },
  ];

  constructor(
    private authService: AuthService,
    private familyService: FamilyService,
    private paymentService: PaymentService,
    private outwardService: OutwardService,
    private activityService: ActivityService
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
    this.loadStats();
  }

  loadStats(): void {
    this.familyService.getFamilies().subscribe({
      next: (families) => {
        this.stats.totalFamilies = families.length;
      },
      error: (error) => {
        console.error('Error loading family stats:', error);
      }
    });

    this.paymentService.getPayments().subscribe({
      next: (payments) => {
        const currentMonth = this.getCurrentMonth();
        const currentMonthPayments = payments.filter(p => p.dueMonth === currentMonth);
        
        this.stats.thisMonthCollection = currentMonthPayments
          .filter(p => p.status === 'Paid')
          .reduce((total, p) => total + p.amount + p.fine, 0);
        
        this.stats.defaulters = currentMonthPayments
          .filter(p => p.status === 'Overdue').length;
        
        this.stats.pendingPayments = currentMonthPayments
          .filter(p => p.status === 'Pending').length;
      },
      error: (error) => {
        console.error('Error loading payment stats:', error);
      }
    });

    // Load outward payment approvals for Checkers
    if (this.hasRole('Checker') || this.hasRole('Admin')) {
      this.outwardService.getOutwardPayments().subscribe({
        next: (outwardPayments) => {
          this.stats.pendingApprovals = outwardPayments
            .filter(p => p.status === 'Pending').length;
        },
        error: (error) => {
          console.error('Error loading outward payment stats:', error);
        }
      });
    }

    // Load activity statistics
    this.activityService.getActivities().subscribe({
      next: (activities) => {
        this.stats.upcomingActivities = activities
          .filter(a => a.status === 'Planned' || a.status === 'In Progress').length;
        
        this.stats.totalActivityBudget = activities
          .reduce((total, a) => total + a.estimatedCost, 0);
      },
      error: (error) => {
        console.error('Error loading activity stats:', error);
      }
    });
  }

  getCurrentMonth(): string {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  }

  hasRole(role: string): boolean {
    return this.authService.hasRole(role);
  }
}