import { getProductBySlug } from "@/lib/actions";
import Image from "next/image";
import { notFound } from "next/navigation";
import { formatPrice, sleep } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
	Card,
	CardTitle,
	CardContent,
	CardFooter,
	CardHeader,
} from "@/components/ui/card";
import { ShoppingCart } from "lucide-react";

export const generateMetadata = async ({
	params,
}: {
	params: Promise<{ slug: string }>;
}) => {
	const { slug } = await params;
	const product = await getProductBySlug(slug);

	if (!product) {
		return {};
	}

	return {
		title: product.name,
		description: product.description,
		openGraph: {
			title: product.name,
			description: product.description,
			images: [
				{
					url: product.image,
					width: 800,
					height: 600,
				},
			],
		},
	};
};

const ProductPage = async ({
	params,
}: {
	params: Promise<{ slug: string }>;
}) => {
	const { slug } = await params;

	const product = await getProductBySlug(slug);
	if (!product) {
		notFound();
	}

	await sleep(3000);

	return (
		<div className="container mx-auto px-4 py-8">
			<Card className="overflow-hidden shadow-lg">
				<div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 p-6">
					{/* Immagine prodotto */}
					<div className="relative w-full h-64 md:h-80 lg:h-[500px]">
						{product.image && (
							<Image
								src={product.image}
								alt={product.name}
								className="object-cover rounded-xl shadow-md border border-gray-200 w-full h-64 md:h-80 lg:h-[500px]"
								fill
								priority
								sizes="(max-width: 768px) 100vw, 50vw"
							/>
						)}
					</div>

					{/* Dettagli prodotto */}
					<div className="flex flex-col justify-between">
						<CardHeader className="p-0">
							<CardTitle className="text-2xl font-bold">
								{product.name}
							</CardTitle>
							{product.category?.name && (
								<Badge variant="outline" className="mt-2 w-fit">
									{product.category.name}
								</Badge>
							)}
						</CardHeader>

						<CardContent className="p-0 mt-6">
							<p className="text-4xl font-bold text-gray-800 tracking-wide">
								{formatPrice(product.price)}
							</p>

							<div className="mt-6 border-t border-b border-gray-200 py-6">
								<h3 className="text-xl font-semibold text-gray-800 mb-2">
									Descrizione
								</h3>
								<p className="text-gray-600 leading-relaxed">
									{product.description}
								</p>
							</div>
						</CardContent>

						<CardFooter className="p-0 mt-6 flex-col gap-4">
							<CardTitle className="text-lg font-semibold">
								{product.inventory > 0
									? <Badge variant="outline" className="w-fit text-green-500">Disponibilità: {product.inventory}</Badge>
									: <Badge variant="outline" className="w-fit text-red-500">Non disponibile</Badge>}
							</CardTitle>

							<Button disabled={product.inventory === 0} className="w-full text-lg py-3">
								{ product.inventory > 0 ? <ShoppingCart className="mr-2" /> : "" }
								{ product.inventory > 0 ?"Aggiungi al carrello" : "Non disponibile" }
							</Button>
						</CardFooter>
					</div>
				</div>
			</Card>
		</div>
	);
};

export default ProductPage;
