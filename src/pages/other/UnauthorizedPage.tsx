import { Link } from "react-router-dom";
import { ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ROUTES } from "@/constants/routes";

export function UnauthorizedPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface px-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10">
        <ShieldAlert className="h-8 w-8 text-red-400" />
      </div>
      <h1 className="mt-6 text-3xl font-bold text-white">Access Denied</h1>
      <p className="mt-2 max-w-sm text-sm text-gray-500">
        You don't have permission to view this page.
      </p>
      <Link to={ROUTES.HOME}>
        <Button className="mt-6" variant="outline">
          Back to Home
        </Button>
      </Link>
    </div>
  );
}