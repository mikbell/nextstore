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
		<NavigationMenu className="hidden md:flex">
			<NavigationMenuList>
				<NavigationMenuItem>
					<NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
						<Link href="/">Home</Link>
					</NavigationMenuLink>
				</NavigationMenuItem>

				<NavigationMenuItem>
					<NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
						<Link href="/products">Tutti i prodotti</Link>
					</NavigationMenuLink>
				</NavigationMenuItem>

				<NavigationMenuItem>
					<NavigationMenuTrigger>Categorie</NavigationMenuTrigger>
					<NavigationMenuContent>
						<div className="flex flex-col min-w-[200px] p-2">
							{categories.map((category) => (
								<NavigationMenuLink asChild key={category.id}>
									<Link
										href={`/search/${category.slug}`}
										className="p-2 hover:bg-muted rounded-md transition-colors">
										{category.name}
									</Link>
								</NavigationMenuLink>
							))}
						</div>
					</NavigationMenuContent>
				</NavigationMenuItem>
			</NavigationMenuList>
		</NavigationMenu>
	);
};

export default DesktopNavigation;
