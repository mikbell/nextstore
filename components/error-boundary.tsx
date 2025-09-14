"use client"

import React from "react"
import { AlertTriangle, RefreshCw, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"

// ====================================
// ERROR BOUNDARY TYPES
// ====================================

interface ErrorBoundaryState {
  hasError: boolean
  error?: Error
  errorInfo?: React.ErrorInfo
}

interface ErrorBoundaryProps {
  children: React.ReactNode
  fallback?: React.ComponentType<ErrorFallbackProps>
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void
  resetOnPropsChange?: boolean
  resetKeys?: Array<string | number | boolean | null | undefined>
}

interface ErrorFallbackProps {
  error: Error
  resetError: () => void
}

// ====================================
// ERROR BOUNDARY COMPONENT
// ====================================

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  private resetTimeoutId: number | undefined

  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      error,
    }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    this.setState({
      error,
      errorInfo,
    })

    // Call custom error handler if provided
    this.props.onError?.(error, errorInfo)

    // Log error in development
    if (process.env.NODE_ENV === "development") {
      console.error("Error caught by boundary:", error, errorInfo)
    }
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    const { resetKeys, resetOnPropsChange } = this.props
    const { hasError } = this.state

    // Reset error state when resetKeys change
    if (hasError && resetKeys) {
      const hasResetKeyChanged = resetKeys.some((key, index) => {
        return prevProps.resetKeys?.[index] !== key
      })

      if (hasResetKeyChanged) {
        this.resetError()
      }
    }

    // Reset error state when props change (if enabled)
    if (hasError && resetOnPropsChange && prevProps.children !== this.props.children) {
      this.resetError()
    }
  }

  resetError = () => {
    this.setState({ hasError: false, error: undefined, errorInfo: undefined })
  }

  render() {
    if (this.state.hasError) {
      const FallbackComponent = this.props.fallback || DefaultErrorFallback
      return (
        <FallbackComponent 
          error={this.state.error!} 
          resetError={this.resetError} 
        />
      )
    }

    return this.props.children
  }
}

// ====================================
// DEFAULT ERROR FALLBACK
// ====================================

function DefaultErrorFallback({ error, resetError }: ErrorFallbackProps) {
  return (
    <div className="min-h-[400px] flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
            <AlertTriangle className="h-8 w-8 text-destructive" />
          </div>
          <CardTitle className="text-xl">Ops! Qualcosa è andato storto</CardTitle>
        </CardHeader>
        
        <CardContent className="text-center">
          <Alert>
            <AlertDescription className="text-sm text-muted-foreground">
              Si è verificato un errore imprevisto. Prova a ricaricare la pagina o contatta il supporto se il problema persiste.
            </AlertDescription>
          </Alert>
          
          {process.env.NODE_ENV === "development" && (
            <details className="mt-4 text-left">
              <summary className="cursor-pointer text-sm font-medium text-muted-foreground hover:text-foreground">
                Dettagli errore (solo sviluppo)
              </summary>
              <pre className="mt-2 whitespace-pre-wrap rounded-md bg-muted p-3 text-xs">
                {error.message}
                {error.stack && `\n\n${error.stack}`}
              </pre>
            </details>
          )}
        </CardContent>
        
        <CardFooter className="flex gap-2 justify-center">
          <Button onClick={resetError} size="sm" className="flex items-center gap-2">
            <RefreshCw className="h-4 w-4" />
            Riprova
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => window.location.href = "/"}
            className="flex items-center gap-2"
          >
            <Home className="h-4 w-4" />
            Home
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}

// ====================================
// SPECIALIZED ERROR FALLBACKS
// ====================================

export function ProductErrorFallback({ error, resetError }: ErrorFallbackProps) {
  return (
    <div className="text-center py-8">
      <AlertTriangle className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
      <h3 className="text-lg font-semibold mb-2">Errore nel caricamento del prodotto</h3>
      <p className="text-muted-foreground mb-4">
        Non siamo riusciti a caricare i dettagli del prodotto.
      </p>
      <div className="flex gap-2 justify-center">
        <Button onClick={resetError} size="sm">
          Riprova
        </Button>
        <Button variant="outline" size="sm" onClick={() => window.location.href = "/products"}>
          Tutti i prodotti
        </Button>
      </div>
    </div>
  )
}

export function CartErrorFallback({ error, resetError }: ErrorFallbackProps) {
  return (
    <div className="text-center py-8">
      <AlertTriangle className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
      <h3 className="text-lg font-semibold mb-2">Errore nel caricamento del carrello</h3>
      <p className="text-muted-foreground mb-4">
        Problemi temporanei con il carrello. I tuoi prodotti sono al sicuro.
      </p>
      <Button onClick={resetError} size="sm">
        Ricarica carrello
      </Button>
    </div>
  )
}

// ====================================
// ERROR BOUNDARY HOOKS
// ====================================

export function useErrorHandler() {
  return (error: Error, errorInfo?: React.ErrorInfo) => {
    // Log error to external service in production
    if (process.env.NODE_ENV === "production") {
      // Example: logErrorToService(error, errorInfo)
      console.error("Production error:", error)
    } else {
      console.error("Development error:", error, errorInfo)
    }
  }
}

// ====================================
// HOC FOR ERROR BOUNDARY
// ====================================

export function withErrorBoundary<P extends object>(
  Component: React.ComponentType<P>,
  errorFallback?: React.ComponentType<ErrorFallbackProps>
) {
  const WrappedComponent = (props: P) => (
    <ErrorBoundary fallback={errorFallback}>
      <Component {...props} />
    </ErrorBoundary>
  )

  WrappedComponent.displayName = `withErrorBoundary(${Component.displayName || Component.name})`
  
  return WrappedComponent
}
