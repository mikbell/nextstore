"use client";

import React from "react";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import { Button } from "./button";
import { Card, CardContent, CardHeader, CardTitle } from "./card";

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | undefined;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error: Error; reset: () => void }>;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: undefined };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError && this.state.error) {
      const FallbackComponent = this.props.fallback || DefaultErrorFallback;
      
      return (
        <FallbackComponent 
          error={this.state.error} 
          reset={() => this.setState({ hasError: false, error: undefined! })}
        />
      );
    }

    return this.props.children;
  }
}

interface ErrorFallbackProps {
  error: Error;
  reset: () => void;
}

function DefaultErrorFallback({ error, reset }: ErrorFallbackProps) {
  return (
    <div className="min-h-[50vh] flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <AlertTriangle className="h-12 w-12 text-destructive" />
          </div>
          <CardTitle className="text-destructive">
            Ops! Qualcosa è andato storto
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-center">
          <p className="text-muted-foreground">
            {error.message || "Si è verificato un errore imprevisto."}
          </p>
          
          {process.env.NODE_ENV === 'development' && (
            <details className="text-left text-sm bg-muted p-2 rounded">
              <summary className="cursor-pointer">Dettagli tecnici</summary>
              <pre className="mt-2 whitespace-pre-wrap break-words">
                {error.stack}
              </pre>
            </details>
          )}
          
          <div className="flex flex-col sm:flex-row gap-2 justify-center">
            <Button onClick={reset} variant="default">
              <RefreshCw className="h-4 w-4 mr-2" />
              Riprova
            </Button>
            <Button asChild variant="outline">
              <a href="/">
                <Home className="h-4 w-4 mr-2" />
                Vai alla Home
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Error states for specific scenarios
interface ErrorStateProps {
  title?: string;
  message?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  variant?: "default" | "not-found" | "network" | "permission";
}

export function ErrorState({ 
  title, 
  message, 
  action,
  variant = "default"
}: ErrorStateProps) {
  const getVariantConfig = () => {
    switch (variant) {
      case "not-found":
        return {
          icon: AlertTriangle,
          defaultTitle: "Pagina non trovata",
          defaultMessage: "La pagina che stai cercando non esiste o è stata spostata.",
          iconColor: "text-amber-500"
        };
      case "network":
        return {
          icon: AlertTriangle,
          defaultTitle: "Errore di connessione",
          defaultMessage: "Controlla la tua connessione internet e riprova.",
          iconColor: "text-red-500"
        };
      case "permission":
        return {
          icon: AlertTriangle,
          defaultTitle: "Accesso negato",
          defaultMessage: "Non hai i permessi necessari per accedere a questa risorsa.",
          iconColor: "text-orange-500"
        };
      default:
        return {
          icon: AlertTriangle,
          defaultTitle: "Errore",
          defaultMessage: "Si è verificato un errore imprevisto.",
          iconColor: "text-destructive"
        };
    }
  };

  const config = getVariantConfig();
  const Icon = config.icon;

  return (
    <div className="min-h-[40vh] flex flex-col items-center justify-center text-center space-y-4 p-4">
      <Icon className={`h-16 w-16 ${config.iconColor}`} />
      <div className="space-y-2">
        <h2 className="text-2xl font-bold">
          {title || config.defaultTitle}
        </h2>
        <p className="text-muted-foreground max-w-md">
          {message || config.defaultMessage}
        </p>
      </div>
      {action && (
        <Button onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  );
}
