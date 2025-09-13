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
		<section>
			<h2 className="text-2xl font-bold mb-6">Categorie in evidenza</h2>
			<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
				{categories.map((category) => (
					<Link
						key={category.id}
						href={`/search/${category.slug}`}
						className="hover:shadow-md transition-shadow cursor-pointer">
						<Card>
							<CardHeader>
								<CardTitle className="text-center">{category.name}</CardTitle>
							</CardHeader>
						</Card>
					</Link>
				))}
			</div>
		</section>
	);
};

export default FeaturedCategories;
