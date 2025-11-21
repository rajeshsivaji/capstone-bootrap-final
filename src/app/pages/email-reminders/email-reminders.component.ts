import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { EmailReminderService } from '../../core/services/email-reminder.service';
import { FamilyService } from '../../core/services/family.service';
import { EmailReminder } from '../../core/models/email-reminder.model';
import { Family } from '../../core/models/family.model';

@Component({
  selector: 'app-email-reminders',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="container-fluid py-4">
      <div class="row mb-4">
        <div class="col-12">
          <div class="d-flex justify-content-between align-items-center">
            <div>
              <h1 class="h3 mb-1">Email Reminders</h1>
              <p class="text-muted mb-0">Manage automated email notifications</p>
            </div>
            <button class="btn btn-primary" (click)="showAddForm = true" *ngIf="!showAddForm">
              <i class="bi bi-plus-lg me-2"></i>Add Reminder
            </button>
          </div>
        </div>
      </div>

      <!-- Add Form -->
      <div class="card mb-4" *ngIf="showAddForm">
        <div class="card-body">
          <h5 class="card-title">Add New Reminder</h5>
          <form (ngSubmit)="onSubmit()" #reminderForm="ngForm">
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label">Select Family</label>
                <select class="form-select" [(ngModel)]="selectedFamilyId" name="family" (change)="onFamilyChange()">
                  <option value="">Select a family...</option>
                  <option *ngFor="let family of families" [value]="family.id">
                    {{family.ownerName}} - {{family.apartmentNo}}
                  </option>
                </select>
              </div>
              <div class="col-md-6">
                <label class="form-label">Type</label>
                <select class="form-select" [(ngModel)]="newReminder.type" name="type">
                  <option value="payment_due">Payment Due</option>
                  <option value="payment_overdue">Payment Overdue</option>
                  <option value="activity_deadline">Activity Deadline</option>
                  <option value="custom">Custom</option>
                </select>
              </div>
              <div class="col-md-6">
                <label class="form-label">Recipient Name *</label>
                <input type="text" class="form-control" [(ngModel)]="newReminder.recipientName" name="recipientName" required>
              </div>
              <div class="col-md-6">
                <label class="form-label">Recipient Email *</label>
                <input type="email" class="form-control" [(ngModel)]="newReminder.recipientEmail" name="recipientEmail" required>
              </div>
              <div class="col-md-6">
                <label class="form-label">Scheduled Date *</label>
                <input type="datetime-local" class="form-control" [(ngModel)]="newReminder.scheduledDate" name="scheduledDate" required>
              </div>
              <div class="col-md-6">
                <label class="form-label">Status</label>
                <select class="form-select" [(ngModel)]="newReminder.status" name="status">
                  <option value="pending">Pending</option>
                  <option value="sent">Sent</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
              <div class="col-12">
                <label class="form-label">Subject *</label>
                <input type="text" class="form-control" [(ngModel)]="newReminder.subject" name="subject" required>
              </div>
              <div class="col-12">
                <label class="form-label">Message *</label>
                <textarea class="form-control" rows="4" [(ngModel)]="newReminder.message" name="message" required></textarea>
              </div>
            </div>
            <div class="mt-3">
              <button type="submit" class="btn btn-primary me-2" [disabled]="loading">
                {{loading ? 'Saving...' : 'Save Reminder'}}
              </button>
              <button type="button" class="btn btn-secondary" (click)="cancelAdd()">Cancel</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Reminders List -->
      <div class="card">
        <div class="card-body p-0">
          <div class="table-responsive">
            <table class="table table-hover mb-0">
              <thead class="table-light">
                <tr>
                  <th>Recipient</th>
                  <th>Subject</th>
                  <th>Type</th>
                  <th>Scheduled</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let reminder of reminders">
                  <td>
                    <div>
                      <strong class="text-dark">{{reminder.recipientName}}</strong><br>
                      <small class="text-secondary">{{reminder.recipientEmail}}</small>
                    </div>
                  </td>
                  <td class="text-dark">{{reminder.subject}}</td>
                  <td>
                    <span class="badge bg-dark text-white">{{reminder.type.replace('_', ' ') | titlecase}}</span>
                  </td>
                  <td class="text-dark">{{reminder.scheduledDate | date:'short'}}</td>
                  <td>
                    <span class="badge" [class]="getStatusClass(reminder.status)">{{reminder.status | titlecase}}</span>
                  </td>
                  <td>
                    <div class="d-flex gap-2">
                      <button class="btn btn-sm btn-outline-success" 
                              (click)="sendReminder(reminder.id!)"
                              [disabled]="reminder.status === 'sent'"
                              title="Send Email">
                        <i class="bi bi-send"></i>
                      </button>
                      <button class="btn btn-sm btn-outline-danger" (click)="deleteReminder(reminder.id!)" title="Delete">
                        <i class="bi bi-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr *ngIf="reminders.length === 0">
                  <td colspan="6" class="text-center py-4 text-muted">No reminders found</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `
})
export class EmailRemindersComponent implements OnInit {
  reminders: EmailReminder[] = [];
  families: Family[] = [];
  showAddForm = false;
  loading = false;
  selectedFamilyId = '';
  
  newReminder: EmailReminder = {
    type: 'custom',
    recipientEmail: '',
    recipientName: '',
    subject: '',
    message: '',
    scheduledDate: '',
    status: 'pending'
  };

  constructor(
    private emailReminderService: EmailReminderService,
    private familyService: FamilyService
  ) {}

  ngOnInit(): void {
    this.loadReminders();
    this.loadFamilies();
  }

  loadReminders(): void {
    this.emailReminderService.getReminders().subscribe({
      next: (data) => this.reminders = data,
      error: () => this.reminders = []
    });
  }

  loadFamilies(): void {
    this.familyService.getFamilies().subscribe({
      next: (data) => this.families = data,
      error: () => this.families = []
    });
  }

  onFamilyChange(): void {
    const family = this.families.find(f => f.id?.toString() === this.selectedFamilyId);
    if (family) {
      this.newReminder.recipientName = family.ownerName;
      this.newReminder.recipientEmail = family.email;
    }
  }

  onSubmit(): void {
    this.loading = true;
    this.emailReminderService.createReminder(this.newReminder).subscribe({
      next: () => {
        this.loadReminders();
        this.cancelAdd();
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  deleteReminder(id: string): void {
    if (confirm('Delete this reminder?')) {
      this.emailReminderService.deleteReminder(id).subscribe({
        next: () => this.loadReminders()
      });
    }
  }

  cancelAdd(): void {
    this.showAddForm = false;
    this.selectedFamilyId = '';
    this.newReminder = {
      type: 'custom',
      recipientEmail: '',
      recipientName: '',
      subject: '',
      message: '',
      scheduledDate: '',
      status: 'pending'
    };
  }

  sendReminder(id: string): void {
    this.emailReminderService.sendReminder(id).subscribe({
      next: () => {
        alert('Email sent successfully! (Mock)');
        this.loadReminders();
      },
      error: () => alert('Failed to send email')
    });
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'sent': return 'bg-primary';
      case 'failed': return 'bg-danger';
      default: return 'bg-warning';
    }
  }
}