const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'app', 'components', 'GoalTrackingIncentives.tsx');

console.log('Reading file:', filePath);

// Read file
const content = fs.readFileSync(filePath, 'utf8');
const lines = content.split('\n');

console.log(`Total lines: ${lines.length}`);
console.log(`Line 1658 before: "${lines[1657]}"`);

// Check if line 1658 (index 1657) contains the problematic fragment
if (lines[1657] && lines[1657].trim() === '</>') {
    console.log('Found problematic line! Removing it...');
    // Remove line 1658
    lines.splice(1657, 1);
    
    // Write back
    const fixedContent = lines.join('\n');
    fs.writeFileSync(filePath, fixedContent, 'utf8');
    
    console.log('✅ Fixed! Line 1658 has been removed.');
    console.log(`New total lines: ${lines.length}`);
} else {
    console.log('❌ Line 1658 does not contain "</>". Current content:', lines[1657]);
    console.log('Checking nearby lines:');
    for (let i = 1655; i <= 1660; i++) {
        console.log(`Line ${i + 1}: "${lines[i]}"`);
    }
}
