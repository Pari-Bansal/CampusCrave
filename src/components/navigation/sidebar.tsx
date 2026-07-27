import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { Cookie, LogOut } from "lucide-react";
import { STUDENT_NAV } from "@/constants/nav";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";

export function Sidebar() {
  const { user } = useAuth();

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-surface-200 bg-surface-50/60 lg:flex">
      <div className="flex items-center gap-2 px-6 py-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 shadow-glow">
          <Cookie className="h-5 w-5 text-white" />
        </div>
        <span className="text-lg font-bold tracking-tight text-white">CampusCraves</span>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto scrollbar-thin px-3 py-2">
        {STUDENT_NAV.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                isActive ? "text-white" : "text-gray-400 hover:bg-surface-100 hover:text-white"
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 rounded-xl bg-brand-500/15 border border-brand-500/30"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <item.icon className="relative z-10 h-4.5 w-4.5 shrink-0" />
                <span className="relative z-10">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-surface-200 p-3">
        <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-400 hover:bg-red-500/10 hover:text-red-400">
          <LogOut className="h-4.5 w-4.5" />
          Log out
        </button>
        <p className="mt-2 truncate px-3 text-xs text-gray-600">Signed in as {user.name}</p>
      </div>
    </aside>
  );
}