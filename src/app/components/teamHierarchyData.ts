// Hierarchical Team Data Structure
// SM can have: SM + TSM
// TSM can have: TSM + SR
// SR can have: P (Promoters)

const INDIAN_PROFILE_PICS = [
    "https://images.unsplash.com/photo-1649433658557-54cf58577c68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
    "https://images.unsplash.com/photo-1761627503582-53c6b973eead?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
    "https://images.unsplash.com/photo-1656221009909-4f202547cd94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
    "https://images.unsplash.com/photo-1659355894117-0ae6f8f28d0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
    "https://images.unsplash.com/photo-1741707041252-b5ee1ecfd155?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
    "https://images.unsplash.com/photo-1604808349890-31d983a43dc0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
    "https://images.unsplash.com/photo-1636700312896-6ed5091ae696?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
    "https://images.unsplash.com/photo-1672075270227-ddf5cb181a79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
    "https://images.unsplash.com/photo-1666431412686-6a8e8cbd3331?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
];

export interface TeamMember {
  id: string;
  name: string;
  role: 'Sales Manager' | 'Tertiary Sales Manager' | 'Sales Representative' | 'Promoter';
  isSelf?: boolean;
  image: string;
  leaderboardRank?: number; // Stable rank for consistency across app
  self: { target: number; achievement: number; percentage: string };
  team: { target: number; achievement: number; percentage: string };
  activities: {
    activeTime: string;
    totalActivities: number;
    activeUsers: string;
    totalCalls?: number;
    productiveCalls?: number;
  };
  kpiBreakdown?: {
    levelName: string;
    target: number;
    incentive: number;
    earned: number;
  }[];
  teamMembers?: TeamMember[]; // Children in hierarchy
  parentId?: string;
}

// Build hierarchy: 4 SM → mixed SM/TSM → mixed TSM/SR → P
export const buildTeamHierarchy = (): TeamMember[] => {
  let idCounter = 1;

  // Helper function to generate random stats
  const generateStats = (role: string, teamSize: number = 0) => {
    const baseTarget = role === 'Sales Manager' ? 600 : role === 'Tertiary Sales Manager' ? 520 : role === 'Sales Representative' ? 450 : 350;
    const target = baseTarget + Math.floor(Math.random() * 100);
    const achievementPercent = 0.7 + Math.random() * 0.35; // 70-105%
    const achievement = Math.floor(target * achievementPercent);
    const percentage = Math.round((achievement / target) * 100) + '%';

    // Team stats
    const teamTarget = teamSize > 0 ? target * teamSize * 1.5 : 0;
    const teamAchievement = teamSize > 0 ? Math.floor(teamTarget * achievementPercent) : 0;
    const teamPercentage = teamSize > 0 ? Math.round((teamAchievement / teamTarget) * 100) + '%' : '0%';

    // Activity stats
    const rand = Math.random();
    let activeTime: string;
    if (rand < 0.15) {
      activeTime = "Not Active Today";
    } else if (rand < 0.25) {
      const days = Math.floor(Math.random() * 4) + 2;
      activeTime = `${days} days ago`;
    } else {
      const startH = 9 + Math.floor(Math.random() * 2);
      const startM = Math.floor(Math.random() * 60).toString().padStart(2, '0');
      const endH = 5 + Math.floor(Math.random() * 3);
      const endM = Math.floor(Math.random() * 60).toString().padStart(2, '0');
      activeTime = `from ${startH}:${startM} to 0${endH}:${endM}`;
    }

    const totalActivities = role === 'Promoter' ? 20 + Math.floor(Math.random() * 15) : 35 + Math.floor(Math.random() * 20);
    // Initialize with placeholder - will be calculated after team is built
    const activeUsers = '0/0';

    // Generate realistic call data for demo
    const baseTotalCalls = role === 'Sales Manager' ? 45 
      : role === 'Tertiary Sales Manager' ? 38
      : role === 'Sales Representative' ? 32
      : 25; // Promoter
    
    const totalCalls = baseTotalCalls + Math.floor(Math.random() * 15);
    // Productive calls are typically 60-85% of total calls
    const productivePercent = 0.60 + Math.random() * 0.25;
    const productiveCalls = Math.floor(totalCalls * productivePercent);

    return {
      self: { target, achievement, percentage },
      team: { target: teamTarget, achievement: teamAchievement, percentage: teamPercentage },
      activities: { activeTime, totalActivities, activeUsers, totalCalls, productiveCalls }
    };
  };

  // Helper to calculate actual active users from team members
  const calculateActiveUsers = (teamMembers: TeamMember[]): string => {
    if (!teamMembers || teamMembers.length === 0) return '0/0';
    
    const totalUsers = teamMembers.length;
    const activeCount = teamMembers.filter(member => {
      const activeTime = member.activities?.activeTime || '';
      return activeTime !== 'Not Active Today' && !activeTime.includes('ago');
    }).length;
    
    return `${activeCount}/${totalUsers}`;
  };

  const getRandomName = () => {
    const firstNames = ["Aarav", "Vivaan", "Aditya", "Vihaan", "Arjun", "Sai", "Reyansh", "Ayan", "Krishna", "Ishaan", "Shaurya", "Atharva", "Neerav", "Simran", "Pooja", "Neha", "Ananya", "Diya", "Riya", "Kavya", "Meera", "Rohan", "Vikram", "Rahul", "Suresh", "Priya", "Sneha", "Amit", "Kiran", "Deepak"];
    const lastNames = ["Sharma", "Verma", "Gupta", "Malhotra", "Singh", "Patel", "Kumar", "Das", "Rao", "Jain", "Mehta", "Reddy", "Nair", "Iyer", "Mishra"];
    return `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`;
  };

  const getRandomImage = () => INDIAN_PROFILE_PICS[Math.floor(Math.random() * INDIAN_PROFILE_PICS.length)];

  // Create 4 Sales Managers
  const salesManagers: TeamMember[] = [];
  
  for (let smIndex = 0; smIndex < 4; smIndex++) {
    const smId = `sm-${idCounter++}`;
    
    // Each SM has: 2-3 other SMs + 4-5 TSMs (total 6-8 team members)
    const team: TeamMember[] = [];
    
    // Add 2-3 SMs
    const numOtherSMs = 2 + Math.floor(Math.random() * 2); // 2-3 SMs
    for (let i = 0; i < numOtherSMs; i++) {
      const subSmId = `sm-${idCounter++}`;
      
      // These SMs also have teams: 2-3 SMs + 3-4 TSMs
      const subSmTeam: TeamMember[] = [];
      
      // Add 1-2 SMs to sub-SM
      const numSubSMs = 1 + Math.floor(Math.random() * 2);
      for (let j = 0; j < numSubSMs; j++) {
        const subSubSmId = `sm-${idCounter++}`;
        const subSubSmTeam: TeamMember[] = [];
        
        // Add 2-3 TSMs to this SM
        const numSubSubTSMs = 2 + Math.floor(Math.random() * 2);
        for (let k = 0; k < numSubSubTSMs; k++) {
          const tsmId = `tsm-${idCounter++}`;
          const tsmTeam: TeamMember[] = [];
          
          // Each TSM has 2 TSMs + 8 SRs
          // Add 2 TSMs
          for (let l = 0; l < 2; l++) {
            const subTsmId = `tsm-${idCounter++}`;
            const subTsmTeam: TeamMember[] = [];
            
            // Each sub-TSM has 2 TSMs + 4-5 SRs
            const numSubSubTSMs2 = 1;
            for (let m = 0; m < numSubSubTSMs2; m++) {
              const subSubTsmId = `tsm-${idCounter++}`;
              const subSubTsmTeam: TeamMember[] = [];
              
              // Add 3-4 SRs
              const numSRsInSubSubTsm = 3 + Math.floor(Math.random() * 2);
              for (let n = 0; n < numSRsInSubSubTsm; n++) {
                const srId = `sr-${idCounter++}`;
                const hasPromoters = Math.random() > 0.4;
                const promoterTeam: TeamMember[] = [];
                
                if (hasPromoters) {
                  const numPromoters = 1 + Math.floor(Math.random() * 3); // 1-3 promoters
                  for (let p = 0; p < numPromoters; p++) {
                    const pId = `p-${idCounter++}`;
                    const pStats = generateStats('Promoter', 0);
                    promoterTeam.push({
                      id: pId,
                      name: getRandomName(),
                      role: 'Promoter',
                      image: getRandomImage(),
                      ...pStats,
                      parentId: srId
                    });
                  }
                }
                
                const srStats = generateStats('Sales Representative', promoterTeam.length);
                subSubTsmTeam.push({
                  id: srId,
                  name: getRandomName(),
                  role: 'Sales Representative',
                  image: getRandomImage(),
                  ...srStats,
                  teamMembers: promoterTeam.length > 0 ? promoterTeam : undefined,
                  parentId: subSubTsmId
                });
              }
              
              const subSubTsmStats = generateStats('Tertiary Sales Manager', subSubTsmTeam.length);
              subTsmTeam.push({
                id: subSubTsmId,
                name: getRandomName(),
                role: 'Tertiary Sales Manager',
                image: getRandomImage(),
                ...subSubTsmStats,
                teamMembers: subSubTsmTeam,
                parentId: subTsmId
              });
            }
            
            // Add 4-5 SRs to sub-TSM
            const numSRsInSubTsm = 4 + Math.floor(Math.random() * 2);
            for (let m = 0; m < numSRsInSubTsm; m++) {
              const srId = `sr-${idCounter++}`;
              const hasPromoters = Math.random() > 0.4;
              const promoterTeam: TeamMember[] = [];
              
              if (hasPromoters) {
                const numPromoters = 1 + Math.floor(Math.random() * 3);
                for (let p = 0; p < numPromoters; p++) {
                  const pId = `p-${idCounter++}`;
                  const pStats = generateStats('Promoter', 0);
                  promoterTeam.push({
                    id: pId,
                    name: getRandomName(),
                    role: 'Promoter',
                    image: getRandomImage(),
                    ...pStats,
                    parentId: srId
                  });
                }
              }
              
              const srStats = generateStats('Sales Representative', promoterTeam.length);
              subTsmTeam.push({
                id: srId,
                name: getRandomName(),
                role: 'Sales Representative',
                image: getRandomImage(),
                ...srStats,
                teamMembers: promoterTeam.length > 0 ? promoterTeam : undefined,
                parentId: subTsmId
              });
            }
            
            const subTsmStats = generateStats('Tertiary Sales Manager', subTsmTeam.length);
            tsmTeam.push({
              id: subTsmId,
              name: getRandomName(),
              role: 'Tertiary Sales Manager',
              image: getRandomImage(),
              ...subTsmStats,
              teamMembers: subTsmTeam,
              parentId: tsmId
            });
          }
          
          // Add 8 SRs to TSM
          for (let l = 0; l < 8; l++) {
            const srId = `sr-${idCounter++}`;
            const hasPromoters = Math.random() > 0.5;
            const promoterTeam: TeamMember[] = [];
            
            if (hasPromoters) {
              const numPromoters = 1 + Math.floor(Math.random() * 3);
              for (let m = 0; m < numPromoters; m++) {
                const pId = `p-${idCounter++}`;
                const pStats = generateStats('Promoter', 0);
                promoterTeam.push({
                  id: pId,
                  name: getRandomName(),
                  role: 'Promoter',
                  image: getRandomImage(),
                  ...pStats,
                  parentId: srId
                });
              }
            }
            
            const srStats = generateStats('Sales Representative', promoterTeam.length);
            tsmTeam.push({
              id: srId,
              name: getRandomName(),
              role: 'Sales Representative',
              image: getRandomImage(),
              ...srStats,
              teamMembers: promoterTeam.length > 0 ? promoterTeam : undefined,
              parentId: tsmId
            });
          }
          
          const tsmStats = generateStats('Tertiary Sales Manager', tsmTeam.length);
          subSubSmTeam.push({
            id: tsmId,
            name: getRandomName(),
            role: 'Tertiary Sales Manager',
            image: getRandomImage(),
            ...tsmStats,
            teamMembers: tsmTeam,
            parentId: subSubSmId
          });
        }
        
        const subSubSmStats = generateStats('Sales Manager', subSubSmTeam.length);
        subSmTeam.push({
          id: subSubSmId,
          name: getRandomName(),
          role: 'Sales Manager',
          image: getRandomImage(),
          ...subSubSmStats,
          teamMembers: subSubSmTeam,
          parentId: subSmId
        });
      }
      
      // Add 3-4 TSMs to sub-SM
      const numTSMsInSubSm = 3 + Math.floor(Math.random() * 2);
      for (let j = 0; j < numTSMsInSubSm; j++) {
        const tsmId = `tsm-${idCounter++}`;
        const tsmTeam: TeamMember[] = [];
        
        // Each TSM has 2 TSMs + 8 SRs
        // Add 2 TSMs
        for (let k = 0; k < 2; k++) {
          const subTsmId = `tsm-${idCounter++}`;
          const subTsmTeam: TeamMember[] = [];
          
          // Add 1 TSM
          const subSubTsmId = `tsm-${idCounter++}`;
          const subSubTsmTeam: TeamMember[] = [];
          
          // Add 4-5 SRs
          const numSRsInSubSubTsm = 4 + Math.floor(Math.random() * 2);
          for (let l = 0; l < numSRsInSubSubTsm; l++) {
            const srId = `sr-${idCounter++}`;
            const hasPromoters = Math.random() > 0.4;
            const promoterTeam: TeamMember[] = [];
            
            if (hasPromoters) {
              const numPromoters = 1 + Math.floor(Math.random() * 3);
              for (let m = 0; m < numPromoters; m++) {
                const pId = `p-${idCounter++}`;
                const pStats = generateStats('Promoter', 0);
                promoterTeam.push({
                  id: pId,
                  name: getRandomName(),
                  role: 'Promoter',
                  image: getRandomImage(),
                  ...pStats,
                  parentId: srId
                });
              }
            }
            
            const srStats = generateStats('Sales Representative', promoterTeam.length);
            subSubTsmTeam.push({
              id: srId,
              name: getRandomName(),
              role: 'Sales Representative',
              image: getRandomImage(),
              ...srStats,
              teamMembers: promoterTeam.length > 0 ? promoterTeam : undefined,
              parentId: subSubTsmId
            });
          }
          
          const subSubTsmStats = generateStats('Tertiary Sales Manager', subSubTsmTeam.length);
          subTsmTeam.push({
            id: subSubTsmId,
            name: getRandomName(),
            role: 'Tertiary Sales Manager',
            image: getRandomImage(),
            ...subSubTsmStats,
            teamMembers: subSubTsmTeam,
            parentId: subTsmId
          });
          
          // Add 4-5 SRs to sub-TSM
          const numSRsInSubTsm = 4 + Math.floor(Math.random() * 2);
          for (let l = 0; l < numSRsInSubTsm; l++) {
            const srId = `sr-${idCounter++}`;
            const hasPromoters = Math.random() > 0.4;
            const promoterTeam: TeamMember[] = [];
            
            if (hasPromoters) {
              const numPromoters = 1 + Math.floor(Math.random() * 3);
              for (let m = 0; m < numPromoters; m++) {
                const pId = `p-${idCounter++}`;
                const pStats = generateStats('Promoter', 0);
                promoterTeam.push({
                  id: pId,
                  name: getRandomName(),
                  role: 'Promoter',
                  image: getRandomImage(),
                  ...pStats,
                  parentId: srId
                });
              }
            }
            
            const srStats = generateStats('Sales Representative', promoterTeam.length);
            subTsmTeam.push({
              id: srId,
              name: getRandomName(),
              role: 'Sales Representative',
              image: getRandomImage(),
              ...srStats,
              teamMembers: promoterTeam.length > 0 ? promoterTeam : undefined,
              parentId: subTsmId
            });
          }
          
          const subTsmStats = generateStats('Tertiary Sales Manager', subTsmTeam.length);
          tsmTeam.push({
            id: subTsmId,
            name: getRandomName(),
            role: 'Tertiary Sales Manager',
            image: getRandomImage(),
            ...subTsmStats,
            teamMembers: subTsmTeam,
            parentId: tsmId
          });
        }
        
        // Add 8 SRs to TSM
        for (let k = 0; k < 8; k++) {
          const srId = `sr-${idCounter++}`;
          const hasPromoters = Math.random() > 0.5;
          const promoterTeam: TeamMember[] = [];
          
          if (hasPromoters) {
            const numPromoters = 1 + Math.floor(Math.random() * 3);
            for (let l = 0; l < numPromoters; l++) {
              const pId = `p-${idCounter++}`;
              const pStats = generateStats('Promoter', 0);
              promoterTeam.push({
                id: pId,
                name: getRandomName(),
                role: 'Promoter',
                image: getRandomImage(),
                ...pStats,
                parentId: srId
              });
            }
          }
          
          const srStats = generateStats('Sales Representative', promoterTeam.length);
          tsmTeam.push({
            id: srId,
            name: getRandomName(),
            role: 'Sales Representative',
            image: getRandomImage(),
            ...srStats,
            teamMembers: promoterTeam.length > 0 ? promoterTeam : undefined,
            parentId: tsmId
          });
        }
        
        const tsmStats = generateStats('Tertiary Sales Manager', tsmTeam.length);
        subSmTeam.push({
          id: tsmId,
          name: getRandomName(),
          role: 'Tertiary Sales Manager',
          image: getRandomImage(),
          ...tsmStats,
          teamMembers: tsmTeam,
          parentId: subSmId
        });
      }
      
      const subSmStats = generateStats('Sales Manager', subSmTeam.length);
      team.push({
        id: subSmId,
        name: getRandomName(),
        role: 'Sales Manager',
        image: getRandomImage(),
        ...subSmStats,
        teamMembers: subSmTeam,
        parentId: smId
      });
    }
    
    // Add 4-5 TSMs to main SM
    const numTSMs = 4 + Math.floor(Math.random() * 2); // 4-5 TSMs
    for (let tsmIndex = 0; tsmIndex < numTSMs; tsmIndex++) {
      const tsmId = `tsm-${idCounter++}`;
      
      // Each TSM has: 2 TSMs + 8 SRs
      const tsmTeam: TeamMember[] = [];
      
      // Add 2 TSMs
      for (let i = 0; i < 2; i++) {
        const subTsmId = `tsm-${idCounter++}`;
        const subTsmTeam: TeamMember[] = [];
        
        // Add 1-2 TSMs to sub-TSM
        const numSubSubTSMs = 1 + Math.floor(Math.random() * 2);
        for (let j = 0; j < numSubSubTSMs; j++) {
          const subSubTsmId = `tsm-${idCounter++}`;
          const subSubTsmTeam: TeamMember[] = [];
          
          // Add 4-5 SRs
          const numSRsInSubSubTsm = 4 + Math.floor(Math.random() * 2);
          for (let k = 0; k < numSRsInSubSubTsm; k++) {
            const srId = `sr-${idCounter++}`;
            const hasPromoters = Math.random() > 0.4;
            const promoterTeam: TeamMember[] = [];
            
            if (hasPromoters) {
              const numPromoters = 1 + Math.floor(Math.random() * 3);
              for (let l = 0; l < numPromoters; l++) {
                const pId = `p-${idCounter++}`;
                const pStats = generateStats('Promoter', 0);
                promoterTeam.push({
                  id: pId,
                  name: getRandomName(),
                  role: 'Promoter',
                  image: getRandomImage(),
                  ...pStats,
                  parentId: srId
                });
              }
            }
            
            const srStats = generateStats('Sales Representative', promoterTeam.length);
            subSubTsmTeam.push({
              id: srId,
              name: getRandomName(),
              role: 'Sales Representative',
              image: getRandomImage(),
              ...srStats,
              teamMembers: promoterTeam.length > 0 ? promoterTeam : undefined,
              parentId: subSubTsmId
            });
          }
          
          const subSubTsmStats = generateStats('Tertiary Sales Manager', subSubTsmTeam.length);
          subTsmTeam.push({
            id: subSubTsmId,
            name: getRandomName(),
            role: 'Tertiary Sales Manager',
            image: getRandomImage(),
            ...subSubTsmStats,
            teamMembers: subSubTsmTeam,
            parentId: subTsmId
          });
        }
        
        // Add 4-5 SRs to sub-TSM
        const numSRsInSubTsm = 4 + Math.floor(Math.random() * 2);
        for (let j = 0; j < numSRsInSubTsm; j++) {
          const srId = `sr-${idCounter++}`;
          const hasPromoters = Math.random() > 0.4;
          const promoterTeam: TeamMember[] = [];
          
          if (hasPromoters) {
            const numPromoters = 1 + Math.floor(Math.random() * 3);
            for (let k = 0; k < numPromoters; k++) {
              const pId = `p-${idCounter++}`;
              const pStats = generateStats('Promoter', 0);
              promoterTeam.push({
                id: pId,
                name: getRandomName(),
                role: 'Promoter',
                image: getRandomImage(),
                ...pStats,
                parentId: srId
              });
            }
          }
          
          const srStats = generateStats('Sales Representative', promoterTeam.length);
          subTsmTeam.push({
            id: srId,
            name: getRandomName(),
            role: 'Sales Representative',
            image: getRandomImage(),
            ...srStats,
            teamMembers: promoterTeam.length > 0 ? promoterTeam : undefined,
            parentId: subTsmId
          });
        }
        
        const subTsmStats = generateStats('Tertiary Sales Manager', subTsmTeam.length);
        tsmTeam.push({
          id: subTsmId,
          name: getRandomName(),
          role: 'Tertiary Sales Manager',
          image: getRandomImage(),
          ...subTsmStats,
          teamMembers: subTsmTeam,
          parentId: tsmId
        });
      }
      
      // Add 8 SRs
      for (let srIndex = 0; srIndex < 8; srIndex++) {
        const srId = `sr-${idCounter++}`;
        const hasPromoters = Math.random() > 0.5;
        const promoterTeam: TeamMember[] = [];
        
        if (hasPromoters) {
          const numPromoters = 1 + Math.floor(Math.random() * 3);
          for (let pIndex = 0; pIndex < numPromoters; pIndex++) {
            const pId = `p-${idCounter++}`;
            const pStats = generateStats('Promoter', 0);
            promoterTeam.push({
              id: pId,
              name: getRandomName(),
              role: 'Promoter',
              image: getRandomImage(),
              ...pStats,
              parentId: srId
            });
          }
        }
        
        const srStats = generateStats('Sales Representative', promoterTeam.length);
        tsmTeam.push({
          id: srId,
          name: getRandomName(),
          role: 'Sales Representative',
          image: getRandomImage(),
          ...srStats,
          teamMembers: promoterTeam.length > 0 ? promoterTeam : undefined,
          parentId: tsmId
        });
      }
      
      const tsmStats = generateStats('Tertiary Sales Manager', tsmTeam.length);
      team.push({
        id: tsmId,
        name: getRandomName(),
        role: 'Tertiary Sales Manager',
        image: getRandomImage(),
        ...tsmStats,
        teamMembers: tsmTeam,
        parentId: smId
      });
    }
    
    const smStats = generateStats('Sales Manager', team.length);
    salesManagers.push({
      id: smId,
      name: smIndex === 0 ? "Kaushal Sharma" : getRandomName(),
      role: 'Sales Manager',
      isSelf: smIndex === 0,
      image: smIndex === 0 ? INDIAN_PROFILE_PICS[0] : getRandomImage(),
      ...smStats,
      teamMembers: team
    });
  }

  // Calculate active users for all teams recursively, bottom-up
  const calculateActiveUsersForTeam = (team: TeamMember[]) => {
    for (const member of team) {
      if (member.teamMembers && member.teamMembers.length > 0) {
        // First calculate for children
        calculateActiveUsersForTeam(member.teamMembers);
        // Then update this member's activeUsers based on their team
        member.activities.activeUsers = calculateActiveUsers(member.teamMembers);
      }
    }
  };

  // Update all sales managers and their teams
  for (const sm of salesManagers) {
    if (sm.teamMembers) {
      calculateActiveUsersForTeam(sm.teamMembers);
      sm.activities.activeUsers = calculateActiveUsers(sm.teamMembers);
    }
  }

  // Calculate stable leaderboard ranks based on achievement percentage
  // Collect all members in a flat list
  const allMembers: TeamMember[] = [];
  const collectAllMembers = (members: TeamMember[]) => {
    for (const member of members) {
      allMembers.push(member);
      if (member.teamMembers) {
        collectAllMembers(member.teamMembers);
      }
    }
  };
  collectAllMembers(salesManagers);

  // Sort by achievement percentage (descending)
  allMembers.sort((a, b) => {
    const percentA = parseInt(a.self.percentage);
    const percentB = parseInt(b.self.percentage);
    return percentB - percentA; // Higher percentage = better rank
  });

  // Assign ranks
  allMembers.forEach((member, index) => {
    member.leaderboardRank = index + 1;
  });

  return salesManagers;
};

// Helper function to get team members by ID
export const getTeamMembersById = (teamData: TeamMember[], memberId: string): TeamMember[] => {
  for (const member of teamData) {
    if (member.id === memberId) {
      return member.teamMembers || [];
    }
    if (member.teamMembers) {
      const found = getTeamMembersById(member.teamMembers, memberId);
      if (found.length > 0) return found;
    }
  }
  return [];
};

// Helper function to find a member by ID
export const findMemberById = (teamData: TeamMember[], memberId: string): TeamMember | null => {
  for (const member of teamData) {
    if (member.id === memberId) {
      return member;
    }
    if (member.teamMembers) {
      const found = findMemberById(member.teamMembers, memberId);
      if (found) return found;
    }
  }
  return null;
};