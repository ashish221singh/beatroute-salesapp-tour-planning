const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'app', 'components', 'GoalTrackingIncentives.tsx');

console.log('Reading file:', filePath);

// Read file
const content = fs.readFileSync(filePath, 'utf8');
const lines = content.split('\n');

console.log(`Total lines: ${lines.length}`);
console.log(`Line 1657: "${lines[1656]}"`);
console.log(`Line 1658: "${lines[1657]}"`);
console.log(`Line 1659: "${lines[1658]}"`);
console.log(`Line 1660: "${lines[1659]}"`);

// Check if line 1658 is the duplicate closing brace
if (lines[1657] && lines[1657].trim() === ')}' && lines[1656] && lines[1656].trim() === ')}') {
    console.log('\n✓ Found duplicate closing braces on lines 1657 and 1658');
    console.log('Removing line 1658...');
    
    // Remove line 1658 (index 1657)
    lines.splice(1657, 1);
    
    // Write back
    const fixedContent = lines.join('\n');
    fs.writeFileSync(filePath, fixedContent, 'utf8');
    
    console.log('✅ Fixed! Removed duplicate closing brace from line 1658');
    console.log(`New total lines: ${lines.length}`);
    console.log('\nNew structure (lines 1656-1662):');
    for (let i = 1655; i <= 1661; i++) {
        console.log(`  ${i + 1}: ${lines[i]}`);
    }
} else {
    console.log('\n❌ Lines 1657-1658 do not match expected pattern');
}
