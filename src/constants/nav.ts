import {
  Home,
  Compass,
  Search,
  LayoutGrid,
  PlusCircle,
  ListOrdered,
  Clock,
  Bell,
  Heart,
  Wallet,
  User,
  Settings,
  HelpCircle,
  Users,
  Cookie,
  ClipboardList,
  BarChart3,
  LineChart,
  ShieldCheck,
} from "lucide-react";
import { ROUTES } from "./routes";
import type { NavItem } from "@/types";

// Primary sidebar links for the student experience
export const STUDENT_NAV: NavItem[] = [
  { label: "Home", path: ROUTES.HOME, icon: Home },
  { label: "Browse", path: ROUTES.BROWSE, icon: Compass },
  { label: "Categories", path: ROUTES.CATEGORIES, icon: LayoutGrid },
  { label: "Sell a Snack", path: ROUTES.SELL, icon: PlusCircle },
  { label: "My Listings", path: ROUTES.MY_LISTINGS, icon: ListOrdered },
  { label: "Current Orders", path: ROUTES.CURRENT_ORDERS, icon: Clock },
  { label: "Wishlist", path: ROUTES.WISHLIST, icon: Heart },
  { label: "Wallet", path: ROUTES.WALLET, icon: Wallet },
  { label: "Profile", path: ROUTES.PROFILE, icon: User },
  { label: "Settings", path: ROUTES.SETTINGS, icon: Settings },
  { label: "Help", path: ROUTES.HELP, icon: HelpCircle },
];

// Bottom tab bar shown on mobile — trimmed to the most-used actions
export const MOBILE_NAV: NavItem[] = [
  { label: "Home", path: ROUTES.HOME, icon: Home },
  { label: "Browse", path: ROUTES.BROWSE, icon: Search },
  { label: "Sell", path: ROUTES.SELL, icon: PlusCircle },
  { label: "Orders", path: ROUTES.CURRENT_ORDERS, icon: ClipboardList },
  { label: "Profile", path: ROUTES.PROFILE, icon: User },
];

export const ADMIN_NAV: NavItem[] = [
  { label: "Dashboard", path: ROUTES.ADMIN_DASHBOARD, icon: BarChart3 },
  { label: "Manage Users", path: ROUTES.ADMIN_USERS, icon: Users },
  { label: "Manage Snacks", path: ROUTES.ADMIN_SNACKS, icon: Cookie },
  { label: "Manage Orders", path: ROUTES.ADMIN_ORDERS, icon: ClipboardList },
  { label: "Reports", path: ROUTES.ADMIN_REPORTS, icon: LineChart },
  { label: "Analytics", path: ROUTES.ADMIN_ANALYTICS, icon: BarChart3 },
  { label: "Admin Settings", path: ROUTES.ADMIN_SETTINGS, icon: ShieldCheck },
];