
const generateSeedData = () => {
  const activities: any[] = [];
  const today = new Date();
  
  // Generate activities for the last 10 days
  for (let i = 0; i < 10; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    
    activities.push({
      id: `${i}`,
      timestamp: date.toISOString()
    });
  }
  return activities;
};

const filterActivities = (activities: any[], fromStr: string, toStr: string) => {
    const fromDate = new Date(fromStr);
    const toDate = new Date(toStr);
    fromDate.setHours(0, 0, 0, 0);
    toDate.setHours(23, 59, 59, 999);
    
    return activities.filter((a: any) => {
      const activityDate = new Date(a.timestamp);
      return activityDate >= fromDate && activityDate <= toDate;
    });
}

const activities = generateSeedData();
const today = new Date();
const from = new Date(today);
from.setDate(today.getDate() - 7);
const to = new Date(today);

console.log("From:", from.toISOString());
console.log("To:", to.toISOString());

const filtered = filterActivities(activities, from.toISOString(), to.toISOString());

console.log("Total activities:", activities.length);
console.log("Filtered activities:", filtered.length);
filtered.forEach(a => console.log(a.timestamp));
