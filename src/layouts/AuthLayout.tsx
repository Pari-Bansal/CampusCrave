import { Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import { Cookie } from "lucide-react";

export function AuthLayout() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-surface px-4 py-10">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-brand-600/20 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-brand-500/10 blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="mb-8 flex flex-col items-center gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500 shadow-glow">
            <Cookie className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">CampusCraves</span>
        </div>

        <div className="rounded-2xl border border-surface-200 bg-surface-50/80 p-6 shadow-card backdrop-blur sm:p-8">
          <Outlet />
        </div>
      </motion.div>
    </div>
  );
}