import { ReactNode } from "react";
import { ScreenState } from "@/src/lib/screen-states";
import { ScreenStateLoading } from "./screen-state-loading";
import { ScreenStateEmpty } from "./screen-state-empty";
import { ScreenStateError } from "./screen-state-error";
import { ScreenStateDisabled } from "./screen-state-disabled";
import { ScreenStatePending } from "./screen-state-pending";

interface ScreenStateRendererProps<T> {
  state: ScreenState<T>;
  onRetry?: () => void;
  onEmptyAction?: () => void;
  emptyActionLabel?: string;
  renderSuccess: (data: T) => ReactNode;
  renderPending?: (data?: T) => ReactNode;
}

export function ScreenStateRenderer<T>({
  state,
  onRetry,
  onEmptyAction,
  emptyActionLabel,
  renderSuccess,
  renderPending,
}: ScreenStateRendererProps<T>) {
  switch (state.status) {
    case "loading":
      return <ScreenStateLoading />;
      
    case "empty":
      return (
        <ScreenStateEmpty 
          actionLabel={emptyActionLabel || state.actionLabel} 
          onAction={onEmptyAction} 
        />
      );
      
    case "error":
      return (
        <ScreenStateError 
          message={state.message} 
          retryable={state.retryable} 
          onRetry={onRetry} 
        />
      );
      
    case "disabled":
      return <ScreenStateDisabled reason={state.reason} />;
      
    case "pending":
      return (
        <ScreenStatePending 
          data={state.data} 
          renderData={renderPending || renderSuccess} 
        />
      );
      
    case "success":
      return <>{renderSuccess(state.data)}</>;
      
    default:
      return null;
  }
}
