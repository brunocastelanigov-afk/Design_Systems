import { Card, CardContent } from "./card";
import { ReactNode } from "react";
import { cn } from "@/src/lib/utils";

interface MetricCardProps {
  title: string;
  value: string | number;
  icon?: ReactNode;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  className?: string;
}

export function MetricCard({ title, value, icon, trend, className }: MetricCardProps) {
  return (
    <Card className={cn("overflow-hidden border-border shadow-sm", className)}>
      <CardContent className="p-5 flex flex-col justify-between h-full gap-4">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-bold uppercase tracking-widest text-text-secondary">
            {title}
          </p>
          {icon && <div className="text-text-disabled">{icon}</div>}
        </div>
        
        <div>
          <p className="text-2xl font-bold text-text-primary tracking-tight">{value}</p>
          {trend && (
            <p className={cn(
              "text-xs font-semibold mt-1",
              trend.isPositive ? "text-accent-600" : "text-destructive"
            )}>
              {trend.isPositive ? "+" : "-"}{trend.value} desde o último mês
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
