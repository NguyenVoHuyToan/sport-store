"use client";

import React, { Component, ReactNode } from "react";
import Button from "@/shared/ui/Button";
import { AlertCircle } from "lucide-react";

interface Props {
  children?: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="flex flex-col items-center justify-center p-8 bg-danger/5 border border-danger/20 rounded-3xl gap-4 my-8">
          <div className="w-16 h-16 rounded-full bg-danger/10 text-danger flex items-center justify-center">
             <AlertCircle size={32} />
          </div>
          <h2 className="text-xl font-bold text-neutral-900 text-center uppercase">Rất tiếc! Đã có lỗi xảy ra.</h2>
          <p className="text-neutral-500 text-center text-sm">{this.state.error?.message || "Lỗi không xác định."}</p>
          <Button 
            onClick={() => this.setState({ hasError: false })}
            variant="outline"
            className="mt-4"
          >
            Thử lại
          </Button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
