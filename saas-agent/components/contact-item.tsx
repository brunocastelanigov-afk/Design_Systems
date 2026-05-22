import { Avatar, AvatarFallback } from "./avatar";
import { cn } from "@/src/lib/utils";

interface ContactItemProps {
  name: string;
  lastMessage: string;
  time: string;
  unreadCount?: number;
  isActive?: boolean;
  isOnline?: boolean;
}

export function ContactItem({
  name,
  lastMessage,
  time,
  unreadCount = 0,
  isActive = false,
  isOnline = false,
}: ContactItemProps) {
  const initials = name.substring(0, 2).toUpperCase();

  return (
    <div
      className={cn(
        "flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors border border-transparent",
        isActive
          ? "bg-brand-50 border-brand-100"
          : "hover:bg-neutral-50 hover:border-border bg-white"
      )}
    >
      <div className="relative shrink-0">
        <Avatar className="h-10 w-10">
          <AvatarFallback className="bg-brand-100 text-brand-700 text-xs font-bold">
            {initials}
          </AvatarFallback>
        </Avatar>
        {isOnline && (
          <span className="absolute bottom-0 right-0 w-3 h-3 bg-success rounded-full border-2 border-white bg-[#16A34A]"></span>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-center mb-1">
          <h4 className={cn("text-sm font-bold truncate", isActive ? "text-brand-700" : "text-text-primary")}>
            {name}
          </h4>
          <span className={cn("text-[10px] whitespace-nowrap", isActive ? "text-brand-600 font-semibold" : "text-text-secondary")}>
            {time}
          </span>
        </div>
        <div className="flex justify-between items-center gap-2">
          <p className={cn("text-xs truncate", isActive ? "text-brand-600/80" : "text-text-secondary")}>
            {lastMessage}
          </p>
          {unreadCount > 0 && (
            <span className="w-4 h-4 rounded-full bg-brand-500 text-white text-[9px] font-bold flex items-center justify-center shrink-0">
              {unreadCount}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
