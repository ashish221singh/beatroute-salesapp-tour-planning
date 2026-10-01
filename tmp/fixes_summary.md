# Fixes Applied to GoalTrackingIncentives.tsx

## Completed Fixes:

1. ✅ **Inactive Users Drawer - Button Updated**
   - Changed button from primary blue to secondary outline style
   - Changed button text from "Close" to "Got It"
   - Updated styling: variant="outline" with border-[#0095da] color

2. ✅ **Inactive Users Drawer - Practical Data**
   - Replaced random user generation with actual filtered team data
   - Now filters `filteredTeamData` to show only users with "Not Active Today" or "X days ago" status
   - Shows empty state with checkmark when all users are active
   - Uses consistent user card design matching activities list

3. ✅ **User Card Design Consistency**
   - Same avatar size (50x50)
   - Same text styles and spacing
   - Shows: image, name, role, and active time
   - Active time displayed in red (#EB5757) for inactive users

## Remaining Fix Needed:

4. ⚠️ **Active User Count Bug** (Line 1600 in GoalTrackingIncentives.tsx)
   
   **Problem:** The active user count changes while scrolling because it uses `Math.random()` which recalculates on every render.
   
   **Current Code (Line 1600):**
   ```typescript
   const adjustedPresent = actMultiplier > 1 ? Math.min(total, present + Math.floor(Math.random() * (total - present + 1))) : present;
   ```
   
   **Should be replaced with:**
   ```typescript
   const userIdHash = typeof user.id === 'string' ? user.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) : user.id;
   const adjustmentFactor = actMultiplier > 1 ? Math.floor((userIdHash % (total - present + 1))) : 0;
   const adjustedPresent = actMultiplier > 1 ? Math.min(total, present + adjustmentFactor) : present;
   ```
   
   This creates a deterministic calculation based on the user ID, ensuring the value stays stable during scrolling.

## How the Solution Works:

The inactive users drawer now:
- Opens when clicking "Show Inactive" button
- Filters actual team members who are inactive
- Shows practical data based on current date filter (Today = all users active, Last 7 days = some inactive)
- Displays consistent user cards matching the activities list
- Has a secondary "Got It" button for dismissal
