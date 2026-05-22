import { cn } from "@/src/lib/utils";
import { ReactNode } from "react";

type BubbleVariant = "inbound" | "outbound" | "agent";

interface MessageBubbleProps {
  variant: BubbleVariant;
  children: ReactNode;
  time?: string;
}

export function MessageBubble({ variant, children, time }: MessageBubbleProps) {
  const isRight = variant === "outbound" || variant === "agent";
  
  return (
    <div className={cn("flex w-full", isRight ? "justify-end" : "justify-start")}>
      <div className={cn(
        "max-w-[80%] rounded-2xl p-4 relative shadow-sm",
        variant === "inbound" ? "bg-white border border-border rounded-tl-sm" : "",
        variant === "outbound" ? "bg-brand-500 text-white rounded-tr-sm" : "",
        variant === "agent" ? "bg-accent-50 border border-accent-200 text-accent-900 rounded-tr-sm" : ""
      )}>
        <p className="text-sm leading-relaxed">{children}</p>
        
        {time && (
          <p className={cn(
            "text-[10px] text-right mt-1.5 font-medium opacity-70",
            variant === "outbound" ? "text-brand-100" : "text-text-disabled"
          )}>
            {time}
          </p>
        )}
      </div>
    </div>
  );
}
