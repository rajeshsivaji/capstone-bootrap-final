# Society Financial Management System

A comprehensive Angular application for managing society finances with role-based access control, payment tracking, maker-checker workflow, and detailed financial reporting.

## 🏢 Project Overview

This system is designed for residential societies to manage their financial operations efficiently. It provides a complete solution for tracking family memberships, monthly maintenance payments, outward payment approvals, activity cost management, and comprehensive financial reporting.

## 🚀 Quick Setup Instructions

### Prerequisites
- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

### Installation Steps
1. **Extract the ZIP file** to your desired location
2. **Open Terminal/Command Prompt** and navigate to the project folder:
   ```bash
   cd society-financial-management
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Start the application**:
   ```bash
   npm run dev
   ```
5. **Open your browser** and go to: `http://localhost:4200`

The application will automatically start both the Angular frontend and JSON server backend.

## 🔐 Default Login Credentials

- **Admin**: admin@society.com / admin123
- **Maker**: maker@society.com / maker123  
- **Checker**: checker@society.com / checker123

## 👥 User Roles & Permissions

### 🔴 Admin (Society Chairman)
- **Full System Access**: Complete control over all modules
- **Family Management**: Add, edit, delete, and view all families
- **Payment Management**: View all payments, mark as paid, generate reports
- **User Management**: Manage user accounts and roles
- **System Configuration**: Access to all system settings
- **Reports**: Generate and export all financial reports

### 🟡 Maker (Secretary/Treasurer)
- **Outward Payment Requests**: Create payment requests for society expenses
- **Family Management**: Add and edit family information
- **Payment Tracking**: Record and track inward payments
- **Activity Management**: Plan and manage society activities
- **Basic Reports**: View payment and activity reports

### 🟢 Checker (Committee Member/Auditor)
- **Payment Approval**: Approve or reject outward payment requests
- **Payment Verification**: Verify and validate payment records
- **Audit Reports**: Access to audit trails and verification reports
- **Read-Only Access**: View families, payments, and activities

## 🎯 Core Functionalities

### 1. **Authentication & Authorization**
- Secure login system with role-based access control
- JWT token-based authentication
- Route guards protecting sensitive areas
- Session management with auto-logout

### 2. **Family Management**
- **CRUD Operations**: Create, read, update, delete family records
- **Family Details**: Name, contact info, flat number, member count
- **Search & Filter**: Find families by name, flat number, or contact
- **Status Tracking**: Active/Inactive family status
- **Bulk Operations**: Import/export family data

### 3. **Payment Tracking (Inward Payments)**
- **Monthly Maintenance**: Track ₹500 monthly maintenance fees
- **Automatic Fine Calculation**: ₹100 fine for payments after 10th of month
- **Payment Status**: Paid, Pending, Overdue tracking
- **Payment History**: Complete payment records per family
- **Bulk Payment Entry**: Record multiple payments at once
- **Receipt Generation**: Digital payment receipts

### 4. **Maker-Checker Workflow (Outward Payments)**
- **Request Creation**: Makers create payment requests with details
- **Approval Process**: Checkers review and approve/reject requests
- **Audit Trail**: Complete history of all approval actions
- **Status Tracking**: Pending, Approved, Rejected, Paid statuses
- **Document Attachment**: Support for bills and invoices
- **Notification System**: Email alerts for pending approvals

### 5. **Activity Management**
- **Event Planning**: Plan society events and activities
- **Cost Estimation**: Budget planning with estimated costs
- **Actual Cost Tracking**: Record actual expenses vs estimates
- **Budget Variance**: Automatic calculation of cost overruns
- **Activity Categories**: Events, Maintenance, Security, Utilities
- **Status Management**: Planned, In Progress, Completed, Cancelled

### 6. **Financial Reports**
- **Inward Payment Reports**: Monthly collection summaries
- **Defaulter Analysis**: Families with pending payments
- **Outward Payment Reports**: Expense tracking and approvals
- **Activity Cost Reports**: Budget vs actual analysis
- **Yearly Financial Summary**: Annual income/expense overview
- **YoY Growth Analysis**: Year-over-year financial trends
- **CSV Export**: All reports exportable to Excel

### 7. **Email Reminder System**
- **Automated Reminders**: Payment due date notifications
- **Template Management**: Customizable email templates
- **Bulk Email Sending**: Send reminders to multiple families
- **Email Status Tracking**: Sent, Delivered, Failed status
- **Scheduled Reminders**: Automatic monthly reminder setup

## 🔄 Application Flow

### User Journey Flow:
```
1. Login → Role-based Dashboard
2. Dashboard → Module Selection (Families/Payments/Activities/Reports)
3. Module → CRUD Operations (Create/Read/Update/Delete)
4. Operations → Validation → Database Update
5. Success → Notification → Return to List View
```

### Payment Processing Flow:
```
1. Family Registration → Monthly Payment Due
2. Payment Entry → Date Validation → Fine Calculation
3. Payment Recording → Receipt Generation → Status Update
4. Overdue Detection → Email Reminder → Defaulter Report
```

### Maker-Checker Flow:
```
1. Maker Creates Request → Validation → Pending Status
2. Email Notification → Checker Review → Approve/Reject
3. Approved → Payment Processing → Status Update
4. Rejected → Reason Recording → Maker Notification
```

## 🛠️ Technology Stack

### Frontend Technologies
- **Angular 17**: Latest Angular framework with standalone components
- **TypeScript**: Strongly typed JavaScript for better development
- **Bootstrap 5**: Responsive CSS framework for modern UI
- **SCSS**: Enhanced CSS with variables and mixins
- **RxJS**: Reactive programming for async operations
- **Angular Router**: Client-side routing with lazy loading
- **Angular Forms**: Reactive forms with validation

### Backend & Data
- **JSON Server**: Mock REST API for development
- **Local Storage**: Client-side data persistence
- **HTTP Client**: Angular HTTP client for API communication
- **Interceptors**: Request/response handling and error management

### Development Tools
- **Angular CLI**: Project scaffolding and build tools
- **npm**: Package management
- **Concurrently**: Run multiple npm scripts simultaneously
- **TypeScript Compiler**: Code compilation and type checking

### UI/UX Features
- **Responsive Design**: Mobile-first approach with Bootstrap grid
- **Dark Theme**: Consistent dark color scheme
- **Loading Indicators**: User feedback during async operations
- **Form Validation**: Real-time validation with error messages
- **Toast Notifications**: Success/error message display
- **Modal Dialogs**: Confirmation dialogs for critical actions
- **Data Tables**: Sortable, searchable data presentation
- **Export Functionality**: CSV download for all reports

## Project Structure

```
src/
├── app/
│   ├── core/           # Models, services, guards
│   ├── features/       # Feature modules (families, payments, etc.)
│   ├── pages/          # Main pages (login, dashboard)
│   └── shared/         # Shared components (navbar)
├── assets/             # Static assets
└── styles.scss         # Global styles
```

## Available Scripts

- `npm run dev` - Start both frontend and backend
- `npm start` - Start Angular development server only
- `npm run server` - Start JSON server only
- `npm run build` - Build for production

## Troubleshooting

**Port already in use?**
- Kill processes on ports 4200 and 3000, then restart

**Dependencies not installing?**
- Delete `node_modules` folder and `package-lock.json`
- Run `npm install` again

**Application not loading?**
- Ensure both Angular (port 4200) and JSON server (port 3000) are running
- Check browser console for errors

## Technology Stack

- **Frontend**: Angular 17, Bootstrap 5, TypeScript
- **Backend**: JSON Server (development)
- **Styling**: Bootstrap 5, SCSS
- **Icons**: Bootstrap Icons

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Need Help?

If you encounter any issues:
1. Check that Node.js is properly installed: `node --version`
2. Ensure all dependencies are installed: `npm install`
3. Verify both servers are running on correct ports
4. Check browser console for error messages

---

**Note**: This application uses JSON Server for development. For production deployment, you'll need to integrate with a real backend service like Firebase, Supabase, or a custom API.