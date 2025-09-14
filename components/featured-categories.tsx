// components/featured-categories.tsx
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";

const FeaturedCategories = async () => {
	const categories = await prisma.category.findMany({
		take: 6,
		orderBy: { name: "asc" },
	});

	return (
		<section className="mt-10">
			<h2 className="text-2xl font-bold mb-6 text-center md:text-left">
				Categorie in evidenza
			</h2>

			<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
				{categories.map((category) => (
					<Link
						key={category.id}
						href={`/search?category=${category.slug}`}
						className="group block">
						<Card className="min-h-[5rem] flex items-center justify-center transition-all hover:shadow-lg hover:scale-[1.03]">
							<CardHeader className="p-2">
								<CardTitle className="text-center text-sm md:text-base group-hover:text-chart-1 transition-colors">
									{category.name}
								</CardTitle>
							</CardHeader>
						</Card>
					</Link>
				))}
			</div>
		</section>
	);
};

export default FeaturedCategories;
