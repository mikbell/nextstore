import { getProductBySlug } from "@/lib/actions";
import Image from "next/image";
import { notFound } from "next/navigation";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
	Card,
	CardTitle,
	CardContent,
	CardFooter,
	CardHeader,
} from "@/components/ui/card";
import { sleep } from "@/lib/utils";
import Link from "next/link";
import Breadcrumbs from "@/components/breadcrumbs";
import AddToCartButton from "@/components/add-to-cart-button";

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
		<>
			<Breadcrumbs
				items={[
					{ label: "Prodotti", href: "/" },
					{
						label: product.category?.name ?? "",
						href: `/search/${product.category?.slug}`,
					},
					{ label: product.name },
				]}
			/>
			<Card className="overflow-hidden shadow-lg">
				<div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 p-6">
					{/* Immagine prodotto */}
					<div className="relative w-full h-64 md:h-80 lg:h-[500px]">
						{product.image && (
							<Image
								src={product.image}
								alt={product.name}
								className="object-cover rounded-xl shadow-md border border-muted w-full h-64 md:h-80 lg:h-[500px]"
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
								<Link href={`/search/${product.category?.slug}`}>
									<Badge variant="outline" className="mt-2 w-fit">
										{product.category.name}
									</Badge>
								</Link>
							)}
						</CardHeader>

						<CardContent className="p-0 mt-6">
							<p className="text-4xl font-bold tracking-wide">
								{formatPrice(product.price)}
							</p>

							<div className="mt-6 border-t border-b border-muted py-6">
								<h3 className="text-xl font-semibold mb-2">Descrizione</h3>
								<p className="leading-relaxed text-muted-foreground">
									{product.description}
								</p>
							</div>
						</CardContent>

						<CardFooter className="p-0 mt-6 flex-col gap-4">
							<CardTitle className="text-lg font-semibold">
								{product.inventory > 0 ? (
									<Badge variant="outline" className="w-fit text-green-500">
										Disponibilità: {product.inventory}
									</Badge>
								) : (
									<Badge variant="outline" className="w-fit text-red-500">
										Non disponibile
									</Badge>
								)}
							</CardTitle>

							<AddToCartButton product={product} className="w-full"/>
						</CardFooter>
					</div>
				</div>
			</Card>
		</>
	);
};

export default ProductPage;
