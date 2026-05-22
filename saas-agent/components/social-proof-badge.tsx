import { ReactNode } from "react";
import { motion } from "framer-motion";

interface SocialProofBadgeProps {
  icon: ReactNode;
  stat: string;
  label: string;
}

export function SocialProofBadge({ icon, stat, label }: SocialProofBadgeProps) {
  return (
    <motion.div 
      whileHover={{ scale: 1.02, y: -2 }}
      className="flex items-center gap-4 p-4 bg-surface-card border border-border rounded-xl shadow-sm"
    >
      <div className="w-12 h-12 rounded-full bg-accent-50 text-accent-600 flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-xl font-bold text-text-primary leading-none">{stat}</p>
        <p className="text-[10px] font-bold text-text-secondary uppercase tracking-widest mt-1.5">{label}</p>
      </div>
    </motion.div>
  );
}
