import Breadcrumbs from "@/components/breadcrumbs";
import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/product-card";
import { Suspense } from "react";
import ProductsSkeleton from "@/components/products-skeleton";
import { sleep } from "@/lib/utils";
import { notFound } from "next/navigation";
import SortSidebar from "@/components/sort-sidebar";

type CategoryPageProps = {
	params: Promise<{ slug: string }>;
	searchParams: { sort?: string };
};

const ProductsList = async ({
	slug,
	sort,
}: {
	slug: string;
	sort?: string;
}) => {
	const sortOptions = {
		"price-asc": { price: "asc" as const },
		"price-desc": { price: "desc" as const },
		"name-asc": { name: "asc" as const },
		"name-desc": { name: "desc" as const },
		newest: { createdAt: "desc" as const },
		oldest: { createdAt: "asc" as const },
	};
	const orderBy = sort
		? sortOptions[sort as keyof typeof sortOptions]
		: undefined;

	const products = await prisma.product.findMany({
		where: {
			category: { slug },
		},
		...(orderBy ? { orderBy } : {}),
		take: 18,
	});
	await sleep(2000);

	if (products.length === 0) {
		return (
			<p className="mb-4 text-muted-foreground">Nessun prodotto trovato</p>
		);
	}
	return (
		<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
			{products.map((product) => (
				<ProductCard key={product.id} product={product} />
			))}
		</div>
	);
};

const CategoryPage = async ({ params, searchParams }: CategoryPageProps) => {
	const { slug } = await params;
	const sort = searchParams.sort || "newest"; // Valore di default

	const category = await prisma.category.findUnique({
		where: { slug },
		select: { name: true, slug: true },
	});

	if (!category) {
		notFound();
	}

	const breadcrumbs = [{ label: "Prodotti", href: "/" }, { label: category.name }];

	const sortDisplayNames: Record<string, string> = {
		"price-asc": "Prezzo: dal più basso",
		"price-desc": "Prezzo: dal più alto",
		"name-asc": "Nome: A-Z",
		"name-desc": "Nome: Z-A",
		newest: "Più recente",
		oldest: "Più vecchio",
	};

	return (
		<>
			<Breadcrumbs items={breadcrumbs} />
			<SortSidebar
				category={category}
				sort={sort}
				sortDisplayNames={sortDisplayNames}
				slug={slug}
			/>

			<Suspense key={slug + sort} fallback={<ProductsSkeleton />}>
				<ProductsList slug={slug} sort={sort} />
			</Suspense>
		</>
	);
};

export default CategoryPage;
