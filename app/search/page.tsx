import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/product-card";
import { Suspense } from "react";
import ProductsSkeleton from "@/components/products-skeleton";
import SearchLayout from "./layout";
import SortSidebar from "@/components/sort-sidebar";
import { Prisma } from "@prisma/client";

interface SearchPageProps {
	searchParams: Promise<{
		query?: string;
		category?: string;
		page?: string;
		sort?: string;
	}>;
}

interface ProductsListProps {
	query?: string | undefined;
	category?: string | undefined;
	page: number;
	pageSize: number;
	sort?: string;
	total: number;
}

const sortOptions = {
	"price-asc": { price: "asc" as const },
	"price-desc": { price: "desc" as const },
	"name-asc": { name: "asc" as const },
	"name-desc": { name: "desc" as const },
	newest: { createdAt: "desc" as const },
	oldest: { createdAt: "asc" as const },
};

const sortDisplayNames: Record<string, string> = {
	"price-asc": "Prezzo: dal più basso",
	"price-desc": "Prezzo: dal più alto",
	"name-asc": "Nome: A-Z",
	"name-desc": "Nome: Z-A",
	newest: "Più recente",
	oldest: "Più vecchio",
};

const pageSize = 18;

const ProductsList = async ({
	query,
	category,
	page = 1,
	pageSize = 18,
	sort,
	total,
}: ProductsListProps) => {
	const skip = (page - 1) * pageSize;
	const orderBy = sort
		? sortOptions[sort as keyof typeof sortOptions]
		: undefined;

	// Build where clause (category + search query)
	const whereClause: Prisma.ProductWhereInput = {};
	if (category) whereClause.category = { slug: category };
	if (query?.trim()) {
		whereClause.OR = [
			{ name: { contains: query.trim() } },
			{ description: { contains: query.trim() } },
		];
	}

	// Solo i prodotti, niente count qui ✅
	const products = await prisma.product.findMany({
		where: whereClause,
		include: { category: true },
		...(orderBy ? { orderBy } : {}),
		skip,
		take: pageSize,
	});

	if (products.length === 0) {
		let message = "Nessun prodotto trovato";
		if (query && category)
			message = `Nessun prodotto trovato per "${query}" in questa categoria.`;
		else if (query) message = `Nessun prodotto trovato per "${query}".`;
		else if (category) message = "Nessun prodotto trovato in questa categoria.";

		return (
			<div className="mt-4 rounded-xl border border-dashed p-6 text-center text-muted-foreground">
				{message}
			</div>
		);
	}

	return (
		<div>
			<p className="mb-4 text-muted-foreground">
				Mostrando {products.length} di {total} prodotti
			</p>
			<div className="grid grid-cols-1 gap-x-4 gap-y-16 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
				{products.map((product) => (
					<ProductCard key={product.id} product={product} />
				))}
			</div>
		</div>
	);
};

const SearchPage = async ({ searchParams }: SearchPageProps) => {
	const params = await searchParams;
	const query = params.query?.trim();
	const category = params.category;
	const page = Number(params.page) || 1;
	const sort = params.sort || "newest";

	const categories = await prisma.category.findMany();

	// Build whereClause una volta sola ✅
	const whereClause: Prisma.ProductWhereInput = {};
	if (category) whereClause.category = { slug: category };
	if (query) {
		whereClause.OR = [
			{ name: { contains: query } },
			{ description: { contains: query } },
		];
	}

	// Calcolo totale (lo passo giù a ProductsList)
	const total = await prisma.product.count({ where: whereClause });

	// Ottieni info categoria per breadcrumbs
	let categoryInfo = null;
	if (category) {
		categoryInfo = await prisma.category.findUnique({
			where: { slug: category },
			select: { name: true, slug: true },
		});
	}

	// Costruisci breadcrumbs dinamici
	const breadcrumbs = [{ label: "Home", href: "/" }];
	if (query && category && categoryInfo) {
		breadcrumbs.push(
			{ label: "Cerca", href: "/search" },
			{ label: categoryInfo.name, href: `/search?category=${category}` },
			{ label: `Risultati per "${query}"`, href: `/search?query=${query}` } // Add the href property
		);
	} else if (query) {
		breadcrumbs.push({ label: "Cerca", href: `/search?query=${query}` }); // Add the href property
	} else if (category && categoryInfo) {
		breadcrumbs.push({
			label: "Prodotti",
			href: `/categories/${categoryInfo.slug}`,
		}); // Add the href property
	} else {
		breadcrumbs.push({ label: "Cerca", href: "/search" });
	}

	const shouldShowProducts = query || category;

	return (
		<SearchLayout
			breadcrumbs={breadcrumbs}
			categories={categories}
			activeCategory={category || ""}
			searchParams={params}
			total={total}
			sidebar={
				shouldShowProducts ? (
					<SortSidebar
						query={query ?? undefined}
						category={category}
						categoryName={categoryInfo?.name}
						sort={sort}
						sortDisplayNames={sortDisplayNames}
						currentPage={page}
					/>
				) : undefined
			}>
			<Suspense
				key={`${query || "no-query"}-${
					category || "no-category"
				}-${page}-${sort}`}
				fallback={<ProductsSkeleton />}>
				{shouldShowProducts ? (
					<ProductsList
						query={query}
						category={category}
						page={page}
						pageSize={pageSize}
						sort={sort}
						total={total}
					/>
				) : (
					<div className="mt-4 rounded-xl border border-dashed p-6 text-center text-muted-foreground">
						Seleziona una categoria o inserisci una query di ricerca per vedere
						i prodotti.
					</div>
				)}
			</Suspense>
		</SearchLayout>
	);
};

export default SearchPage;
