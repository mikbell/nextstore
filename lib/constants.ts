// lib/constants.ts

// ====================================
// APP CONFIGURATION
// ====================================

export const APP_CONFIG = {
  name: "MyStore",
  description: "Il tuo negozio online di fiducia",
  version: "1.0.0",
  author: "MyStore Team",
  website: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  supportEmail: "supporto@mystore.it",
  maxFileSize: 10 * 1024 * 1024, // 10MB
  allowedFileTypes: ["image/jpeg", "image/png", "image/webp"],
} as const

// ====================================
// PAGINATION DEFAULTS
// ====================================

export const PAGINATION_DEFAULTS = {
  pageSize: 12,
  maxPageSize: 100,
  defaultPage: 1,
} as const

// ====================================
// PRODUCT CONSTANTS
// ====================================

export const PRODUCT_CONSTANTS = {
  minPrice: 0.01,
  maxPrice: 99999.99,
  maxQuantity: 99,
  minQuantity: 1,
  maxNameLength: 200,
  maxDescriptionLength: 1000,
  maxInventory: 9999,
} as const

// ====================================
// CART CONSTANTS
// ====================================

export const CART_CONSTANTS = {
  storageKey: "ecommerce-cart",
  maxItems: 100,
  maxQuantityPerItem: 99,
  sessionTimeout: 24 * 60 * 60 * 1000, // 24 hours
} as const

// ====================================
// ORDER STATUS
// ====================================

export const ORDER_STATUS = {
  PENDING: "PENDING",
  CONFIRMED: "CONFIRMED", 
  PROCESSING: "PROCESSING",
  SHIPPED: "SHIPPED",
  DELIVERED: "DELIVERED",
  CANCELLED: "CANCELLED",
  REFUNDED: "REFUNDED",
} as const

export const ORDER_STATUS_LABELS = {
  [ORDER_STATUS.PENDING]: "In attesa",
  [ORDER_STATUS.CONFIRMED]: "Confermato",
  [ORDER_STATUS.PROCESSING]: "In elaborazione",
  [ORDER_STATUS.SHIPPED]: "Spedito",
  [ORDER_STATUS.DELIVERED]: "Consegnato",
  [ORDER_STATUS.CANCELLED]: "Annullato",
  [ORDER_STATUS.REFUNDED]: "Rimborsato",
} as const

// ====================================
// SORT OPTIONS
// ====================================

export const SORT_OPTIONS = {
  PRICE_ASC: "price-asc",
  PRICE_DESC: "price-desc",
  NAME_ASC: "name-asc", 
  NAME_DESC: "name-desc",
  NEWEST: "newest",
  OLDEST: "oldest",
  FEATURED: "featured",
} as const

export const SORT_LABELS = {
  [SORT_OPTIONS.PRICE_ASC]: "Prezzo: dal più basso",
  [SORT_OPTIONS.PRICE_DESC]: "Prezzo: dal più alto", 
  [SORT_OPTIONS.NAME_ASC]: "Nome: A-Z",
  [SORT_OPTIONS.NAME_DESC]: "Nome: Z-A",
  [SORT_OPTIONS.NEWEST]: "Più recenti",
  [SORT_OPTIONS.OLDEST]: "Meno recenti",
  [SORT_OPTIONS.FEATURED]: "In evidenza",
} as const

// ====================================
// ERROR CODES
// ====================================

export const ERROR_CODES = {
  // Generic
  INTERNAL_SERVER_ERROR: "INTERNAL_SERVER_ERROR",
  VALIDATION_ERROR: "VALIDATION_ERROR",
  NOT_FOUND: "NOT_FOUND",
  UNAUTHORIZED: "UNAUTHORIZED",
  FORBIDDEN: "FORBIDDEN",
  
  // Product specific
  PRODUCT_NOT_FOUND: "PRODUCT_NOT_FOUND",
  PRODUCT_OUT_OF_STOCK: "PRODUCT_OUT_OF_STOCK",
  INVALID_PRODUCT_DATA: "INVALID_PRODUCT_DATA",
  
  // Cart specific
  CART_ITEM_NOT_FOUND: "CART_ITEM_NOT_FOUND",
  CART_EMPTY: "CART_EMPTY",
  INVALID_QUANTITY: "INVALID_QUANTITY",
  CART_LIMIT_EXCEEDED: "CART_LIMIT_EXCEEDED",
  
  // Order specific
  ORDER_NOT_FOUND: "ORDER_NOT_FOUND",
  INVALID_ORDER_STATUS: "INVALID_ORDER_STATUS",
  ORDER_CANNOT_BE_CANCELLED: "ORDER_CANNOT_BE_CANCELLED",
} as const

// ====================================
// CACHE KEYS
// ====================================

export const CACHE_KEYS = {
  PRODUCTS: "products",
  CATEGORIES: "categories",
  FEATURED_PRODUCTS: "featured-products",
  PRODUCT_DETAIL: (slug: string) => `product-${slug}`,
  CATEGORY_PRODUCTS: (categoryId: string) => `category-products-${categoryId}`,
  SEARCH_RESULTS: (query: string) => `search-${query}`,
} as const

// ====================================
// CACHE DURATIONS (in seconds)
// ====================================

export const CACHE_DURATIONS = {
  PRODUCTS: 60 * 15, // 15 minutes
  CATEGORIES: 60 * 60, // 1 hour
  FEATURED_PRODUCTS: 60 * 30, // 30 minutes
  SEARCH_RESULTS: 60 * 5, // 5 minutes
  STATIC_CONTENT: 60 * 60 * 24, // 24 hours
} as const

// ====================================
// ROUTES
// ====================================

export const ROUTES = {
  HOME: "/",
  PRODUCTS: "/products",
  PRODUCT_DETAIL: (slug: string) => `/product/${slug}`,
  CATEGORY: (slug: string) => `/category/${slug}`,
  SEARCH: "/search",
  CART: "/cart",
  CHECKOUT: "/checkout",
  CONTACT: "/contact",
  ABOUT: "/about",
  PRIVACY: "/privacy",
  TERMS: "/terms",
} as const

// ====================================
// REGEX PATTERNS
// ====================================

export const REGEX_PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^[+]?[\d\s-()]{10,}$/,
  SLUG: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
  POSTAL_CODE_IT: /^\d{5}$/,
  URL: /^https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_\+.~#?&=]*)$/,
} as const

// ====================================
// MESSAGES
// ====================================

export const MESSAGES = {
  // Success
  PRODUCT_ADDED_TO_CART: "Prodotto aggiunto al carrello",
  PRODUCT_REMOVED_FROM_CART: "Prodotto rimosso dal carrello",
  CART_CLEARED: "Carrello svuotato",
  ORDER_PLACED: "Ordine inviato con successo",
  
  // Errors
  PRODUCT_NOT_FOUND: "Prodotto non trovato",
  PRODUCT_OUT_OF_STOCK: "Prodotto non disponibile",
  CART_EMPTY: "Il carrello è vuoto",
  INVALID_QUANTITY: "Quantità non valida",
  GENERIC_ERROR: "Si è verificato un errore. Riprova più tardi.",
  
  // Loading
  LOADING_PRODUCTS: "Caricamento prodotti...",
  LOADING_CATEGORIES: "Caricamento categorie...",
  ADDING_TO_CART: "Aggiunta al carrello...",
  PROCESSING_ORDER: "Elaborazione ordine...",
} as const

// ====================================
// FEATURE FLAGS
// ====================================

export const FEATURE_FLAGS = {
  ENABLE_WISHLIST: process.env.NEXT_PUBLIC_ENABLE_WISHLIST === "true",
  ENABLE_REVIEWS: process.env.NEXT_PUBLIC_ENABLE_REVIEWS === "true",
  ENABLE_NOTIFICATIONS: process.env.NEXT_PUBLIC_ENABLE_NOTIFICATIONS === "true",
  ENABLE_ANALYTICS: process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true",
} as const
