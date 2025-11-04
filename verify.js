#!/usr/bin/env node

/**
 * Project Verification Script
 * Checks if the project is properly configured and ready to run
 */

const fs = require('fs');
const path = require('path');

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

function log(message, color = colors.reset) {
  console.log(`${color}${message}${colors.reset}`);
}

function checkFile(filePath, description) {
  const exists = fs.existsSync(filePath);
  if (exists) {
    log(`✅ ${description}`, colors.green);
    return true;
  } else {
    log(`❌ ${description} - NOT FOUND`, colors.red);
    return false;
  }
}

function checkEnvFile(filePath, requiredVars) {
  if (!fs.existsSync(filePath)) {
    log(`❌ ${filePath} not found`, colors.red);
    return false;
  }

  const content = fs.readFileSync(filePath, 'utf8');
  let allPresent = true;

  requiredVars.forEach(varName => {
    if (content.includes(`${varName}=`) && !content.includes(`${varName}=your_`) && !content.includes(`${varName}=...`)) {
      log(`  ✅ ${varName} is configured`, colors.green);
    } else {
      log(`  ⚠️  ${varName} needs configuration`, colors.yellow);
      allPresent = false;
    }
  });

  return allPresent;
}

function checkNodeModules(dir) {
  const nodeModulesPath = path.join(dir, 'node_modules');
  const exists = fs.existsSync(nodeModulesPath);
  
  if (exists) {
    const items = fs.readdirSync(nodeModulesPath);
    if (items.length > 10) {
      log(`✅ Dependencies installed in ${dir}`, colors.green);
      return true;
    }
  }
  
  log(`❌ Dependencies not installed in ${dir}`, colors.red);
  return false;
}

async function main() {
  log('\n🔍 Project Verification Starting...\n', colors.cyan);

  let score = 0;
  let total = 0;

  // Check project structure
  log('📁 Checking Project Structure:', colors.blue);
  total++;
  if (checkFile('package.json', 'Frontend package.json')) score++;
  total++;
  if (checkFile('server/package.json', 'Backend package.json')) score++;
  total++;
  if (checkFile('src/main.tsx', 'Main entry point')) score++;
  total++;
  if (checkFile('src/App.tsx', 'App component')) score++;
  total++;
  if (checkFile('server/index.js', 'Backend server')) score++;
  total++;
  if (checkFile('.gitignore', '.gitignore file')) score++;

  // Check configuration files
  log('\n⚙️  Checking Configuration Files:', colors.blue);
  total++;
  if (checkFile('vite.config.ts', 'Vite config')) score++;
  total++;
  if (checkFile('tailwind.config.cjs', 'Tailwind config')) score++;
  total++;
  if (checkFile('tsconfig.json', 'TypeScript config')) score++;

  // Check environment files
  log('\n🔐 Checking Environment Variables:', colors.blue);
  total++;
  if (checkFile('.env', 'Frontend .env file')) {
    score++;
    log('  Checking Firebase configuration:', colors.cyan);
    checkEnvFile('.env', [
      'VITE_FIREBASE_API_KEY',
      'VITE_FIREBASE_AUTH_DOMAIN',
      'VITE_FIREBASE_PROJECT_ID',
      'VITE_FIREBASE_STORAGE_BUCKET',
      'VITE_FIREBASE_MESSAGING_SENDER_ID',
      'VITE_FIREBASE_APP_ID'
    ]);
  }

  total++;
  if (checkFile('server/.env', 'Backend .env file')) {
    score++;
    log('  Checking backend configuration:', colors.cyan);
    checkEnvFile('server/.env', [
      'PORT',
      'FRONTEND_URL',
      'MONGODB_URI'
    ]);
  }

  // Check dependencies
  log('\n📦 Checking Dependencies:', colors.blue);
  total++;
  if (checkNodeModules('.')) score++;
  total++;
  if (checkNodeModules('./server')) score++;

  // Check documentation
  log('\n📚 Checking Documentation:', colors.blue);
  total++;
  if (checkFile('README.md', 'README.md')) score++;
  total++;
  if (checkFile('GITHUB_READY.md', 'GitHub checklist')) score++;

  // Check source files
  log('\n🎨 Checking Source Files:', colors.blue);
  total++;
  if (checkFile('src/firebase.ts', 'Firebase configuration')) score++;
  total++;
  if (checkFile('src/components/ErrorBoundary.tsx', 'Error boundary')) score++;
  total++;
  if (checkFile('src/features/Dashboard.tsx', 'Dashboard component')) score++;

  // Summary
  log('\n' + '='.repeat(50), colors.cyan);
  const percentage = Math.round((score / total) * 100);
  
  if (percentage === 100) {
    log(`\n🎉 Perfect! ${score}/${total} checks passed (${percentage}%)`, colors.green);
    log('\n✅ Your project is ready to run!', colors.green);
    log('\nNext steps:', colors.cyan);
    log('  1. Make sure MongoDB is running (or use MongoDB Atlas)', colors.reset);
    log('  2. Run: npm run dev:all', colors.reset);
    log('  3. Open: http://localhost:5173', colors.reset);
  } else if (percentage >= 80) {
    log(`\n✅ Good! ${score}/${total} checks passed (${percentage}%)`, colors.green);
    log('\n⚠️  Some optional items need attention.', colors.yellow);
    log('The project should still work, but review the warnings above.', colors.reset);
  } else if (percentage >= 60) {
    log(`\n⚠️  ${score}/${total} checks passed (${percentage}%)`, colors.yellow);
    log('\n❗ Some important items are missing.', colors.yellow);
    log('Please fix the issues marked with ❌ above.', colors.reset);
  } else {
    log(`\n❌ ${score}/${total} checks passed (${percentage}%)`, colors.red);
    log('\n❗ Critical issues found!', colors.red);
    log('Please fix the issues marked with ❌ above before running.', colors.reset);
  }

  log('\n' + '='.repeat(50), colors.cyan);
  log('\nFor detailed setup instructions, see README.md', colors.cyan);
  log('For GitHub deployment, see GITHUB_READY.md\n', colors.cyan);
}

main().catch(err => {
  log(`\n❌ Verification failed: ${err.message}`, colors.red);
  process.exit(1);
});
