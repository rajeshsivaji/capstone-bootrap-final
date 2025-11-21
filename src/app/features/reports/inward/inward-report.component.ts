import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReportService, InwardReport } from '../../../core/services/report.service';

@Component({
  selector: 'app-inward-report',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './inward-report.component.html',
  styleUrls: ['./inward-report.component.scss']
})
export class InwardReportComponent implements OnInit {
  reports: InwardReport[] = [];
  loading = false;
  startDate = '';
  endDate = '';

  constructor(private reportService: ReportService) {}

  ngOnInit(): void {
    this.setDefaultDates();
    this.generateReport();
  }

  setDefaultDates(): void {
    const now = new Date();
    const currentYear = now.getFullYear();
    this.startDate = `${currentYear}-01`;
    this.endDate = `${currentYear}-12`;
  }

  generateReport(): void {
    if (!this.startDate || !this.endDate) return;
    
    this.loading = true;
    this.reportService.getInwardReport(this.startDate, this.endDate).subscribe({
      next: (reports) => {
        this.reports = reports;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error generating report:', error);
        this.loading = false;
      }
    });
  }

  getTotalCollected(): number {
    return this.reports.reduce((total, report) => total + report.totalCollected, 0);
  }

  getTotalFines(): number {
    return this.reports.reduce((total, report) => total + report.totalFines, 0);
  }

  getTotalPaid(): number {
    return this.reports.reduce((total, report) => total + report.paidCount, 0);
  }

  getTotalPending(): number {
    return this.reports.reduce((total, report) => total + report.pendingCount, 0);
  }

  getTotalOverdue(): number {
    return this.reports.reduce((total, report) => total + report.overdueCount, 0);
  }

  exportReport(): void {
    const csvContent = this.generateCSV();
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `inward-payments-report-${this.startDate}-to-${this.endDate}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  }

  private generateCSV(): string {
    const headers = ['Month', 'Total Collected', 'Total Fines', 'Paid Count', 'Pending Count', 'Overdue Count'];
    const rows = this.reports.map(report => [
      report.month,
      report.totalCollected.toString(),
      report.totalFines.toString(),
      report.paidCount.toString(),
      report.pendingCount.toString(),
      report.overdueCount.toString()
    ]);
    
    return [headers, ...rows].map(row => row.join(',')).join('\n');
  }
}