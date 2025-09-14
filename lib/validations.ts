// lib/validations.ts
import { z } from "zod"

// ====================================
// PRODUCT VALIDATIONS
// ====================================

export const productSchema = z.object({
  name: z.string().min(1, "Il nome è obbligatorio").max(200, "Il nome non può superare i 200 caratteri"),
  description: z.string().min(10, "La descrizione deve essere di almeno 10 caratteri").max(1000, "La descrizione non può superare i 1000 caratteri"),
  price: z.number().min(0.01, "Il prezzo deve essere maggiore di 0"),
  image: z.string().url("L'immagine deve essere un URL valido").optional(),
  slug: z.string().min(1, "Lo slug è obbligatorio"),
  inventory: z.number().int().min(0, "L'inventario non può essere negativo"),
  categoryId: z.string().optional(),
  featured: z.boolean().default(false),
  tags: z.array(z.string()).default([]),
})

export const productFiltersSchema = z.object({
  categoryId: z.string().optional(),
  categorySlug: z.string().optional(),
  minPrice: z.number().min(0).optional(),
  maxPrice: z.number().min(0).optional(),
  query: z.string().optional(),
  inStock: z.boolean().optional(),
  featured: z.boolean().optional(),
  tags: z.array(z.string()).optional(),
})

// ====================================
// CATEGORY VALIDATIONS
// ====================================

export const categorySchema = z.object({
  name: z.string().min(1, "Il nome è obbligatorio").max(100, "Il nome non può superare i 100 caratteri"),
  slug: z.string().min(1, "Lo slug è obbligatorio"),
  description: z.string().max(500, "La descrizione non può superare i 500 caratteri").optional(),
  image: z.string().url("L'immagine deve essere un URL valido").optional(),
  parentId: z.string().optional(),
})

// ====================================
// CART VALIDATIONS
// ====================================

export const addToCartSchema = z.object({
  productId: z.string().min(1, "ID prodotto obbligatorio"),
  quantity: z.number().int().min(1, "La quantità deve essere almeno 1").max(99, "La quantità non può superare 99"),
})

export const updateCartItemSchema = z.object({
  productId: z.string().min(1, "ID prodotto obbligatorio"),
  quantity: z.number().int().min(0, "La quantità non può essere negativa").max(99, "La quantità non può superare 99"),
})

// ====================================
// USER VALIDATIONS
// ====================================

export const userSchema = z.object({
  email: z.string().email("Email non valida"),
  name: z.string().min(2, "Il nome deve essere di almeno 2 caratteri").max(100, "Il nome non può superare i 100 caratteri"),
  phone: z.string().min(10, "Il numero di telefono deve essere di almeno 10 caratteri").optional(),
  address: z.object({
    street: z.string().min(1, "Via obbligatoria"),
    city: z.string().min(1, "Città obbligatoria"),
    postalCode: z.string().min(5, "CAP deve essere di almeno 5 caratteri"),
    country: z.string().min(1, "Paese obbligatorio").default("IT"),
  }).optional(),
})

// ====================================
// ORDER VALIDATIONS
// ====================================

export const orderSchema = z.object({
  items: z.array(z.object({
    productId: z.string().min(1),
    quantity: z.number().int().min(1),
    price: z.number().min(0),
  })).min(1, "L'ordine deve contenere almeno un prodotto"),
  shippingAddress: z.object({
    name: z.string().min(1, "Nome obbligatorio"),
    street: z.string().min(1, "Via obbligatoria"),
    city: z.string().min(1, "Città obbligatoria"),
    postalCode: z.string().min(5, "CAP deve essere di almeno 5 caratteri"),
    country: z.string().min(1, "Paese obbligatorio").default("IT"),
    phone: z.string().min(10, "Numero di telefono obbligatorio"),
  }),
  notes: z.string().max(500, "Le note non possono superare i 500 caratteri").optional(),
})

// ====================================
// FORM VALIDATIONS
// ====================================

export const contactFormSchema = z.object({
  name: z.string().min(2, "Il nome deve essere di almeno 2 caratteri").max(100, "Il nome non può superare i 100 caratteri"),
  email: z.string().email("Email non valida"),
  subject: z.string().min(5, "L'oggetto deve essere di almeno 5 caratteri").max(200, "L'oggetto non può superare i 200 caratteri"),
  message: z.string().min(10, "Il messaggio deve essere di almeno 10 caratteri").max(1000, "Il messaggio non può superare i 1000 caratteri"),
})

export const newsletterSchema = z.object({
  email: z.string().email("Email non valida"),
  preferences: z.object({
    marketing: z.boolean().default(true),
    updates: z.boolean().default(true),
    offers: z.boolean().default(false),
  }).default({}),
})

// ====================================
// SEARCH VALIDATIONS
// ====================================

export const searchParamsSchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  sort: z.enum(['price-asc', 'price-desc', 'name-asc', 'name-desc', 'newest', 'oldest']).default('newest'),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(12),
})

// ====================================
// PAGINATION VALIDATIONS
// ====================================

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(12),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
})

// ====================================
// TYPE EXPORTS
// ====================================

export type ProductFormData = z.infer<typeof productSchema>
export type ProductFilters = z.infer<typeof productFiltersSchema>
export type CategoryFormData = z.infer<typeof categorySchema>
export type AddToCartData = z.infer<typeof addToCartSchema>
export type UpdateCartItemData = z.infer<typeof updateCartItemSchema>
export type UserFormData = z.infer<typeof userSchema>
export type OrderFormData = z.infer<typeof orderSchema>
export type ContactFormData = z.infer<typeof contactFormSchema>
export type NewsletterFormData = z.infer<typeof newsletterSchema>
export type SearchParams = z.infer<typeof searchParamsSchema>
export type PaginationParams = z.infer<typeof paginationSchema>
