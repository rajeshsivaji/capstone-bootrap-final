const fs = require('fs');
const path = require('path');

console.log('🔍 Verifying Society Financial Management Setup...\n');

// Check if required files exist
const requiredFiles = [
  'package.json',
  'angular.json',
  'db.json',
  'src/main.ts',
  'src/styles.scss',
  'src/app/app.component.ts',
  'src/app/app.routes.ts'
];

let allFilesExist = true;

requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file} - Found`);
  } else {
    console.log(`❌ ${file} - Missing`);
    allFilesExist = false;
  }
});

// Check package.json dependencies
if (fs.existsSync('package.json')) {
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  
  console.log('\n📦 Checking Dependencies:');
  
  const requiredDeps = [
    '@angular/core',
    '@angular/common',
    '@angular/router',
    '@angular/forms',
    'bootstrap',
    'bootstrap-icons',
    'json-server'
  ];
  
  requiredDeps.forEach(dep => {
    if (packageJson.dependencies && packageJson.dependencies[dep]) {
      console.log(`✅ ${dep} - ${packageJson.dependencies[dep]}`);
    } else {
      console.log(`❌ ${dep} - Missing`);
      allFilesExist = false;
    }
  });
}

// Check db.json structure
if (fs.existsSync('db.json')) {
  try {
    const dbData = JSON.parse(fs.readFileSync('db.json', 'utf8'));
    
    console.log('\n🗄️  Checking Database Structure:');
    
    const requiredTables = ['users', 'families', 'payments', 'outward-payments', 'activities', 'emailReminders'];
    
    requiredTables.forEach(table => {
      if (dbData[table]) {
        console.log(`✅ ${table} - ${dbData[table].length} records`);
      } else {
        console.log(`❌ ${table} - Missing`);
        allFilesExist = false;
      }
    });
    
    // Check if users have correct structure
    if (dbData.users && dbData.users.length > 0) {
      const user = dbData.users[0];
      if (user.username && user.password && user.role) {
        console.log('✅ User structure - Valid');
      } else {
        console.log('❌ User structure - Invalid');
      }
    }
    
  } catch (error) {
    console.log('❌ db.json - Invalid JSON format');
    allFilesExist = false;
  }
}

console.log('\n🚀 Setup Instructions:');
console.log('1. Run: npm install');
console.log('2. Start JSON Server: npm run json-server');
console.log('3. Start Angular App: ng serve');
console.log('4. Open: http://localhost:4200');
console.log('5. Login with: admin/admin');

if (allFilesExist) {
  console.log('\n✅ Setup verification completed successfully!');
  console.log('All required files and dependencies are present.');
} else {
  console.log('\n❌ Setup verification failed!');
  console.log('Some required files or dependencies are missing.');
  console.log('Please check the errors above and fix them.');
}

console.log('\n📋 Default Login Credentials:');
console.log('Admin: admin/admin');
console.log('Maker: maker/maker123');
console.log('Checker: checker/checker123');