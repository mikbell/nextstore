// types/api.ts
import type { Product, Category } from "@prisma/client";

// ====================================
// API TYPES
// ====================================

// Base API response structure
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    code?: string;
    details?: Record<string, unknown>;
  };
  meta?: {
    timestamp: string;
    requestId?: string;
  };
}

// Pagination types
export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: PaginationMeta;
}

// Search and filter types
export interface ProductFilters {
  categoryId?: string;
  categorySlug?: string;
  minPrice?: number;
  maxPrice?: number;
  query?: string;
  inStock?: boolean;
  featured?: boolean;
  tags?: string[];
}

export interface ProductSortOptions {
  field: 'name' | 'price' | 'createdAt' | 'updatedAt';
  order: 'asc' | 'desc';
}

// Server action return types
export type ServerActionResult<T = unknown> = 
  | { success: true; data: T }
  | { success: false; error: string };

// Product-related API types
export interface ProductSearchParams extends PaginationParams {
  filters?: ProductFilters;
  sort?: ProductSortOptions;
}

export interface ProductListResponse extends PaginatedResponse<Product> {
  filters: ProductFilters;
  sort: ProductSortOptions;
}

// Category-related API types
export interface CategoryWithProductCount extends Category {
  _count: {
    products: number;
  };
}

// Error types
export interface ValidationError {
  field: string;
  message: string;
  code?: string;
}

export interface ApiError extends Error {
  statusCode: number;
  code: string;
  details?: Record<string, unknown>;
}

// Form submission types
export interface FormState {
  success: boolean;
  message?: string;
  errors?: Record<string, string>;
}

// File upload types
export interface FileUpload {
  file: File;
  path: string;
  url?: string;
}

export interface ImageUploadResponse {
  url: string;
  publicId: string;
  width: number;
  height: number;
}
