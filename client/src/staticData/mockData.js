// Static data for Phase 1 (User E-commerce & Dashboard)
export const mockProducts = [
  {
    id: 1,
    name: "Recycled Plastic Chair",
    price: 25.0,
    image: "https://via.placeholder.com/300x200?text=Recycled+Chair",
    category: "Furniture",
  },
  {
    id: 2,
    name: "Eco-Friendly Plant Pot",
    price: 10.0,
    image: "https://via.placeholder.com/300x200?text=Plant+Pot",
    category: "Garden",
  },
  {
    id: 3,
    name: "Recycled Park Bench",
    price: 150.0,
    image: "https://via.placeholder.com/300x200?text=Park+Bench",
    category: "Outdoor",
  },
];

export const mockPurchaseHistory = [
  { orderId: "ORD-123", date: "2023-10-01", total: 35.0, status: "Delivered" },
  { orderId: "ORD-124", date: "2023-10-15", total: 150.0, status: "Shipped" },
];

// Static data for Phase 2 (Admin Dashboard)
export const mockUsers = [
  { id: 101, name: "John Doe", email: "john@example.com", role: "User" },
  {
    id: 102,
    name: "Jane Smith",
    email: "jane@example.com",
    role: "Pickup Person",
  },
  { id: 103, name: "Admin User", email: "admin@example.com", role: "Admin" },
];

export const mockAllOrders = [
  { orderId: "ORD-123", user: "John Doe", total: 35.0, status: "Delivered" },
  { orderId: "ORD-124", user: "John Doe", total: 150.0, status: "Shipped" },
  {
    orderId: "ORD-125",
    user: "Alice Green",
    total: 10.0,
    status: "Processing",
  },
];

// Static data for Phase 3 (Pickup Person)
export const mockPickupRequests = [
  {
    id: "PKP-001",
    user: "John Doe",
    address: "123 Green Ave, Cityville",
    weight: "5kg",
    status: "Pending",
    date: "2023-11-01",
    time: "10:00 AM - 12:00 PM",
  },
  {
    id: "PKP-002",
    user: "Alice Green",
    address: "456 Eco St, Townsville",
    weight: "12kg",
    status: "Accepted",
    date: "2023-11-02",
    time: "02:00 PM - 04:00 PM",
  },
];

export const mockPreviousRides = [
  {
    id: "PKP-000",
    date: "2023-10-28",
    earned: 15.0,
    status: "Completed",
  },
  {
    id: "PKP-003",
    date: "2023-10-25",
    earned: 22.5,
    status: "Completed",
  },
];
