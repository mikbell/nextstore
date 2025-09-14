"use client"

import React from "react"
import { Loader2, ShoppingCart, Package, Search } from "lucide-react"
import { cn } from "@/lib/utils"
import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

// ====================================
// BASIC LOADING COMPONENTS
// ====================================

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg"
  className?: string
}

export function LoadingSpinner({ size = "md", className }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-6 w-6", 
    lg: "h-8 w-8",
  }

  return (
    <Loader2 
      className={cn("animate-spin text-muted-foreground", sizeClasses[size], className)} 
    />
  )
}

interface LoadingTextProps {
  children: React.ReactNode
  className?: string
}

export function LoadingText({ children, className }: LoadingTextProps) {
  return (
    <div className={cn("flex items-center gap-2 text-muted-foreground", className)}>
      <LoadingSpinner size="sm" />
      <span className="text-sm">{children}</span>
    </div>
  )
}

// ====================================
// LOADING OVERLAYS
// ====================================

interface LoadingOverlayProps {
  isLoading: boolean
  children: React.ReactNode
  text?: string
  className?: string
}

export function LoadingOverlay({ isLoading, children, text, className }: LoadingOverlayProps) {
  return (
    <div className={cn("relative", className)}>
      {children}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm z-10">
          <div className="flex flex-col items-center gap-2">
            <LoadingSpinner size="lg" />
            {text && <span className="text-sm text-muted-foreground">{text}</span>}
          </div>
        </div>
      )}
    </div>
  )
}

// ====================================
// SKELETON COMPONENTS
// ====================================

export function ProductCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="p-0">
        <Skeleton className="h-48 w-full" />
      </CardHeader>
      <CardContent className="p-4">
        <Skeleton className="h-4 w-3/4 mb-2" />
        <Skeleton className="h-3 w-1/2 mb-3" />
        <div className="flex justify-between items-center">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-8 w-20" />
        </div>
      </CardContent>
    </Card>
  )
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  )
}

export function ProductDetailSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Image skeleton */}
      <div className="space-y-4">
        <Skeleton className="h-96 w-full rounded-lg" />
        <div className="grid grid-cols-4 gap-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-20 w-full rounded-md" />
          ))}
        </div>
      </div>

      {/* Content skeleton */}
      <div className="space-y-4">
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-6 w-1/4" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
        <Skeleton className="h-10 w-32" />
        <div className="flex gap-2">
          <Skeleton className="h-10 w-24" />
          <Skeleton className="h-10 w-32" />
        </div>
      </div>
    </div>
  )
}

export function CategorySkeleton() {
  return (
    <div className="space-y-2">
      {Array.from({ length: 6 }).map((_, index) => (
        <Skeleton key={index} className="h-10 w-full rounded-md" />
      ))}
    </div>
  )
}

export function CartItemSkeleton() {
  return (
    <div className="flex items-center space-x-3 p-4 border rounded-lg">
      <Skeleton className="h-16 w-16 rounded-md" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
      </div>
      <div className="flex items-center space-x-1">
        <Skeleton className="h-8 w-8" />
        <Skeleton className="h-4 w-6" />
        <Skeleton className="h-8 w-8" />
      </div>
    </div>
  )
}

export function BreadcrumbSkeleton() {
  return (
    <div className="flex items-center space-x-2">
      <Skeleton className="h-4 w-12" />
      <span>/</span>
      <Skeleton className="h-4 w-20" />
      <span>/</span>
      <Skeleton className="h-4 w-16" />
    </div>
  )
}

// ====================================
// PAGE LOADING STATES
// ====================================

interface PageLoadingProps {
  text?: string
  icon?: React.ReactNode
}

export function PageLoading({ text = "Caricamento...", icon }: PageLoadingProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
        {icon || <LoadingSpinner size="lg" className="text-primary" />}
      </div>
      <div className="text-center">
        <h3 className="text-lg font-semibold">{text}</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Attendere prego...
        </p>
      </div>
    </div>
  )
}

export function ProductsPageLoading() {
  return (
    <div className="space-y-6">
      <BreadcrumbSkeleton />
      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-64 space-y-4">
          <Skeleton className="h-6 w-24" />
          <CategorySkeleton />
        </aside>
        <main className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-10 w-32" />
          </div>
          <ProductGridSkeleton />
        </main>
      </div>
    </div>
  )
}

export function CartPageLoading() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <ShoppingCart className="h-6 w-6 text-muted-foreground" />
        <Skeleton className="h-8 w-32" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <CartItemSkeleton key={index} />
          ))}
        </div>
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-24" />
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-4 w-12" />
              </div>
              <div className="flex justify-between">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-10" />
              </div>
              <Skeleton className="h-px w-full my-2" />
              <div className="flex justify-between font-semibold">
                <Skeleton className="h-5 w-12" />
                <Skeleton className="h-5 w-16" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

// ====================================
// SEARCH LOADING STATES
// ====================================

export function SearchLoading() {
  return (
    <PageLoading 
      text="Ricerca in corso..." 
      icon={<Search className="h-8 w-8 text-primary animate-pulse" />} 
    />
  )
}

// ====================================
// BUTTON LOADING STATES
// ====================================

interface LoadingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading: boolean
  children: React.ReactNode
  loadingText?: string
}

export function LoadingButton({ 
  isLoading, 
  children, 
  loadingText, 
  disabled,
  className,
  ...props 
}: LoadingButtonProps) {
  return (
    <button 
      disabled={isLoading || disabled}
      className={cn(
        "inline-flex items-center justify-center gap-2",
        isLoading && "cursor-not-allowed opacity-50",
        className
      )}
      {...props}
    >
      {isLoading && <LoadingSpinner size="sm" />}
      {isLoading && loadingText ? loadingText : children}
    </button>
  )
}

// ====================================
// HOOK FOR LOADING STATES
// ====================================

export function useLoading(initialState = false) {
  const [isLoading, setIsLoading] = React.useState(initialState)

  const startLoading = React.useCallback(() => setIsLoading(true), [])
  const stopLoading = React.useCallback(() => setIsLoading(false), [])
  const toggleLoading = React.useCallback(() => setIsLoading(prev => !prev), [])

  return {
    isLoading,
    startLoading,
    stopLoading,
    toggleLoading,
    setIsLoading,
  }
}
