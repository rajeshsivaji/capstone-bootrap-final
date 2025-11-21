import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportService, YearlySpending } from '../../../core/services/report.service';

@Component({
  selector: 'app-yearly-report',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './yearly-report.component.html',
  styleUrls: ['./yearly-report.component.scss']
})
export class YearlyReportComponent implements OnInit {
  yearlyData: YearlySpending[] = [];
  loading = false;

  constructor(private reportService: ReportService) {}

  ngOnInit(): void {
    this.generateReport();
  }

  generateReport(): void {
    this.loading = true;
    this.reportService.getYearlySpending().subscribe({
      next: (data) => {
        this.yearlyData = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error generating yearly report:', error);
        this.loading = false;
      }
    });
  }

  getYearOverYearGrowth(currentYear: YearlySpending, previousYear: YearlySpending | undefined): number {
    if (!previousYear || previousYear.inwardTotal === 0) return 0;
    return ((currentYear.inwardTotal - previousYear.inwardTotal) / previousYear.inwardTotal) * 100;
  }

  getExpenseGrowth(currentYear: YearlySpending, previousYear: YearlySpending | undefined): number {
    if (!previousYear) return 0;
    const currentExpense = currentYear.outwardTotal + currentYear.activityTotal;
    const previousExpense = previousYear.outwardTotal + previousYear.activityTotal;
    if (previousExpense === 0) return 0;
    return ((currentExpense - previousExpense) / previousExpense) * 100;
  }

  exportReport(): void {
    const csvContent = this.generateCSV();
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `yearly-spending-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  }

  private generateCSV(): string {
    const headers = ['Year', 'Inward Total', 'Outward Total', 'Activity Total', 'Net Balance'];
    const rows = this.yearlyData.map(data => [
      data.year.toString(),
      data.inwardTotal.toString(),
      data.outwardTotal.toString(),
      data.activityTotal.toString(),
      data.netBalance.toString()
    ]);
    
    return [headers, ...rows].map(row => row.join(',')).join('\n');
  }
}