// components/navbar.tsx

"use client";
import Link from "next/link";
import DesktopNavigation from "./desktop-navigation";
import MobileNavigation from "./mobile-navigation";
import CartDropdown from "./cart-dropdown";
import ModeToggle from "./mode-toggle";
import SearchInput from "./search-input";

type Category = {
	id: string;
	name: string;
	slug: string;
	createdAt: Date;
	updatedAt: Date;
};

type NavbarProps = {
	categories: Category[];
};

const Navbar = ({ categories }: NavbarProps) => {
	return (
		<header className="border-b bg-background">
			<div className="container flex h-16 items-center justify-between mx-auto">
				<div className="flex items-center gap-6">
					<Link href="/" className="flex items-center space-x-2">
						<span className="font-bold text-xl">Nextstore</span>
					</Link>

					{/* Desktop Navigation */}
					<DesktopNavigation categories={categories} />
				</div>

				<div className="flex items-center gap-2">
					<SearchInput />

					<CartDropdown />

					<ModeToggle />

					{/* Mobile Sheet Navigation */}
					<MobileNavigation categories={categories} />
				</div>
			</div>
		</header>
	);
};

export default Navbar;
