import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Cookie } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ROUTES } from "@/constants/routes";

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-500/10"
      >
        <Cookie className="h-8 w-8 text-brand-400" />
      </motion.div>
      <h1 className="mt-6 text-6xl font-extrabold text-white">404</h1>
      <p className="mt-2 text-lg font-semibold text-gray-200">This page crumbled away.</p>
      <p className="mt-1 max-w-sm text-sm text-gray-500">
        The page you're looking for doesn't exist or may have been moved.
      </p>
      <Link to={ROUTES.HOME}>
        <Button className="mt-6">Back to Home</Button>
      </Link>
    </div>
  );
}