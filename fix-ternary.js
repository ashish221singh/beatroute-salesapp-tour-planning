const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'app', 'components', 'GoalTrackingIncentives.tsx');

console.log('Reading file:', filePath);

// Read file
const content = fs.readFileSync(filePath, 'utf8');
const lines = content.split('\n');

console.log(`Total lines: ${lines.length}`);
console.log('Current lines 1656-1662:');
for (let i = 1655; i <= 1661; i++) {
    console.log(`  ${i + 1}: ${lines[i]}`);
}

// We need to replace line 1659 content
// Current: "               </motion.div>"
// Should add ")}": after it

const line1659Index = 1658; // 0-based index for line 1659

if (lines[line1659Index] && lines[line1659Index].includes('</motion.div>')) {
    console.log('\n✓ Found </motion.div> on line 1659');
    
    // Insert "              )}" after line 1659
    lines.splice(line1659Index + 1, 0, '              )}');
    
    // Write back
    const fixedContent = lines.join('\n');
    fs.writeFileSync(filePath, fixedContent, 'utf8');
    
    console.log('✅ Fixed! Added "              )}" after line 1659');
    console.log('\nNew structure (lines 1656-1663):');
    for (let i = 1655; i <= 1662; i++) {
        console.log(`  ${i + 1}: ${lines[i]}`);
    }
} else {
    console.log('\n❌ Could not find </motion.div> on line 1659');
}
