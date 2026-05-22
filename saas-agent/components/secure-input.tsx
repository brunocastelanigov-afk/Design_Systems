import { useState } from "react";
import { Input } from "./input";
import { Eye, EyeOff, Lock } from "lucide-react";
import { cn } from "@/src/lib/utils";

interface SecureInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function SecureInput({ label, error, className, ...props }: SecureInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="w-full space-y-1.5">
      {label && <label className="text-[10px] font-bold uppercase tracking-widest text-text-secondary">{label}</label>}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-disabled">
          <Lock size={16} />
        </div>
        <Input
          type={showPassword ? "text" : "password"}
          className={cn(
            "pl-10 pr-10",
            error ? "border-destructive focus-visible:ring-destructive" : "",
            className
          )}
          {...props}
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-text-disabled hover:text-text-primary transition-colors"
        >
          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
      {error && <p className="text-xs text-destructive font-medium">{error}</p>}
    </div>
  );
}
