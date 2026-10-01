const fs = require('fs');

const filePath = './src/app/components/GoalTrackingIncentives.tsx';
let content = fs.readFileSync(filePath, 'utf8');

// Replace all instances of the button className that has text-[12px]
// Remove text-[12px] from className and add inline style

const buttonPatterns = [
  // Incentives tab buttons
  {
    old: `className={\`w-full text-left px-3 py-2 text-[12px] hover:bg-gray-50 whitespace-nowrap \${currentFilters.dateLabel === 'This Month' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}`,
    new: `className={\`w-full text-left px-3 py-2 hover:bg-gray-50 whitespace-nowrap \${currentFilters.dateLabel === 'This Month' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}\n                                              style={{ fontSize: '12px', fontWeight: currentFilters.dateLabel === 'This Month' ? '500' : '400' }}`
  },
  {
    old: `className={\`w-full text-left px-3 py-2 text-[12px] hover:bg-gray-50 whitespace-nowrap \${currentFilters.dateLabel === 'Last Month' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}`,
    new: `className={\`w-full text-left px-3 py-2 hover:bg-gray-50 whitespace-nowrap \${currentFilters.dateLabel === 'Last Month' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}\n                                              style={{ fontSize: '12px', fontWeight: currentFilters.dateLabel === 'Last Month' ? '500' : '400' }}`
  },
  {
    old: `className={\`w-full text-left px-3 py-2 text-[12px] hover:bg-gray-50 whitespace-nowrap \${!['This Month', 'Last Month'].includes(currentFilters.dateLabel) ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}`,
    new: `className={\`w-full text-left px-3 py-2 hover:bg-gray-50 whitespace-nowrap \${!['This Month', 'Last Month'].includes(currentFilters.dateLabel) ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}\n                                              style={{ fontSize: '12px', fontWeight: !['This Month', 'Last Month'].includes(currentFilters.dateLabel) ? '500' : '400' }}`
  },
  // Other tabs buttons
  {
    old: `className={\`w-full text-left px-3 py-2 text-[12px] hover:bg-gray-50 whitespace-nowrap \${currentFilters.dateLabel === 'Today' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}`,
    new: `className={\`w-full text-left px-3 py-2 hover:bg-gray-50 whitespace-nowrap \${currentFilters.dateLabel === 'Today' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}\n                                              style={{ fontSize: '12px', fontWeight: currentFilters.dateLabel === 'Today' ? '500' : '400' }}`
  },
  {
    old: `className={\`w-full text-left px-3 py-2 text-[12px] hover:bg-gray-50 whitespace-nowrap \${currentFilters.dateLabel === 'Yesterday' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}`,
    new: `className={\`w-full text-left px-3 py-2 hover:bg-gray-50 whitespace-nowrap \${currentFilters.dateLabel === 'Yesterday' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}\n                                               style={{ fontSize: '12px', fontWeight: currentFilters.dateLabel === 'Yesterday' ? '500' : '400' }}`
  },
  {
    old: `className={\`w-full text-left px-3 py-2 text-[12px] hover:bg-gray-50 whitespace-nowrap \${currentFilters.dateLabel === 'Last 7 Days' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}`,
    new: `className={\`w-full text-left px-3 py-2 hover:bg-gray-50 whitespace-nowrap \${currentFilters.dateLabel === 'Last 7 Days' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}\n                                               style={{ fontSize: '12px', fontWeight: currentFilters.dateLabel === 'Last 7 Days' ? '500' : '400' }}`
  },
  {
    old: `className={\`w-full text-left px-3 py-2 text-[12px] hover:bg-gray-50 whitespace-nowrap \${!['Today', 'Yesterday', 'Last 7 Days', 'This Month'].includes(currentFilters.dateLabel) ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}`,
    new: `className={\`w-full text-left px-3 py-2 hover:bg-gray-50 whitespace-nowrap \${!['Today', 'Yesterday', 'Last 7 Days', 'This Month'].includes(currentFilters.dateLabel) ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}\n                                               style={{ fontSize: '12px', fontWeight: !['Today', 'Yesterday', 'Last 7 Days', 'This Month'].includes(currentFilters.dateLabel) ? '500' : '400' }}`
  }
];

// Skip the first one as it already has the style
for (let i = 1; i < buttonPatterns.length; i++) {
  const pattern = buttonPatterns[i];
  content = content.replace(pattern.old, pattern.new);
}

fs.writeFileSync(filePath, content, 'utf8');
console.log('Fixed dropdown buttons!');
