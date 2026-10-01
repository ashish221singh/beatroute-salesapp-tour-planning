const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'app', 'components', 'GoalTrackingIncentives.tsx');

console.log('Reading file:', filePath);

// Read file
const content = fs.readFileSync(filePath, 'utf8');
const lines = content.split('\n');

console.log(`Total lines: ${lines.length}`);
console.log(`Line 1658: "${lines[1657]}"`);
console.log(`Line 1659: "${lines[1658]}"`);
console.log(`Line 1660: "${lines[1659]}"`);
console.log(`Line 1661: "${lines[1660]}"`);

// We need to add a closing `)` after line 1659 (</motion.div>)
// The structure should be:
// Line 1658: )}
// Line 1659: </motion.div>
// NEW LINE: )
// Line 1660: </AnimatePresence>
// Line 1661: )}

// Check the current state
if (lines[1657] && lines[1657].includes(')}') && 
    lines[1658] && lines[1658].includes('</motion.div>') &&
    lines[1659] && lines[1659].includes('</AnimatePresence>')) {
    
    console.log('Found the problematic structure! Adding missing closing parenthesis...');
    
    // Insert a new line with ')' after line 1659 (index 1658)
    lines.splice(1659, 0, '           )');
    
    // Write back
    const fixedContent = lines.join('\n');
    fs.writeFileSync(filePath, fixedContent, 'utf8');
    
    console.log('✅ Fixed! Added closing parenthesis after </motion.div>');
    console.log(`New total lines: ${lines.length}`);
} else {
    console.log('❌ Structure does not match expected pattern.');
    console.log('Showing lines 1656-1662:');
    for (let i = 1655; i <= 1661; i++) {
        console.log(`Line ${i + 1}: "${lines[i]}"`);
    }
}
