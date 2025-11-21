import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { Family } from '../../../core/models/family.model';
import { FamilyService } from '../../../core/services/family.service';

@Component({
  selector: 'app-family-add-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './family-add-edit.component.html',
  styleUrls: ['./family-add-edit.component.scss']
})
export class FamilyAddEditComponent implements OnInit {
  family: Partial<Family> = {
    ownerName: '',
    apartmentNo: '',
    email: '',
    phone: '',
    monthlyDue: 1500,
    isActive: true
  };
  
  isEdit = false;
  familyId?: number;
  loading = false;
  errors: any = {};

  constructor(
    private familyService: FamilyService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.familyId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.familyId) {
      this.isEdit = true;
      this.loadFamily();
    }
  }

  loadFamily(): void {
    if (this.familyId) {
      this.loading = true;
      this.familyService.getFamily(this.familyId).subscribe({
        next: (family) => {
          this.family = family;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading family:', error);
          this.loading = false;
          this.router.navigate(['/families']);
        }
      });
    }
  }

  validateForm(): boolean {
    this.errors = {};
    
    if (!this.family.ownerName?.trim()) {
      this.errors.ownerName = 'Owner name is required';
    }
    
    if (!this.family.apartmentNo?.trim()) {
      this.errors.apartmentNo = 'Apartment number is required';
    }
    
    if (!this.family.email?.trim()) {
      this.errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.family.email)) {
      this.errors.email = 'Please enter a valid email';
    }
    
    if (!this.family.phone?.trim()) {
      this.errors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(this.family.phone.replace(/\D/g, ''))) {
      this.errors.phone = 'Please enter a valid 10-digit phone number';
    }
    
    if (!this.family.monthlyDue || this.family.monthlyDue <= 0) {
      this.errors.monthlyDue = 'Monthly due must be greater than 0';
    }
    
    return Object.keys(this.errors).length === 0;
  }

  onSubmit(): void {
    if (!this.validateForm()) {
      return;
    }

    this.loading = true;
    
    const familyData = {
      ...this.family,
      joinDate: this.family.joinDate || new Date()
    };

    const operation = this.isEdit && this.familyId
      ? this.familyService.updateFamily(this.familyId, familyData)
      : this.familyService.createFamily(familyData as Omit<Family, 'id'>);

    operation.subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/families']);
      },
      error: (error) => {
        console.error('Error saving family:', error);
        this.loading = false;
        alert('Error saving family. Please try again.');
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/families']);
  }
}