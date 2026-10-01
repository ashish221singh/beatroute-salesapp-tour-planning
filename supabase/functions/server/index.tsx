import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-de3e68cb/health", (c) => {
  return c.json({ status: "ok" });
});

// Seed data if not exists
const generateSeedData = () => {
  const activities: any[] = [];
  const today = new Date();
  
  const customerBase = [
    { name: 'Jai Mata Di General Store', type: 'General Store', subtype: 'General Store', class: 'Class A', chain: 'Local', route: 'Route 1 (North)', img: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=200" },
    { name: 'Apollo Pharmacy', type: 'Pharmacy', subtype: 'Pharmacy', class: 'Class A', chain: 'Apollo', route: 'Route 2 (South)', img: "https://images.unsplash.com/photo-1631549916768-4119b2d3f921?w=200" },
    { name: 'Aggarwal Sweets & Bakers', type: 'Bakery', subtype: 'Bakery', class: 'Class B', chain: 'Local', route: 'Route 2 (South)', img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200" },
    { name: 'Reliance Fresh', type: 'Supermarket', subtype: 'Supermarket', class: 'Class A', chain: 'Reliance', route: 'Route 1 (North)', img: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=200" },
    { name: 'Gupta Distributors', type: 'Wholesaler', subtype: 'Wholesaler', class: 'Class B', chain: 'Local', route: 'Route 3 (East)', img: "https://images.unsplash.com/photo-1604719312566-b7cb83c4754a?w=200" },
    { name: 'MedPlus Chemist', type: 'Pharmacy', subtype: 'Chemist', class: 'Class A', chain: 'MedPlus', route: 'Route 3 (East)', img: "https://images.unsplash.com/photo-1587854692152-cbe660dbbb88?w=200" },
    { name: 'Kishore Provision Store', type: 'General Store', subtype: 'General Store', class: 'Class C', chain: 'Local', route: 'Route 1 (North)', img: "https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=200" },
    { name: 'HealthKart', type: 'Pharmacy', subtype: 'Chemist', class: 'Class B', chain: 'Local', route: 'Route 2 (South)', img: "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?w=200" }
  ];

  // Generate activities for the last 10 days to ensure filters always work
  for (let i = 0; i < 10; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    
    // Pick 4-6 random customers per day
    const dailyCount = 4 + Math.floor(Math.random() * 3);
    const shuffled = [...customerBase].sort(() => 0.5 - Math.random());
    
    for (let j = 0; j < dailyCount; j++) {
      const cust = shuffled[j];
      const isDone = i > 0 || Math.random() > 0.3; // Older dates are always "done", today is 70% done
      
      activities.push({
        id: `${i}-${j}`,
        customerName: cust.name,
        address: `${cust.route}, Sector ${10 + i}, Gurgaon`,
        activityType: ['Order', 'Stock Check', 'Payment', 'Visit'][Math.floor(Math.random() * 4)],
        subtype: cust.subtype,
        customerClass: cust.class,
        chain: cust.chain,
        stage: 'Customer',
        route: cust.route,
        checkInTime: isDone ? '10:00 AM' : undefined,
        checkOutTime: isDone ? '10:30 AM' : undefined,
        activitiesCount: isDone ? 1 + Math.floor(Math.random() * 4) : 0,
        isGpsVerified: isDone,
        status: isDone ? 'Scheduled' : 'Scheduled', // Keeping it simple for demo
        image: cust.img,
        timestamp: date.toISOString()
      });
    }
  }
  return activities;
};

app.get("/make-server-de3e68cb/activities", async (c) => {
  const fromStr = c.req.query("from");
  const toStr = c.req.query("to");
  
  let activities = await kv.getByPrefix("activity_");
  
  if (activities.length === 0) {
    const seed = generateSeedData();
    for (const activity of seed) {
      await kv.set(`activity_${activity.id}`, activity);
    }
    activities = seed;
  }
  
  // Filter by date if provided
  if (fromStr && toStr) {
    const fromDate = new Date(fromStr);
    const toDate = new Date(toStr);
    fromDate.setHours(0, 0, 0, 0);
    toDate.setHours(23, 59, 59, 999);
    
    activities = activities.filter((a: any) => {
      const activityDate = new Date(a.timestamp);
      return activityDate >= fromDate && activityDate <= toDate;
    });
  }
  
  // Sort: Not done first (Check In items), then by timestamp latest first
  activities.sort((a: any, b: any) => {
    if (!a.checkInTime && b.checkInTime) return -1;
    if (a.checkInTime && !b.checkInTime) return 1;
    return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
  });
  
  return c.json(activities);
});

app.post("/make-server-de3e68cb/activities/checkin", async (c) => {
  const { id } = await c.req.json();
  const activity = await kv.get(`activity_${id}`);
  
  if (!activity) {
    return c.json({ error: "Activity not found" }, 404);
  }
  
  const now = new Date();
  const checkInTime = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  
  const updatedActivity = {
    ...activity,
    checkInTime,
    timestamp: now.toISOString(),
    isGpsVerified: true
  };
  
  await kv.set(`activity_${id}`, updatedActivity);
  return c.json(updatedActivity);
});

Deno.serve(app.fetch);