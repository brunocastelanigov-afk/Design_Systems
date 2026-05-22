import { ReactNode } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

interface ScreenStatePendingProps<T> {
  data?: T;
  renderData?: (data: T) => ReactNode;
}

export function ScreenStatePending<T>({ data, renderData }: ScreenStatePendingProps<T>) {
  return (
    <div className="relative w-full">
      {data && renderData ? (
        <div className="opacity-60 pointer-events-none transition-opacity">
          {renderData(data)}
        </div>
      ) : null}
      
      <div className="absolute inset-0 flex items-center justify-center bg-white/40 backdrop-blur-[1px] z-10">
        <motion.div
          className="bg-white p-3 rounded-full shadow-lg text-brand-600"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        >
          <Loader2 className="w-6 h-6" />
        </motion.div>
      </div>
    </div>
  );
}
