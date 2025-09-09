// components/ProductsList.tsx
import { prisma } from "@/lib/prisma";
import ProductCard from "./ProductCard";

const ProductsList = async ({
	page,
	pageSize,
}: {
	page: number;
	pageSize: number;
}) => {
	const skip = (page - 1) * pageSize;

    await new Promise((resolve) => setTimeout(resolve, 2000));

	const [products, total] = await Promise.all([
		prisma.product.findMany({
			skip,
			take: pageSize,
			orderBy: { createdAt: "desc" },
		}),
		prisma.product.count(),
	]);

	return (
		<>
			<p className="mb-4 text-muted-foreground">
				Mostrando {products.length} di {total} prodotti
			</p>
			<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
				{products.map((product) => (
					<ProductCard key={product.id} product={product} />
				))}
			</div>
		</>
	);
};

export default ProductsList;
