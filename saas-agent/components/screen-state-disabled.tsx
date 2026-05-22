import { Lock } from "lucide-react";
import { Card, CardContent } from "@/src/components/ui/card";

interface ScreenStateDisabledProps {
  reason: string;
}

export function ScreenStateDisabled({ reason }: ScreenStateDisabledProps) {
  return (
    <div className="flex items-center justify-center min-h-[400px] w-full p-6">
      <Card className="w-full max-w-md bg-surface-subtle">
        <CardContent className="flex flex-col items-center justify-center pt-8 pb-8 text-center">
          <div className="w-12 h-12 bg-neutral-200 rounded-full flex items-center justify-center mb-4">
            <Lock className="w-6 h-6 text-text-secondary" />
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-2">Acesso Restrito</h3>
          <p className="text-sm text-text-secondary">
            {reason}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
