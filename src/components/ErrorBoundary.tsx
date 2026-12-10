import { Component, type ErrorInfo, type ReactNode } from "react";
import { venue } from "../venue.config";

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Application error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-wine px-6 text-center text-alabaster">
          <p className="micro text-brass">{venue.name}</p>
          <h1 className="serif mt-4 text-5xl leading-none">We'll be right with you.</h1>
          <p className="mt-4 max-w-md text-sm text-alabaster/75">
            Please refresh the page or reach our events desk directly at {venue.phoneDisplay}.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="micro mt-8 rounded-full border border-alabaster/50 px-7 py-3.5 transition-colors hover:bg-alabaster hover:text-wine"
          >
            Reload page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
