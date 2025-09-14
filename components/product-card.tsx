"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { Product, Category } from "@prisma/client";
import {
	Card,
	CardHeader,
	CardTitle,
	CardFooter,
	CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/hooks/use-cart";
import AddToCartButton from "./add-to-cart-button";

interface ProductWithCategory extends Product {
	category: Category | null;
}

const ProductCard = ({ product }: { product: ProductWithCategory }) => {
	const { getItemQuantity } = useCart();
	const quantity = getItemQuantity(product.id);

	if (!product) return null;

	const handleCategoryClick = () => {
		window.location.href = `/search/${product.category?.slug}`;
	};
	return (
		<Card className="group hover:shadow-lg transition-all duration-200 hover:-translate-y-1 relative overflow-hidden">
			<Link href={`/product/${product.slug}`} className="block">
				<div className="relative">
					{product.image && (
						<div className="relative aspect-[4/3] overflow-hidden">
							<Image
								src={product.image}
								alt={product.name}
								fill
								className="object-cover transition-transform duration-200 group-hover:scale-105"
								sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
							/>
						</div>
					)}

					{/* Stock indicator */}
					{product.inventory > 0 ? (
						<Badge
							variant="secondary"
							className="absolute top-2 left-2 text-xs">
							Disponibile
						</Badge>
					) : (
						<Badge
							variant="destructive"
							className="absolute top-2 left-2 text-xs">
							Esaurito
						</Badge>
					)}

					{/* Cart indicator */}
					{quantity > 0 && (
						<Badge
							variant="default"
							className="absolute top-2 right-2 text-xs min-w-[20px] h-5 flex items-center justify-center">
							{quantity}
						</Badge>
					)}
				</div>

				<CardContent className="p-4">
					<CardHeader className="flex-row items-center justify-between">
						<CardTitle className="text-base font-semibold line-clamp-2 hover:text-primary group-hover:text-chart-1 transition-colors">
							{product.name}
						</CardTitle>

						{product.category && (
							<Badge
								variant="secondary"
								className="text-xs hover:text-chart-1 transition-colors"
								onClick={handleCategoryClick}>
								{product.category.name}
							</Badge>
						)}
					</CardHeader>
				</CardContent>
			</Link>

			<CardFooter className="p-4 pt-0 flex items-center justify-between">
				<div className="flex flex-col">
					<p className="text-lg font-bold text-primary">
						{formatPrice(product.price)}
					</p>
					{product.inventory <= 5 && product.inventory > 0 && (
						<p className="text-xs text-amber-600">
							Solo {product.inventory} rimasti
						</p>
					)}
				</div>

				<AddToCartButton product={product} />
			</CardFooter>
		</Card>
	);
};

export default ProductCard;
