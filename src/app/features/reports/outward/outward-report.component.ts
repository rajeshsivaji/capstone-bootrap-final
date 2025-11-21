import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-outward-report',
  standalone: true,
  imports: [CommonModule],
  template: '<div><h1>Outward Payments Report</h1></div>',
  styles: ['div { padding: 2rem; }']
})
export class OutwardReportComponent {
  constructor() {}
}