import { prisma } from "@/lib/prisma";
import ProductsPagination from "@/components/products-pagination";
import { Suspense } from "react";
import ProductsSkeleton from "@/components/products-skeleton";
import ProductsList from "@/components/products-list";
import Breadcrumbs from "@/components/breadcrumbs";

interface ProductsProps {
	searchParams: {
		page?: string;
	};
}

const pageSize = 24;

const ProductsPage = async ({ searchParams }: ProductsProps) => {
	const page = Number(searchParams.page) || 1;
	const total = await prisma.product.count();

	const totalPages = Math.ceil(total / pageSize);
	const hasPrevPage = page > 1;
	const hasNextPage = page < totalPages;

	return (
		<>
			<Breadcrumbs items={[{ label: "Prodotti" }]} />
			<Suspense key={page} fallback={<ProductsSkeleton />}>
				<ProductsList page={page} pageSize={pageSize} />
			</Suspense>
			<ProductsPagination
				page={page}
				pageUri="/products"
				totalPages={totalPages}
				hasNextPage={hasNextPage}
				hasPrevPage={hasPrevPage}
			/>
		</>
	);
};

export default ProductsPage;
