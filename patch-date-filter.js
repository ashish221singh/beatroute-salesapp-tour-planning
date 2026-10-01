const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src/app/components/GoalTrackingIncentives.tsx');
let content = fs.readFileSync(filePath, 'utf8');

// Find and replace the date filter conditional
// We need to change line 1123 from:   ) : (
// To:   ) : activeTab === 'Activities' ? (
// And then add the Performance section with all options after the Activities section

const oldPattern = `                                       </>
                                   ) : (
                                       <>
                                          <button 
                                              onClick={() => handlePresetDate('Today')}
                                              className={\`w-full text-left px-2.5 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap \${currentFilters.dateLabel === 'Today' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}
                                          >
                                              Today
                                          </button>
                                           <button 
                                               onClick={() => handlePresetDate('Yesterday')}
                                               className={\`w-full text-left px-2.5 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap \${currentFilters.dateLabel === 'Yesterday' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}
                                           >
                                               Yesterday
                                           </button>

                                       </>
                                   )}`;

const newPattern = `                                       </>
                                   ) : activeTab === 'Activities' ? (
                                       <>
                                          <button 
                                              onClick={() => handlePresetDate('Today')}
                                              className={\`w-full text-left px-2.5 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap \${currentFilters.dateLabel === 'Today' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}
                                          >
                                              Today
                                          </button>
                                           <button 
                                               onClick={() => handlePresetDate('Yesterday')}
                                               className={\`w-full text-left px-2.5 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap \${currentFilters.dateLabel === 'Yesterday' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}
                                           >
                                               Yesterday
                                           </button>

                                       </>
                                   ) : (
                                       <>
                                          <button 
                                              onClick={() => handlePresetDate('Today')}
                                              className={\`w-full text-left px-2.5 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap \${currentFilters.dateLabel === 'Today' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}
                                          >
                                              Today
                                          </button>
                                           <button 
                                               onClick={() => handlePresetDate('Yesterday')}
                                               className={\`w-full text-left px-2.5 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap \${currentFilters.dateLabel === 'Yesterday' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}
                                           >
                                               Yesterday
                                           </button>
                                          <button 
                                              onClick={() => handlePresetDate('Last 7 Days')}
                                              className={\`w-full text-left px-2.5 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap \${currentFilters.dateLabel === 'Last 7 Days' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}
                                          >
                                              Last 7 Days
                                          </button>
                                          <button 
                                              onClick={() => handlePresetDate('This Month')}
                                              className={\`w-full text-left px-2.5 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap \${currentFilters.dateLabel === 'This Month' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}
                                          >
                                              This Month
                                          </button>
                                           <button 
                                              onClick={() => { setIsDateDropdownOpen(false); setIsCustomDateModalOpen(true); }}
                                              className={\`w-full text-left px-2.5 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap \${!['Today', 'Yesterday', 'Last 7 Days', 'This Month'].includes(currentFilters.dateLabel) ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}
                                          >
                                              Custom Range
                                          </button>

                                       </>
                                   )}`;

if (content.includes(oldPattern)) {
    content = content.replace(oldPattern, newPattern);
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('✓ Successfully updated the date filter!');
} else {
    console.log('✗ Pattern not found. The file may have already been updated or the format is different.');
    console.log('Searching for simpler pattern...');
    
    // Try a simpler replacement by just finding the line number content
    const lines = content.split('\n');
    if (lines[1122] && lines[1122].includes(') : (')) {
        lines[1122] = lines[1122].replace(') : (', ') : activeTab === \'Activities\' ? (');
        
        // Now find the closing )} and insert the Performance section before it
        // Line 1138 should have the closing </>
        // Line 1139 should have the closing )}
        // We need to insert the Performance section between 1138 and 1139
        const performanceSection = `                                   ) : (
                                       <>
                                          <button 
                                              onClick={() => handlePresetDate('Today')}
                                              className={\`w-full text-left px-2.5 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap \${currentFilters.dateLabel === 'Today' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}
                                          >
                                              Today
                                          </button>
                                           <button 
                                               onClick={() => handlePresetDate('Yesterday')}
                                               className={\`w-full text-left px-2.5 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap \${currentFilters.dateLabel === 'Yesterday' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}
                                           >
                                               Yesterday
                                           </button>
                                          <button 
                                              onClick={() => handlePresetDate('Last 7 Days')}
                                              className={\`w-full text-left px-2.5 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap \${currentFilters.dateLabel === 'Last 7 Days' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}
                                          >
                                              Last 7 Days
                                          </button>
                                          <button 
                                              onClick={() => handlePresetDate('This Month')}
                                              className={\`w-full text-left px-2.5 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap \${currentFilters.dateLabel === 'This Month' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}
                                          >
                                              This Month
                                          </button>
                                           <button 
                                              onClick={() => { setIsDateDropdownOpen(false); setIsCustomDateModalOpen(true); }}
                                              className={\`w-full text-left px-2.5 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap \${!['Today', 'Yesterday', 'Last 7 Days', 'This Month'].includes(currentFilters.dateLabel) ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}\`}
                                          >
                                              Custom Range
                                          </button>

                                       </>`;
        
        // Insert the performance section after line 1137 (index 1137)
        lines.splice(1138, 0, performanceSection);
        
        content = lines.join('\n');
        fs.writeFileSync(filePath, content, 'utf8');
        console.log('✓ Successfully updated the date filter using line-based approach!');
    } else {
        console.log('✗ Could not find the expected pattern at line 1123');
    }
}
