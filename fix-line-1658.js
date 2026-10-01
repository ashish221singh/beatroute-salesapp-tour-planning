const fs = require('fs');

// Read the file
const filePath = './src/app/components/GoalTrackingIncentives.tsx';
const content = fs.readFileSync(filePath, 'utf8');

// Split into lines
const lines = content.split('\n');

// Remove line 1658 (index 1657, since arrays are 0-based)
lines.splice(1657, 1);

// Join back together
const fixedContent = lines.join('\n');

// Write back
fs.writeFileSync(filePath, fixedContent, 'utf8');

console.log('Fixed! Removed line 1658');
