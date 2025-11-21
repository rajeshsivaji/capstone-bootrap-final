import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { Activity } from '../../../core/models/activity.model';
import { ActivityService } from '../../../core/services/activity.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-activity-add-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './activity-add-edit.component.html',
  styleUrls: ['./activity-add-edit.component.scss']
})
export class ActivityAddEditComponent implements OnInit {
  Math = Math;
  
  activity: Partial<Activity> = {
    title: '',
    description: '',
    startDate: new Date(),
    estimatedCost: 0,
    status: 'Planned',
    category: 'Event'
  };
  
  isEdit = false;
  activityId?: number;
  loading = false;
  errors: any = {};

  constructor(
    private activityService: ActivityService,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.activityId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.activityId) {
      this.isEdit = true;
      this.loadActivity();
    }
  }

  loadActivity(): void {
    if (this.activityId) {
      this.loading = true;
      this.activityService.getActivity(this.activityId).subscribe({
        next: (activity) => {
          this.activity = activity;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading activity:', error);
          this.loading = false;
          this.router.navigate(['/activities']);
        }
      });
    }
  }

  validateForm(): boolean {
    this.errors = {};
    if (!this.activity.title) this.errors.title = 'Required';
    if (!this.activity.description) this.errors.description = 'Required';
    if (!this.activity.startDate) this.errors.startDate = 'Required';
    if (!this.activity.estimatedCost || this.activity.estimatedCost < 0) this.errors.estimatedCost = 'Invalid';
    return Object.keys(this.errors).length === 0;
  }

  onSubmit(): void {
    if (!this.validateForm()) return;
    this.loading = true;
    
    const operation = this.isEdit && this.activityId
      ? this.activityService.updateActivity(this.activityId, this.activity)
      : this.activityService.createActivity(this.activity as Omit<Activity, 'id'>);

    operation.subscribe({
      next: () => this.router.navigate(['/activities']),
      error: () => {
        this.loading = false;
        alert('Error saving');
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/activities']);
  }
}