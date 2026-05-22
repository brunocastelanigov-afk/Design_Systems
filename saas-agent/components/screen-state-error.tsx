import { AlertTriangle, RefreshCw } from "lucide-react";
import { Card, CardContent } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";

interface ScreenStateErrorProps {
  message: string;
  retryable?: boolean;
  onRetry?: () => void;
}

export function ScreenStateError({ message, retryable, onRetry }: ScreenStateErrorProps) {
  return (
    <div className="flex items-center justify-center min-h-[400px] w-full p-6">
      <Card className="w-full max-w-md border-error/20 bg-error/5">
        <CardContent className="flex flex-col items-center justify-center pt-8 pb-8 text-center">
          <div className="w-12 h-12 bg-error/10 rounded-full flex items-center justify-center mb-4">
            <AlertTriangle className="w-6 h-6 text-error" />
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-2">Ocorreu um problema</h3>
          <p className="text-sm text-text-secondary mb-6">
            {message}
          </p>
          {retryable && onRetry && (
            <Button variant="outline" onClick={onRetry} className="gap-2">
              <RefreshCw className="w-4 h-4" />
              Tentar Novamente
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
