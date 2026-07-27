import { useMemo } from "react";
import type { User } from "@/types";

/**
 * Temporary auth stub for Phase 1 scaffolding.
 * Real authentication (token storage, login/logout, API calls)
 * will be wired up when the Auth pages are built.
 */
export function useAuth() {
  const mockUser: User = useMemo(
    () => ({
      id: "u1",
      name: "Aarav Sharma",
      email: "aarav@campus.edu",
      role: "student",
      walletBalance: 420,
    }),
    []
  );

  return {
    user: mockUser,
    isAuthenticated: true,
    isLoading: false,
  };
}