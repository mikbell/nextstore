import Link from "next/link";
import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
} from "./ui/navigation-menu";
import { navigationMenuTriggerStyle } from "./ui/navigation-menu";
import { Category } from "@prisma/client";

const DesktopNavigation = ({ categories }: { categories: Category[] }) => {
	return (
		<div className="mx-auto max-w-7xl px-4">
			<NavigationMenu className="hidden md:flex">
				<NavigationMenuList>
					{/* Home */}
					<NavigationMenuItem>
						<NavigationMenuLink
							asChild
							className={navigationMenuTriggerStyle()}>
							<Link href="/">Home</Link>
						</NavigationMenuLink>
					</NavigationMenuItem>

					{/* Tutti i prodotti */}
					<NavigationMenuItem>
						<NavigationMenuLink
							asChild
							className={navigationMenuTriggerStyle()}>
							<Link href="/products">Tutti i prodotti</Link>
						</NavigationMenuLink>
					</NavigationMenuItem>

					{/* Categorie */}
					<NavigationMenuItem>
						<NavigationMenuTrigger>Categorie</NavigationMenuTrigger>
						<NavigationMenuContent className="left-1/2 -translate-x-1/2 min-w-[300px] p-4 rounded-xl shadow-lg bg-popover">
							<div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
								{categories.map((category) => (
									<NavigationMenuLink asChild key={category.id}>
										<Link
											href={`/search?category=${category.slug}`}
											className="block p-2 rounded-md hover:bg-muted hover:text-primary transition-colors text-sm font-medium">
											{category.name}
										</Link>
									</NavigationMenuLink>
								))}
							</div>
						</NavigationMenuContent>
					</NavigationMenuItem>
				</NavigationMenuList>
			</NavigationMenu>
		</div>
	);
};

export default DesktopNavigation;
