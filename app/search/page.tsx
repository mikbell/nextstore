import Breadcrumbs from "@/components/breadcrumbs";
import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/product-card";
import { Suspense } from "react";
import ProductsSkeleton from "@/components/products-skeleton";

type SearchPageProps = {
	searchParams: Promise<{ query?: string; page?: string }>;
};

const ProductsList = async ({ query }: { query: string }) => {
	const products = await prisma.product.findMany({
		where: {
			OR: [{ name: { contains: query } }, { description: { contains: query } }],
		},

		take: 18,
	});

	if (products.length === 0) {
		return (
			<p className="mb-4 text-muted-foreground">Nessun prodotto trovato</p>
		);
	}
	return (
		<>
			<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
				{products.map((product) => (
					<ProductCard key={product.id} product={product} />
				))}
			</div>
		</>
	);
};

const SearchPage = async ({ searchParams }: SearchPageProps) => {
	const params = await searchParams;
	const query = params.query?.trim();

	const breadcrumbs = [
		{ label: "Home", href: "/" },
		{ label: "Cerca" },
		{ label: query ? `Risultati per "${query}"` : "No query" },
	];

	return (
		<div>
			<Breadcrumbs items={breadcrumbs} />

			<Suspense key={query || "no-query"} fallback={<ProductsSkeleton />}>
				{query ? (
					<ProductsList query={query} />
				) : (
					<p className="mb-4 text-muted-foreground">
						Nessuna query di ricerca fornita.
					</p>
				)}
			</Suspense>
		</div>
	);
};

export default SearchPage;
