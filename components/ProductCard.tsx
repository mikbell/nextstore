"use client";

import React from "react";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";
import { Product } from "@/app/generated/prisma";
import {
	Card,
	CardHeader,
	CardTitle,
	CardDescription,
	CardFooter,
	CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const ProductCard = ({ product }: { product: Product }) => {
	return (
		<Link href={`/product/${product.slug}`}>
			<Card>
				{product.image && (
					<Image
						src={product.image}
						alt={product.name}
						className="object-cover rounded-t-xl w-full h-48"
						sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
						width={400}
						height={300}
					/>
				)}
				<CardContent>
					<CardHeader>
						<CardTitle>{product.name}</CardTitle>
						<CardDescription>{product.description}</CardDescription>
					</CardHeader>

					<CardFooter>
						<p className="font-bold">{formatPrice(product.price)}</p>
						<Button>Aggiungi al carrello</Button>
					</CardFooter>
				</CardContent>
			</Card>
		</Link>
	);
};

export default ProductCard;
