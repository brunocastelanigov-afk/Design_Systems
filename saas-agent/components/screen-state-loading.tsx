import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export function ScreenStateLoading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] w-full gap-4 text-brand-600">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
      >
        <Loader2 className="w-8 h-8" />
      </motion.div>
      <span className="text-sm font-medium text-text-secondary">Carregando dados...</span>
    </div>
  );
}
