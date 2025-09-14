"use server"

import { cache } from "react"
import { notFound } from "next/navigation"
import { prisma } from "./prisma"
import { CACHE_DURATIONS } from "./constants"
import type { ProductFilters, PaginationParams } from "@/types/api"
import type { Product, Category } from "@prisma/client"
import { unstable_cache } from "next/cache"

// ====================================
// PRODUCT ACTIONS
// ====================================

export const getProductBySlug = cache(async (slug: string) => {
	try {
		const product = await prisma.product.findUnique({
			where: { slug },
			include: { category: true },
		})

		if (!product) {
			notFound()
		}

		return product
	} catch (error) {
		console.error("Error fetching product by slug:", error)
		throw new Error("Failed to fetch product")
	}
})

export const getProducts = unstable_cache(
	async (filters: ProductFilters = {}, pagination: PaginationParams = { page: 1, limit: 12 }) => {
		try {
			const { page, limit } = pagination
			const { categoryId, categorySlug, minPrice, maxPrice, query, inStock } = filters

			const skip = (page - 1) * limit

			const where: any = {}

			// Category filter
			if (categoryId) {
				where.categoryId = categoryId
			} else if (categorySlug) {
				where.category = {
					slug: categorySlug
				}
			}

			// Price filter
			if (minPrice !== undefined || maxPrice !== undefined) {
				where.price = {}
				if (minPrice !== undefined) where.price.gte = minPrice
				if (maxPrice !== undefined) where.price.lte = maxPrice
			}

			// Search query
			if (query) {
				where.OR = [
					{ name: { contains: query, mode: "insensitive" } },
					{ description: { contains: query, mode: "insensitive" } }
				]
			}

			// Stock filter
			if (inStock) {
				where.inventory = { gt: 0 }
			}

			const [products, total] = await Promise.all([
				prisma.product.findMany({
					where,
					include: { category: true },
					skip,
					take: limit,
					orderBy: { createdAt: "desc" }
				}),
				prisma.product.count({ where })
			])

			const totalPages = Math.ceil(total / limit)
			const hasNextPage = page < totalPages
			const hasPrevPage = page > 1

			return {
				data: products,
				pagination: {
					page,
					limit,
					total,
					totalPages,
					hasNextPage,
					hasPrevPage
				}
			}
		} catch (error) {
			console.error("Error fetching products:", error)
			throw new Error("Failed to fetch products")
		}
	},
	["products"],
	{
		revalidate: CACHE_DURATIONS.PRODUCTS
	}
)

export const getFeaturedProducts = unstable_cache(
	async (limit = 8) => {
		try {
			return await prisma.product.findMany({
				where: { featured: true },
				include: { category: true },
				take: limit,
				orderBy: { createdAt: "desc" }
			})
		} catch (error) {
			console.error("Error fetching featured products:", error)
			return []
		}
	},
	["featured-products"],
	{
		revalidate: CACHE_DURATIONS.FEATURED_PRODUCTS
	}
)

export const searchProducts = async (query: string, limit = 10) => {
	try {
		if (!query || query.length < 2) {
			return []
		}

		return await prisma.product.findMany({
			where: {
				OR: [
					{ name: { contains: query, mode: "insensitive" } },
					{ description: { contains: query, mode: "insensitive" } }
				]
			},
			include: { category: true },
			take: limit,
			orderBy: {
				_relevance: {
					fields: ["name", "description"],
					search: query,
					sort: "desc"
				}
			}
		})
	} catch (error) {
		console.error("Error searching products:", error)
		return []
	}
}

export const getRelatedProducts = async (productId: string, categoryId?: string, limit = 4) => {
	try {
		const where: any = {
			id: { not: productId }
		}

		if (categoryId) {
			where.categoryId = categoryId
		}

		return await prisma.product.findMany({
			where,
			include: { category: true },
			take: limit,
			orderBy: { createdAt: "desc" }
		})
	} catch (error) {
		console.error("Error fetching related products:", error)
		return []
	}
}

// ====================================
// CATEGORY ACTIONS
// ====================================

export const getCategories = unstable_cache(
	async () => {
		try {
			return await prisma.category.findMany({
				include: {
					_count: {
						select: { products: true }
					}
				},
				orderBy: { name: "asc" }
			})
		} catch (error) {
			console.error("Error fetching categories:", error)
			return []
		}
	},
	["categories"],
	{
		revalidate: CACHE_DURATIONS.CATEGORIES
	}
)

export const getCategoryBySlug = cache(async (slug: string) => {
	try {
		const category = await prisma.category.findUnique({
			where: { slug },
			include: {
				_count: {
					select: { products: true }
				}
			}
		})

		if (!category) {
			notFound()
		}

		return category
	} catch (error) {
		console.error("Error fetching category by slug:", error)
		throw new Error("Failed to fetch category")
	}
})

// ====================================
// STATISTICS ACTIONS
// ====================================

export const getStats = unstable_cache(
	async () => {
		try {
			const [productsCount, categoriesCount] = await Promise.all([
				prisma.product.count(),
				prisma.category.count()
			])

			return {
				productsCount,
				categoriesCount
			}
		} catch (error) {
			console.error("Error fetching stats:", error)
			return {
				productsCount: 0,
				categoriesCount: 0
			}
		}
	},
	["stats"],
	{
		revalidate: CACHE_DURATIONS.STATIC_CONTENT
	}
)
