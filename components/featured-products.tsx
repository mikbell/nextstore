// components/featured-products.tsx
import { prisma } from "@/lib/prisma";
import { Suspense } from "react";
import ProductsSkeleton from "@/components/products-skeleton";
import ProductsList from "@/components/products-list";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const pageSize = 8;

const FeaturedProducts = async () => {
	const featuredProducts = await prisma.product.findMany({
		take: pageSize,
		orderBy: { createdAt: "desc" },
		include: { category: true },
	});

	return (
		<section>
			<h2 className="text-2xl font-bold mb-6">Novità</h2>
			<Suspense fallback={<ProductsSkeleton />}>
				<ProductsList
					page={1}
					pageSize={pageSize}
					products={featuredProducts}
				/>
			</Suspense>
			<div className="flex justify-center mt-6">
				<Button asChild variant="outline">
					<Link href="/products">Vedi tutti i prodotti</Link>
				</Button>
			</div>
		</section>
	);
};

export default FeaturedProducts;
