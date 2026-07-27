// Centralized path constants — avoids magic strings across the app.
export const ROUTES = {
  // Auth
  SPLASH: "/",
  LANDING: "/welcome",
  LOGIN: "/login",
  SIGNUP: "/signup",
  FORGOT_PASSWORD: "/forgot-password",
  OTP_VERIFY: "/verify-otp",
  RESET_PASSWORD: "/reset-password",

  // Student
  HOME: "/app/home",
  BROWSE: "/app/browse",
  FOOD_DETAILS: "/app/food/:id",
  SEARCH: "/app/search",
  CATEGORIES: "/app/categories",
  SELL: "/app/sell",
  MY_LISTINGS: "/app/my-listings",
  EDIT_LISTING: "/app/my-listings/:id/edit",
  CURRENT_ORDERS: "/app/orders/current",
  ORDER_HISTORY: "/app/orders/history",
  NOTIFICATIONS: "/app/notifications",
  WISHLIST: "/app/wishlist",
  WALLET: "/app/wallet",
  PROFILE: "/app/profile",
  SETTINGS: "/app/settings",
  HELP: "/app/help",
  ABOUT: "/app/about",
  PRIVACY: "/app/privacy-policy",
  TERMS: "/app/terms",

  // Admin
  ADMIN_DASHBOARD: "/admin",
  ADMIN_USERS: "/admin/users",
  ADMIN_SNACKS: "/admin/snacks",
  ADMIN_ORDERS: "/admin/orders",
  ADMIN_REPORTS: "/admin/reports",
  ADMIN_ANALYTICS: "/admin/analytics",
  ADMIN_SETTINGS: "/admin/settings",

  // Other
  UNAUTHORIZED: "/unauthorized",
  NOT_FOUND: "*",
} as const;