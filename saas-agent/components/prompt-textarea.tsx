import { Textarea } from "./textarea";
import { cn } from "@/src/lib/utils";
import { AlertCircle } from "lucide-react";

interface PromptTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  maxTokens?: number;
  currentTokens?: number;
}

export function PromptTextarea({ 
  label, 
  maxTokens = 2000, 
  currentTokens = 0, 
  className,
  ...props 
}: PromptTextareaProps) {
  
  const percentage = (currentTokens / maxTokens) * 100;
  const isNearLimit = percentage > 85;
  const isOverLimit = percentage >= 100;

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <div className="flex justify-between items-center">
          <label className="text-[10px] font-bold uppercase tracking-widest text-text-secondary">{label}</label>
          <span className={cn(
            "text-[10px] font-bold tracking-widest uppercase",
            isOverLimit ? "text-destructive" : isNearLimit ? "text-amber-500" : "text-text-disabled"
          )}>
            {currentTokens} / {maxTokens}
          </span>
        </div>
      )}
      
      <Textarea
        className={cn(
          "min-h-[120px] resize-y",
          isOverLimit ? "border-destructive focus-visible:ring-destructive" : "",
          className
        )}
        {...props}
      />

      {isNearLimit && !isOverLimit && (
        <div className="flex items-center gap-1.5 text-xs text-amber-600 font-medium mt-1">
          <AlertCircle size={14} />
          <span>Aproximando-se do limite de contexto da IA.</span>
        </div>
      )}
    </div>
  );
}
