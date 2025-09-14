import Breadcrumbs from "@/components/breadcrumbs";
import CategorySidebar from "@/components/category-sidebar";
import ProductsPagination from "@/components/products-pagination";
import { prisma } from "@/lib/prisma";

type SearchLayoutProps = {
	breadcrumbs: { label: string; href?: string }[];
	categories: {
		id: string;
		name: string;
		slug: string;
		createdAt: Date;
		updatedAt: Date;
	}[];
	activeCategory?: string;
	sidebar?: React.ReactNode;
	children: React.ReactNode;
	searchParams?: Record<string, string | undefined>;
	total?: number;
	pageUri?: string;
};

const pageSize = 18;

const SearchLayout = async ({
	breadcrumbs,
	categories,
	activeCategory,
	sidebar,
	children,
	searchParams,
	total: passedTotal,
	pageUri = "/search",
}: SearchLayoutProps) => {
	const page = Number(searchParams?.page) || 1;

	// Use passed total or fallback to counting all products
	const total = passedTotal ?? (await prisma.product.count());

	const totalPages = Math.ceil(total / pageSize);
	const hasPrevPage = page > 1;
	const hasNextPage = page < totalPages;

	return (
		<>
			{/* Breadcrumbs */}
			<Breadcrumbs items={breadcrumbs} />

			{/* Sidebar filtri o ordinamento */}
			{sidebar && <div className="mt-4">{sidebar}</div>}

			<div className="mt-8 flex gap-6">
				{/* Sidebar categorie */}
				<CategorySidebar
					categories={categories}
					activeCategory={activeCategory ?? ""}
				/>

				{/* Contenuto principale */}
				<div className="flex-1">{children}</div>
			</div>

			{/* Paginazione */}
			<ProductsPagination
				page={page}
				pageUri={pageUri}
				totalPages={totalPages}
				hasNextPage={hasNextPage}
				hasPrevPage={hasPrevPage}
				searchParams={searchParams ?? {}}
			/>
		</>
	);
};

export default SearchLayout;
