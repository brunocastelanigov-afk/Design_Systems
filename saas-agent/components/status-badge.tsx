import { Badge } from "./badge";
import { cn } from "@/src/lib/utils";

type StatusType = "approved" | "pending" | "rejected" | "paused" | "active" | "missing_payment" | "stock_in" | "stock_out";

interface StatusBadgeProps {
  status: StatusType;
  label?: string;
  minimal?: boolean;
}

export function StatusBadge({ status, label, minimal = false }: StatusBadgeProps) {
  const config: Record<StatusType, { label: string; className: string }> = {
    active: { label: "Ativo", className: "bg-accent-50 text-accent-600 border-accent-200" },
    approved: { label: "Aprovado", className: "bg-accent-50 text-accent-600 border-accent-200" },
    pending: { label: "Em Revisão", className: "bg-amber-50 text-amber-600 border-amber-200" },
    paused: { label: "Pausado", className: "bg-neutral-100 text-neutral-600 border-neutral-200" },
    rejected: { label: "Rejeitado", className: "bg-destructive/10 text-destructive border-destructive/20" },
    missing_payment: { label: "Erro Pagamento", className: "bg-destructive/10 text-destructive border-destructive/20" },
    stock_in: { label: "Em Estoque", className: "bg-accent-50 text-accent-600 border-accent-200" },
    stock_out: { label: "Esgotado", className: "bg-neutral-100 text-neutral-600 border-neutral-200" },
  };

  const current = config[status];
  const displayLabel = label || current.label;

  if (minimal) {
    return (
      <span className={cn("px-2 py-0.5 rounded border text-[9px] font-bold uppercase tracking-wider", current.className)}>
        {displayLabel}
      </span>
    );
  }

  return (
    <Badge variant="outline" className={cn("px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider", current.className)}>
      {displayLabel}
    </Badge>
  );
}
