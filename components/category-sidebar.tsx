import Link from "next/link";
import { Suspense } from "react";
import { Category } from "@prisma/client";

interface CategorySidebarProps {
	categories?: Category[];
	activeCategory: string;
}

const CategorySidebar = ({
	categories,
	activeCategory,
}: CategorySidebarProps) => {
	return (
		<Suspense fallback={<div>Loading...</div>}>
			<aside className="hidden md:block">
				<nav aria-label="Categorie">
					<ul className="flex flex-col gap-1">
						{categories?.map((cat) => (
							<li key={cat.id}>
								<Link
									href={`/search?category=${cat.slug}`}
									className={`block rounded-xl px-4 py-2 transition-colors hover:bg-muted ${
										cat.slug === activeCategory ? "bg-muted font-semibold" : ""
									}`}>
									{cat.name}
								</Link>
							</li>
						))}
					</ul>
				</nav>
			</aside>
		</Suspense>
	);
};

export default CategorySidebar;
