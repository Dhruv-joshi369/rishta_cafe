import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  delta?: string;
  up?: boolean;
  icon?: LucideIcon;
  index?: number;
  className?: string;
}

export function StatCard({ label, value, delta, up = true, icon: Icon, index = 0, className }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      className={cn("rounded-xl border border-white/10 bg-white/[0.04] p-5", className)}
    >
      <div className="flex items-start justify-between">
        {Icon && (
          <span className="grid size-10 place-items-center rounded-full bg-gold/10">
            <Icon size={18} className="text-gold" />
          </span>
        )}
        {delta && (
          <span className={cn("flex items-center gap-1 text-xs font-medium", up ? "text-emerald-400" : "text-red-400")}>
            {up ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
            {delta}
          </span>
        )}
      </div>
      <p className={cn("font-display text-4xl", Icon ? "mt-4" : "mt-2")}>{value}</p>
      <p className="mt-1 text-sm text-muted">{label}</p>
      {delta && (
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gold"
            initial={{ width: 0 }}
            animate={{ width: `${60 + index * 9}%` }}
            transition={{ duration: 0.9, delay: index * 0.07 }}
          />
        </div>
      )}
    </motion.div>
  );
}
