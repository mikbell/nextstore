import { Menu } from "lucide-react";
import Link from "next/link";
import {
	Sheet,
	SheetContent,
	SheetTrigger,
	SheetHeader,
	SheetTitle,
	SheetClose,
} from "./ui/sheet";
import { Button } from "./ui/button";
import { Category } from "@prisma/client";

const MobileNavigation = ({ categories }: { categories: Category[] }) => {
	return (
		<Sheet>
			<SheetTrigger asChild className="md:hidden flex items-center">
				<Button variant="ghost" size="icon">
					<Menu />
				</Button>
			</SheetTrigger>

			<SheetContent side="right" className="w-[250px] p-0">
				<SheetHeader>
					<SheetTitle className="font-semibold text-xl">Menù</SheetTitle>
				</SheetHeader>

				<nav className="px-4 py-2">
					<ul className="flex flex-col gap-4">
						<li>
							<SheetClose asChild>
								<Link href="/">Home</Link>
							</SheetClose>
						</li>

						<li>
							<SheetClose asChild>
								<Link href="/products">Prodotti</Link>
							</SheetClose>
						</li>
					</ul>
					<div className="border-t my-4" />
					<SheetTitle className="mb-4 font-semibold text-xl">
						Categorie
					</SheetTitle>
					<ul className="flex flex-col gap-4">
						{categories.map((category: Category) => (
							<li key={category.id}>
								<SheetClose asChild>
									<Link href={`/category/${category.slug}`}>
										{category.name}
									</Link>
								</SheetClose>
							</li>
						))}
					</ul>
				</nav>
			</SheetContent>
		</Sheet>
	);
};
export default MobileNavigation;
