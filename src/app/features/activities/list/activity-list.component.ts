import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Activity } from '../../../core/models/activity.model';
import { User } from '../../../core/models/user.model';
import { ActivityService } from '../../../core/services/activity.service';
import { AuthService } from '../../../core/services/auth.service';
import { HttpClient } from '@angular/common/http';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-activity-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './activity-list.component.html',
  styleUrls: ['./activity-list.component.scss']
})
export class ActivityListComponent implements OnInit {
  activities: Activity[] = [];
  users: User[] = [];
  loading = true;
  selectedStatus = '';
  selectedCategory = '';
  searchTerm = '';

  constructor(
    private activityService: ActivityService,
    private authService: AuthService,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading = true;
    forkJoin({
      activities: this.activityService.getActivities(),
      users: this.http.get<User[]>('http://localhost:3000/users')
    }).subscribe({
      next: (data) => {
        this.activities = data.activities;
        this.users = data.users;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading data:', error);
        this.loading = false;
      }
    });
  }

  getUserName(userId: number): string {
    const user = this.users.find(u => u.id === userId);
    return user ? user.username : 'Unknown';
  }

  get filteredActivities(): Activity[] {
    return this.activities.filter(activity => {
      const matchesStatus = !this.selectedStatus || activity.status === this.selectedStatus;
      const matchesCategory = !this.selectedCategory || activity.category === this.selectedCategory;
      const matchesSearch = !this.searchTerm || 
        activity.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        activity.description.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      return matchesStatus && matchesCategory && matchesSearch;
    });
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'Completed': return 'bg-success';
      case 'In Progress': return 'bg-primary';
      case 'Planned': return 'bg-warning';
      case 'Cancelled': return 'bg-danger';
      default: return 'bg-secondary';
    }
  }

  getCategoryIcon(category: string): string {
    switch (category) {
      case 'Event': return 'bi-calendar-event';
      case 'Maintenance': return 'bi-tools';
      case 'Improvement': return 'bi-arrow-up-circle';
      case 'Emergency': return 'bi-exclamation-triangle';
      default: return 'bi-circle';
    }
  }

  canManage(): boolean {
    return this.authService.hasRole('Admin') || this.authService.hasRole('Maker');
  }

  deleteActivity(id: number, title: string): void {
    if (confirm(`Are you sure you want to delete "${title}"?`)) {
      this.activityService.deleteActivity(id).subscribe({
        next: () => {
          this.loadData();
        },
        error: (error) => {
          console.error('Error deleting activity:', error);
          alert('Error deleting activity');
        }
      });
    }
  }

  getTotalEstimatedCost(): number {
    return this.filteredActivities.reduce((total, activity) => total + activity.estimatedCost, 0);
  }

  getTotalActualCost(): number {
    return this.filteredActivities
      .filter(a => a.actualCost !== null)
      .reduce((total, activity) => total + (activity.actualCost || 0), 0);
  }

  getActivityCountByStatus(status: string): number {
    return this.filteredActivities.filter(a => a.status === status).length;
  }
}