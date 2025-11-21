import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Family } from '../../../core/models/family.model';
import { FamilyService } from '../../../core/services/family.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-family-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './family-list.component.html',
  styleUrls: ['./family-list.component.scss']
})
export class FamilyListComponent implements OnInit {
  families: Family[] = [];
  loading = true;
  searchTerm = '';

  constructor(
    private familyService: FamilyService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadFamilies();
  }

  loadFamilies(): void {
    this.loading = true;
    this.familyService.getFamilies().subscribe({
      next: (families) => {
        this.families = families;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading families:', error);
        this.loading = false;
      }
    });
  }

  deleteFamily(id: number, ownerName: string): void {
    if (confirm(`Are you sure you want to delete ${ownerName}?`)) {
      this.familyService.deleteFamily(id).subscribe({
        next: () => {
          this.loadFamilies();
        },
        error: (error) => {
          console.error('Error deleting family:', error);
          alert('Error deleting family');
        }
      });
    }
  }

  canEdit(): boolean {
    const currentUser = this.authService.getCurrentUser();
    console.log('Current user:', currentUser);
    console.log('User role:', currentUser?.role);
    const canEdit = this.authService.hasRole('Admin') || this.authService.hasRole('Maker');
    console.log('Can edit:', canEdit);
    return canEdit;
  }

  get filteredFamilies(): Family[] {
    if (!this.searchTerm) return this.families;
    return this.families.filter(family => 
      family.ownerName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      family.apartmentNo.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }
}