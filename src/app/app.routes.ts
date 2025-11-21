import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { 
    path: 'login', 
    loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent)
  },
  { 
    path: 'dashboard', 
    loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'families', 
    loadComponent: () => import('./features/families/list/family-list.component').then(m => m.FamilyListComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'families/add', 
    loadComponent: () => import('./features/families/add-edit/family-add-edit.component').then(m => m.FamilyAddEditComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'families/edit/:id', 
    loadComponent: () => import('./features/families/add-edit/family-add-edit.component').then(m => m.FamilyAddEditComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'payments', 
    loadComponent: () => import('./features/payments/list/payment-list.component').then(m => m.PaymentListComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'payments/add', 
    loadComponent: () => import('./features/payments/add/payment-add.component').then(m => m.PaymentAddComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'payments/edit/:id', 
    loadComponent: () => import('./features/payments/edit/payment-edit.component').then(m => m.PaymentEditComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'outward', 
    loadComponent: () => import('./features/outward/list/outward-list.component').then(m => m.OutwardListComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'outward/add', 
    loadComponent: () => import('./features/outward/add/outward-add.component').then(m => m.OutwardAddComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'outward/approval', 
    loadComponent: () => import('./features/outward/approval/outward-approval.component').then(m => m.OutwardApprovalComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'outward/approval/:id', 
    loadComponent: () => import('./features/outward/approval/outward-approval.component').then(m => m.OutwardApprovalComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'activities', 
    loadComponent: () => import('./features/activities/list/activity-list.component').then(m => m.ActivityListComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'activities/add', 
    loadComponent: () => import('./features/activities/add-edit/activity-add-edit.component').then(m => m.ActivityAddEditComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'activities/edit/:id', 
    loadComponent: () => import('./features/activities/add-edit/activity-add-edit.component').then(m => m.ActivityAddEditComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'reports', 
    redirectTo: '/reports/inward',
    pathMatch: 'full'
  },
  { 
    path: 'reports/inward', 
    loadComponent: () => import('./features/reports/inward/inward-report.component').then(m => m.InwardReportComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'reports/defaulters', 
    loadComponent: () => import('./features/reports/defaulters/defaulter-report.component').then(m => m.DefaulterReportComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'reports/yearly', 
    loadComponent: () => import('./features/reports/yearly/yearly-report.component').then(m => m.YearlyReportComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'email-reminders', 
    loadComponent: () => import('./pages/email-reminders/email-reminders.component').then(m => m.EmailRemindersComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: '**', 
    loadComponent: () => import('./pages/not-found/not-found.component').then(m => m.NotFoundComponent)
  }
];
