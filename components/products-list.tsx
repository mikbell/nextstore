// components/ProductsList.tsx
import { prisma } from "@/lib/prisma";
import ProductCard from "./product-card";

import type { Product, Category } from "@prisma/client";

type ProductWithCategory = Product & {
	category: Category | null;
};

interface ProductsListProps {
	page: number;
	pageSize: number;
	products?: ProductWithCategory[];
}

const ProductsList = async ({
	page,
	pageSize,
	products,
}: ProductsListProps) => {
	let finalProducts = products;
	let total = 0;

	if (!finalProducts) {
		const skip = (page - 1) * pageSize;
		[finalProducts, total] = await Promise.all([
			prisma.product.findMany({
				skip,
				take: pageSize,
				include: { category: true },
				orderBy: { createdAt: "desc" },
			}),
			prisma.product.count(),
		]);
	} else {
		total = await prisma.product.count();
	}

	return (
		<div>
			<p className="mb-4 text-muted-foreground">
				Mostrando {finalProducts.length} di {total} prodotti
			</p>
			<div className="grid grid-cols-1 gap-x-4 gap-y-16 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
				{finalProducts.map((product) => (
					<ProductCard key={product.id} product={product} />
				))}
			</div>
		</div>
	);
};

export default ProductsList;
