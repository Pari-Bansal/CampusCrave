import { motion } from "framer-motion";
import { Construction } from "lucide-react";

/**
 * Temporary stand-in for pages not yet built in this phase.
 * Each route below will be swapped for its real page component
 * as it's delivered in upcoming phases.
 */
export function PagePlaceholder({ title }: { title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex min-h-[60vh] flex-col items-center justify-center rounded-2xl border border-dashed border-surface-300 text-center"
    >
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500/10">
        <Construction className="h-7 w-7 text-brand-400" />
      </div>
      <h2 className="text-xl font-semibold text-white">{title}</h2>
      <p className="mt-1.5 text-sm text-gray-400">This page is coming in an upcoming phase.</p>
    </motion.div>
  );
}