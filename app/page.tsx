import { prisma } from "@/lib/prisma";
import ProductsPagination from "@/components/ProductsPagination";
import { Suspense } from "react";
import ProductsSkeleton from "@/components/ProductsSkeleton";
import ProductsList from "@/components/ProductsList";

// Tipo standard per i searchParams in Next.js 13+
interface HomeProps {
	searchParams: {
		page?: string;
	};
}

const pageSize = 3;

const Home = async ({ searchParams }: HomeProps) => {
	const page = Number(searchParams.page) || 1;
	const total = await prisma.product.count();

	const totalPages = Math.ceil(total / pageSize);
	const hasPrevPage = page > 1;
	const hasNextPage = page < totalPages;

	return (
		<main className="container mx-auto p-4">
			<h1 className="text-3xl font-bold mb-6">Home</h1>
			<Suspense key={page} fallback={<ProductsSkeleton />}>
				<ProductsList page={page} pageSize={pageSize} />
			</Suspense>
			<ProductsPagination
				page={page}
				totalPages={totalPages}
				hasNextPage={hasNextPage}
				hasPrevPage={hasPrevPage}
			/>
		</main>
	);
};

export default Home;
