import { Inbox } from "lucide-react";
import { Card, CardContent } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";

interface ScreenStateEmptyProps {
  actionLabel?: string;
  onAction?: () => void;
}

export function ScreenStateEmpty({ actionLabel, onAction }: ScreenStateEmptyProps) {
  return (
    <div className="flex items-center justify-center min-h-[400px] w-full p-6">
      <Card className="w-full max-w-md bg-surface-subtle border-dashed">
        <CardContent className="flex flex-col items-center justify-center pt-8 pb-8 text-center">
          <div className="w-12 h-12 bg-neutral-100 rounded-full flex items-center justify-center mb-4">
            <Inbox className="w-6 h-6 text-text-disabled" />
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-2">Nenhum item encontrado</h3>
          <p className="text-sm text-text-secondary mb-6">
            Ainda não há dados disponíveis para esta visualização.
          </p>
          {actionLabel && onAction && (
            <Button onClick={onAction}>
              {actionLabel}
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
