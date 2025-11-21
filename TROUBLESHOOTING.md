# Troubleshooting Guide

## Common Issues and Solutions

### 1. Application Won't Start

**Problem**: Error when running `ng serve` or `npm start`

**Solutions**:
```bash
# Clear node modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Angular cache
ng cache clean

# Update Angular CLI
npm install -g @angular/cli@latest
```

### 2. JSON Server Issues

**Problem**: API calls failing or data not loading

**Solutions**:
```bash
# Check if JSON server is running
curl http://localhost:3000/users

# Restart JSON server
npm run json-server

# Check db.json file exists and has valid JSON
```

**Verify JSON Server**:
- Open http://localhost:3000 in browser
- Should see JSON Server welcome page
- Check endpoints: /users, /families, /payments, etc.

### 3. Authentication Issues

**Problem**: Cannot login or authentication not working

**Solutions**:
1. Clear browser localStorage:
   ```javascript
   localStorage.clear()
   ```

2. Verify credentials in db.json:
   - Admin: admin/admin
   - Maker: maker/maker123
   - Checker: checker/checker123

3. Check browser console for errors

### 4. Bootstrap Components Not Working

**Problem**: Dropdowns, modals not functioning

**Solutions**:
1. Verify Bootstrap JS is loaded:
   ```bash
   # Check main.ts includes Bootstrap JS
   import 'bootstrap/dist/js/bootstrap.bundle.min.js';
   ```

2. Check browser console for JavaScript errors

3. Ensure proper Bootstrap markup

### 5. Routing Issues

**Problem**: Navigation not working or 404 errors

**Solutions**:
1. Check app.routes.ts configuration
2. Verify component imports
3. Check for lazy loading issues:
   ```typescript
   loadComponent: () => import('./path/component').then(m => m.ComponentName)
   ```

### 6. Data Not Loading

**Problem**: Lists showing empty or loading forever

**Solutions**:
1. Check browser Network tab for failed API calls
2. Verify JSON server is running on port 3000
3. Check service URLs match JSON server endpoints
4. Verify data exists in db.json

### 7. Permission Issues

**Problem**: Features not accessible based on user role

**Solutions**:
1. Check user role in localStorage:
   ```javascript
   JSON.parse(localStorage.getItem('currentUser'))
   ```

2. Verify role-based conditions in components:
   ```typescript
   canEdit(): boolean {
     return this.authService.hasRole('Admin') || this.authService.hasRole('Maker');
   }
   ```

### 8. Styling Issues

**Problem**: Layout broken or styles not applying

**Solutions**:
1. Check styles.scss is properly imported
2. Verify Bootstrap CSS is loaded
3. Clear browser cache
4. Check for CSS conflicts

### 9. Form Validation Issues

**Problem**: Forms not validating or submitting

**Solutions**:
1. Check FormsModule is imported in component
2. Verify ngModel bindings
3. Check form validation logic
4. Ensure required fields are marked

### 10. Performance Issues

**Problem**: App running slowly

**Solutions**:
1. Check for memory leaks in subscriptions
2. Implement OnDestroy for cleanup:
   ```typescript
   ngOnDestroy() {
     this.subscription.unsubscribe();
   }
   ```

3. Use trackBy functions in *ngFor loops
4. Implement OnPush change detection

## Development Tools

### Browser DevTools
- **Console**: Check for JavaScript errors
- **Network**: Monitor API calls
- **Application**: Check localStorage data
- **Elements**: Inspect DOM and styles

### Angular DevTools
Install Angular DevTools browser extension for:
- Component inspection
- Performance profiling
- Change detection analysis

### Useful Commands

```bash
# Check Angular version
ng version

# Generate new component
ng generate component feature/component-name

# Build for production
ng build --prod

# Run tests
ng test

# Lint code
ng lint

# Update dependencies
ng update
```

## API Endpoints Reference

Base URL: http://localhost:3000

- GET /users - Get all users
- GET /families - Get all families
- GET /payments - Get all payments
- GET /outward-payments - Get outward payments
- GET /activities - Get all activities
- GET /emailReminders - Get email reminders

## Error Codes

- **404**: Endpoint not found - Check URL and JSON server
- **500**: Server error - Check JSON server logs
- **CORS**: Cross-origin error - Ensure JSON server allows CORS
- **Network Error**: Connection failed - Check if JSON server is running

## Getting Help

1. Check browser console for errors
2. Verify JSON server is running
3. Check network requests in DevTools
4. Review component and service code
5. Clear cache and restart servers

## Quick Health Check

Run these checks to verify everything is working:

1. **JSON Server**: http://localhost:3000
2. **Angular App**: http://localhost:4200
3. **Login**: Use admin/admin credentials
4. **Navigation**: Check all menu items work
5. **Data Loading**: Verify lists show data
6. **CRUD Operations**: Test create, edit, delete
7. **Role-based Access**: Test with different user roles