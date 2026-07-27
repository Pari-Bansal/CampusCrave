import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import { MOBILE_NAV } from "@/constants/nav";

export function MobileNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-surface-200 bg-surface-50/95 px-2 py-2 backdrop-blur lg:hidden">
      {MOBILE_NAV.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            cn(
              "flex flex-col items-center gap-1 rounded-xl px-3 py-1.5 text-[11px] font-medium transition-colors",
              isActive ? "text-brand-400" : "text-gray-500"
            )
          }
        >
          {({ isActive }) => (
            <>
              <item.icon className={cn("h-5 w-5", isActive && "scale-110")} />
              {item.label}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}