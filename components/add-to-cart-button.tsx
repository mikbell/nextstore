"use client";

import { Plus, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import { Product } from "@prisma/client";
import { cn } from "@/lib/utils"; // oppure usa clsx se preferisci

type AddToCartButtonProps = React.ComponentProps<typeof Button> & {
	product: Product;
};

const AddToCartButton = ({
	product,
	className,
	...props
}: AddToCartButtonProps) => {
	const { addItem, isInCart } = useCart();

	const handleAddToCart = (e: React.MouseEvent) => {
		e.preventDefault();
		e.stopPropagation();
		addItem(product);
	};

	return (
		<Button
			{...props}
			size="sm"
			variant={isInCart(product.id) ? "secondary" : "default"}
			onClick={handleAddToCart}
			disabled={product.inventory === 0}
			className={cn("flex items-center gap-2 min-w-[120px]", className)}>
			{isInCart(product.id) ? (
				<div className="flex gap-2 items-center">
					<Plus className="h-4 w-4" />
					Aggiungi altro
				</div>
			) : (
				<div className="flex gap-2 items-center">
					<ShoppingCart className="h-4 w-4" />
					Al carrello
				</div>
			)}
		</Button>
	);
};

export default AddToCartButton;
