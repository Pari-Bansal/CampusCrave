import { Link } from "react-router-dom";
import { Bell, Wallet, Search } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Dropdown, DropdownItem } from "@/components/ui/Dropdown";
import { useAuth } from "@/hooks/useAuth";
import { formatCurrency, cn } from "@/lib/utils";
import { ROUTES } from "@/constants/routes";

export function Navbar() {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b border-surface-200 bg-surface/80 px-4 backdrop-blur sm:px-6">
      {/* Search */}
      <div className="hidden max-w-md flex-1 items-center gap-2 rounded-xl border border-surface-300 bg-surface-100 px-3.5 py-2 text-sm text-gray-500 sm:flex">
        <Search className="h-4 w-4" />
        <Link to={ROUTES.SEARCH} className="w-full">
          Search for snacks, sellers...
        </Link>
      </div>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <Link
          to={ROUTES.WALLET}
          className="flex items-center gap-2 rounded-xl border border-surface-300 bg-surface-100 px-3 py-2 text-sm font-medium text-white hover:border-brand-500/40"
        >
          <Wallet className="h-4 w-4 text-brand-400" />
          {formatCurrency(user.walletBalance)}
        </Link>

        <Link
          to={ROUTES.NOTIFICATIONS}
          className={cn(
            "relative flex h-10 w-10 items-center justify-center rounded-xl border border-surface-300 bg-surface-100 text-gray-300 hover:text-white"
          )}
        >
          <Bell className="h-4.5 w-4.5" />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-brand-400" />
        </Link>

        <Dropdown trigger={<Avatar name={user.name} className="cursor-pointer" />}>
          <DropdownItem onClick={() => {}}>
            <Link to={ROUTES.PROFILE} className="w-full">
              My Profile
            </Link>
          </DropdownItem>
          <DropdownItem onClick={() => {}}>
            <Link to={ROUTES.SETTINGS} className="w-full">
              Settings
            </Link>
          </DropdownItem>
          <DropdownItem danger onClick={() => {}}>
            Log out
          </DropdownItem>
        </Dropdown>
      </div>
    </header>
  );
}