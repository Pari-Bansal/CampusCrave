export type UserRole = "student" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  hostel?: string;
  role: UserRole;
  walletBalance: number;
}

export interface Snack {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  sellerId: string;
  sellerName: string;
  available: boolean;
  createdAt: string;
}

export type OrderStatus =
  | "pending"
  | "accepted"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export interface Order {
  id: string;
  snack: Snack;
  buyerId: string;
  sellerId: string;
  status: OrderStatus;
  createdAt: string;
  total: number;
}

export interface NavItem {
  label: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
}