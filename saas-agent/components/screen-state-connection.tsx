import { Wifi, WifiOff } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { ConnectionState } from "@/src/lib/screen-states";

interface ScreenStateConnectionProps {
  connection: ConnectionState;
  className?: string;
}

export function ScreenStateConnection({ connection, className }: ScreenStateConnectionProps) {
  const isConnected = connection.status === "connected";
  
  return (
    <div 
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-medium tracking-wide uppercase",
        isConnected 
          ? "bg-success/10 text-success" 
          : "bg-error/10 text-error",
        className
      )}
    >
      {isConnected ? (
        <Wifi className="w-3 h-3" />
      ) : (
        <WifiOff className="w-3 h-3" />
      )}
      {isConnected ? "Conectado" : "Desconectado"}
    </div>
  );
}
