import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportService, DefaulterReport } from '../../../core/services/report.service';

@Component({
  selector: 'app-defaulter-report',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './defaulter-report.component.html',
  styleUrls: ['./defaulter-report.component.scss']
})
export class DefaulterReportComponent implements OnInit {
  defaulters: DefaulterReport[] = [];
  loading = false;

  constructor(private reportService: ReportService) {}

  ngOnInit(): void {
    this.generateReport();
  }

  generateReport(): void {
    this.loading = true;
    this.reportService.getDefaulterReport().subscribe({
      next: (defaulters) => {
        this.defaulters = defaulters;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error generating defaulter report:', error);
        this.loading = false;
      }
    });
  }

  getTotalFines(): number {
    return this.defaulters.reduce((total, defaulter) => total + defaulter.totalFines, 0);
  }

  getTotalDelayedPayments(): number {
    return this.defaulters.reduce((total, defaulter) => total + defaulter.delayedPayments, 0);
  }

  exportReport(): void {
    const csvContent = this.generateCSV();
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `defaulter-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  }

  private generateCSV(): string {
    const headers = ['Family Name', 'Apartment', 'Delayed Payments', 'Total Fines', 'Last Payment Date'];
    const rows = this.defaulters.map(defaulter => [
      defaulter.familyName,
      defaulter.apartmentNo,
      defaulter.delayedPayments.toString(),
      defaulter.totalFines.toString(),
      defaulter.lastPaymentDate ? new Date(defaulter.lastPaymentDate).toLocaleDateString() : 'Never'
    ]);
    
    return [headers, ...rows].map(row => row.join(',')).join('\n');
  }
}