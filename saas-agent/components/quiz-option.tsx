import { ReactNode } from "react";
import { Card } from "./card";
import { cn } from "@/src/lib/utils";

interface QuizOptionProps {
  icon: ReactNode;
  title: string;
  description: string;
  isSelected?: boolean;
  onClick?: () => void;
}

export function QuizOption({ icon, title, description, isSelected = false, onClick }: QuizOptionProps) {
  return (
    <Card 
      onClick={onClick}
      className={cn(
        "p-4 cursor-pointer transition-all duration-200 border-2 hover:shadow-md",
        isSelected 
          ? "border-brand-500 bg-brand-50 shadow-sm" 
          : "border-border hover:border-brand-300 bg-surface-card"
      )}
    >
      <div className="flex items-start gap-4">
        <div className={cn(
          "w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors",
          isSelected ? "bg-brand-500 text-white" : "bg-neutral-100 text-text-secondary"
        )}>
          {icon}
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-bold text-text-primary mb-1">{title}</h3>
          <p className="text-xs text-text-secondary leading-relaxed">{description}</p>
        </div>
      </div>
    </Card>
  );
}
