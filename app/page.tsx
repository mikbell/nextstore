import Link from "next/link";
import { Button } from "@/components/ui/button";
import FeaturedProducts from "@/components/featured-products";
import FeaturedCategories from "@/components/featured-categories";

const HomePage = async () => {
	return (
		<div className="space-y-12">
			<section className="relative h-[400px] bg-gradient-to-r from-indigo-600 to-purple-600 text-white flex flex-col items-center justify-center rounded-2xl shadow-lg px-6 text-center">
				<h1 className="text-4xl font-bold mb-4">Benvenuto su Nextstore!</h1>
				<p className="text-lg mb-6 max-w-xl">
					Scopri le ultime novità e le offerte speciali sui nostri prodotti.
				</p>
				<Button asChild size="lg" variant="secondary" className="cursor-pointer">
					<Link href="/products">Vai ai prodotti</Link>
				</Button>
			</section>

			<FeaturedCategories />

			<FeaturedProducts />
		</div>
	);
};

export default HomePage;
