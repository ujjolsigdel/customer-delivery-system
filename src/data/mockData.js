// Shared mock data used across pages for cross-page linking

export const customers = [
  { id: "CUS-001", name: "Sarah Johnson", email: "sarah@email.com", phone: "+1 555-0101", orders: 24, spent: "$3,240.50", status: "active", joined: "2025-06-12" },
  { id: "CUS-002", name: "Mike Chen", email: "mike@email.com", phone: "+1 555-0102", orders: 18, spent: "$2,180.00", status: "active", joined: "2025-07-03" },
  { id: "CUS-003", name: "Emily Davis", email: "emily@email.com", phone: "+1 555-0103", orders: 31, spent: "$5,420.75", status: "vip", joined: "2025-03-21" },
  { id: "CUS-004", name: "James Wilson", email: "james@email.com", phone: "+1 555-0104", orders: 7, spent: "$890.20", status: "active", joined: "2025-11-15" },
  { id: "CUS-005", name: "Ana Martinez", email: "ana@email.com", phone: "+1 555-0105", orders: 42, spent: "$7,830.00", status: "vip", joined: "2025-01-08" },
  { id: "CUS-006", name: "Tom Brown", email: "tom@email.com", phone: "+1 555-0106", orders: 2, spent: "$145.00", status: "inactive", joined: "2025-09-22" },
  { id: "CUS-007", name: "Lisa Park", email: "lisa@email.com", phone: "+1 555-0107", orders: 15, spent: "$1,920.00", status: "active", joined: "2025-08-14" },
  { id: "CUS-008", name: "David Kim", email: "david@email.com", phone: "+1 555-0108", orders: 9, spent: "$1,050.80", status: "active", joined: "2025-10-01" },
];

export const allOrders = [
  { id: "ORD-7291", customerId: "CUS-001", customer: "Sarah Johnson", destination: "42 Oak Street, NY", status: "delivered", date: "2026-02-28", amount: "$124.50", items: 3 },
  { id: "ORD-7290", customerId: "CUS-002", customer: "Mike Chen", destination: "15 Pine Ave, LA", status: "in-transit", date: "2026-02-28", amount: "$89.00", items: 1 },
  { id: "ORD-7289", customerId: "CUS-003", customer: "Emily Davis", destination: "8 Maple Blvd, CHI", status: "pending", date: "2026-02-27", amount: "$210.75", items: 5 },
  { id: "ORD-7288", customerId: "CUS-004", customer: "James Wilson", destination: "99 Cedar Ln, SF", status: "delivered", date: "2026-02-27", amount: "$56.20", items: 2 },
  { id: "ORD-7287", customerId: "CUS-005", customer: "Ana Martinez", destination: "31 Birch Rd, MIA", status: "in-transit", date: "2026-02-27", amount: "$178.30", items: 4 },
  { id: "ORD-7286", customerId: "CUS-006", customer: "Tom Brown", destination: "7 Elm Court, SEA", status: "cancelled", date: "2026-02-26", amount: "$45.00", items: 1 },
  { id: "ORD-7285", customerId: "CUS-007", customer: "Lisa Park", destination: "120 Walnut Dr, BOS", status: "delivered", date: "2026-02-26", amount: "$312.00", items: 7 },
  { id: "ORD-7284", customerId: "CUS-008", customer: "David Kim", destination: "55 Spruce Way, ATL", status: "pending", date: "2026-02-25", amount: "$67.80", items: 2 },
  { id: "ORD-7283", customerId: "CUS-001", customer: "Sarah Johnson", destination: "88 Ash Pl, DEN", status: "delivered", date: "2026-02-25", amount: "$145.90", items: 3 },
  { id: "ORD-7282", customerId: "CUS-002", customer: "Mike Chen", destination: "14 Poplar St, PHX", status: "in-transit", date: "2026-02-25", amount: "$230.00", items: 6 },
];

export const deliveries = [
  { id: "DEL-4021", orderId: "ORD-7291", driver: "Carlos Mendez", vehicle: "Van #12", origin: "Warehouse A", destination: "42 Oak Street, NY", status: "in-transit", progress: 65, eta: "14:30", packages: 8 },
  { id: "DEL-4020", orderId: "ORD-7290", driver: "Sarah Kim", vehicle: "Van #7", origin: "Warehouse B", destination: "15 Pine Ave, LA", status: "in-transit", progress: 30, eta: "16:00", packages: 5 },
  { id: "DEL-4019", orderId: "ORD-7289", driver: "James Lee", vehicle: "Van #3", origin: "Warehouse A", destination: "8 Maple Blvd, CHI", status: "completed", progress: 100, eta: "—", packages: 12 },
  { id: "DEL-4018", orderId: "ORD-7288", driver: "Maria Garcia", vehicle: "Van #9", origin: "Warehouse C", destination: "99 Cedar Ln, SF", status: "completed", progress: 100, eta: "—", packages: 3 },
  { id: "DEL-4017", orderId: "ORD-7287", driver: "Tom Hughes", vehicle: "Van #5", origin: "Warehouse A", destination: "31 Birch Rd, MIA", status: "scheduled", progress: 0, eta: "18:00", packages: 6 },
  { id: "DEL-4016", orderId: "ORD-7285", driver: "Priya Patel", vehicle: "Van #11", origin: "Warehouse B", destination: "7 Elm Court, SEA", status: "in-transit", progress: 85, eta: "13:45", packages: 4 },
];

export const trackingData = [
  {
    id: "ORD-7291", customer: "Sarah Johnson", customerId: "CUS-001", driver: "Carlos Mendez",
    status: "in-transit", lastUpdate: "2 min ago", location: "Brooklyn Bridge, NY",
    timeline: [
      { time: "08:00", event: "Order picked up", location: "Warehouse A" },
      { time: "09:15", event: "In transit", location: "Manhattan, NY" },
      { time: "10:30", event: "Arrived at hub", location: "Brooklyn Hub" },
      { time: "11:45", event: "Out for delivery", location: "Brooklyn Bridge, NY" },
    ],
  },
  {
    id: "ORD-7290", customer: "Mike Chen", customerId: "CUS-002", driver: "Sarah Kim",
    status: "in-transit", lastUpdate: "5 min ago", location: "Downtown LA",
    timeline: [
      { time: "10:00", event: "Order picked up", location: "Warehouse B" },
      { time: "11:30", event: "In transit", location: "Westside, LA" },
    ],
  },
  {
    id: "ORD-7287", customer: "Ana Martinez", customerId: "CUS-005", driver: "Priya Patel",
    status: "in-transit", lastUpdate: "1 min ago", location: "Coral Gables, MIA",
    timeline: [
      { time: "07:30", event: "Order picked up", location: "Warehouse C" },
      { time: "08:45", event: "In transit", location: "Brickell, MIA" },
      { time: "10:00", event: "At checkpoint", location: "Coconut Grove" },
      { time: "11:20", event: "Out for delivery", location: "Coral Gables, MIA" },
    ],
  },
];

export const statusStyles = {
  delivered: "bg-success/10 text-success border-success/20",
  "in-transit": "bg-accent/10 text-accent border-accent/20",
  pending: "bg-warning/10 text-warning border-warning/20",
  cancelled: "bg-destructive/10 text-destructive border-destructive/20",
};

export const customerStatusStyles = {
  active: "bg-success/10 text-success border-success/20",
  vip: "bg-accent/10 text-accent border-accent/20",
  inactive: "bg-muted text-muted-foreground border-muted",
};

export const deliveryStatusStyles = {
  "in-transit": "bg-accent/10 text-accent border-accent/20",
  completed: "bg-success/10 text-success border-success/20",
  scheduled: "bg-warning/10 text-warning border-warning/20",
};

export const notifications = [
  { id: "n1", type: "order", title: "Order delivered", message: "ORD-7291 was delivered to Sarah Johnson.", time: "2 min ago", read: false, link: "/orders/ORD-7291" },
  { id: "n2", type: "delivery", title: "Delivery delay", message: "DEL-4020 may arrive 15 min late due to traffic.", time: "12 min ago", read: false, link: "/deliveries" },
  { id: "n3", type: "order", title: "New order", message: "New order ORD-7292 from Mike Chen — $156.00", time: "1 hour ago", read: true, link: "/orders/ORD-7292" },
  { id: "n4", type: "system", title: "System update", message: "Scheduled maintenance tonight 2:00 AM – 4:00 AM UTC.", time: "3 hours ago", read: true, link: null },
  { id: "n5", type: "customer", title: "VIP signup", message: "Emily Davis upgraded to VIP. Total orders: 31.", time: "5 hours ago", read: true, link: "/customers/CUS-003" },
];

// Sales reports & analytics
export const salesByDay = [
  { day: "Mon", sales: 4200, orders: 68 },
  { day: "Tue", sales: 5100, orders: 82 },
  { day: "Wed", sales: 4800, orders: 75 },
  { day: "Thu", sales: 6200, orders: 94 },
  { day: "Fri", sales: 7500, orders: 112 },
  { day: "Sat", sales: 5800, orders: 88 },
  { day: "Sun", sales: 4100, orders: 61 },
];

export const salesByCategory = [
  { category: "Electronics", revenue: 12400, orders: 142, share: 28 },
  { category: "Home & Garden", revenue: 8900, orders: 198, share: 20 },
  { category: "Apparel", revenue: 7600, orders: 312, share: 17 },
  { category: "Food & Beverage", revenue: 6200, orders: 245, share: 14 },
  { category: "Health & Beauty", revenue: 5400, orders: 178, share: 12 },
  { category: "Other", revenue: 3500, orders: 125, share: 9 },
];

export const salesReportSummary = {
  thisWeek: { revenue: 38700, orders: 580, avgOrder: 66.72 },
  lastWeek: { revenue: 34100, orders: 512, avgOrder: 66.60 },
  monthToDate: { revenue: 124500, orders: 1842 },
  quarterToDate: { revenue: 312200, orders: 4721 },
};

export const topProducts = [
  { name: "Wireless Earbuds Pro", units: 342, revenue: 10260, category: "Electronics" },
  { name: "Organic Coffee Blend", units: 528, revenue: 4224, category: "Food & Beverage" },
  { name: "Yoga Mat Deluxe", units: 189, revenue: 5670, category: "Home & Garden" },
  { name: "Skincare Set", units: 256, revenue: 7680, category: "Health & Beauty" },
  { name: "Running Shoes", units: 198, revenue: 7920, category: "Apparel" },
];
