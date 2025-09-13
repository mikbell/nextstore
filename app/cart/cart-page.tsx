"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
	const { cart, updateQuantity, removeItem, clearCart } = useCart();

	if (cart.totalItems === 0) {
		return (
			<div className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-4">
				<ShoppingBag className="h-24 w-24 text-muted-foreground" />
				<div className="space-y-2">
					<h1 className="text-2xl font-bold">Il tuo carrello è vuoto</h1>
					<p className="text-muted-foreground">
						Non hai ancora aggiunto nessun prodotto al carrello.
					</p>
				</div>
				<div className="flex gap-4">
					<Button asChild>
						<Link href="/products">Inizia a comprare</Link>
					</Button>
					<Button asChild variant="outline">
						<Link href="/">Torna alla home</Link>
					</Button>
				</div>
			</div>
		);
	}

	return (
		<div className="space-y-8">
			{/* Header */}
			<div className="flex items-center justify-between">
				<div>
					<Button asChild variant="ghost" className="mb-4">
						<Link href="/products" className="flex items-center gap-2">
							<ArrowLeft className="h-4 w-4 mr-2" />
							Continua a comprare
						</Link>
					</Button>
					<h1 className="text-3xl font-bold">Carrello ({cart.totalItems})</h1>
				</div>

				<Button
					variant="destructive"
					onClick={clearCart}
					className="hidden sm:flex items-center gap-2">
					<Trash2 className="h-4 w-4 mr-2" />
					<span>Svuota carrello</span>
				</Button>
			</div>

			<div className="grid lg:grid-cols-3 gap-8">
				{/* Cart Items */}
				<div className="lg:col-span-2 space-y-4">
					{cart.items.map((item) => (
						<Card key={item.id}>
							<CardContent className="p-6">
								<div className="flex flex-col sm:flex-row gap-4">
									{/* Product Image */}
									{item.product.image && (
										<div className="relative h-32 w-full sm:w-32 flex-shrink-0">
											<Link href={`/product/${item.product.slug}`}>
												<Image
													src={item.product.image}
													alt={item.product.name}
													fill
													className="object-cover rounded-md"
													sizes="128px"
												/>
											</Link>
										</div>
									)}

									<div className="flex-1 space-y-4">
										{/* Product Info */}
										<div>
											<Link
												href={`/product/${item.product.slug}`}
												className="font-semibold hover:text-primary transition-colors">
												{item.product.name}
											</Link>
											{item.product.description && (
												<p className="text-sm text-muted-foreground mt-1 line-clamp-2">
													{item.product.description}
												</p>
											)}
											<p className="text-lg font-bold text-primary mt-2">
												{formatPrice(item.price)}
											</p>
										</div>

										{/* Quantity Controls and Remove */}
										<div className="flex items-center justify-between">
											<div className="flex items-center space-x-3">
												<Button
													variant="outline"
													size="icon"
													onClick={() =>
														updateQuantity(item.productId, item.quantity - 1)
													}>
													<Minus className="h-4 w-4" />
												</Button>
												<span className="w-12 text-center font-medium">
													{item.quantity}
												</span>
												<Button
													variant="outline"
													size="icon"
													onClick={() =>
														updateQuantity(item.productId, item.quantity + 1)
													}>
													<Plus className="h-4 w-4" />
												</Button>
											</div>

											<div className="flex items-center gap-4">
												<p className="text-lg font-semibold">
													{formatPrice(item.price * item.quantity)}
												</p>
												<Button
													variant="ghost"
													size="icon"
													onClick={() => removeItem(item.productId)}
													className="text-destructive hover:text-destructive">
													<Trash2 className="h-4 w-4" />
												</Button>
											</div>
										</div>
									</div>
								</div>
							</CardContent>
						</Card>
					))}

					{/* Mobile Clear Cart Button */}
					<Button
						variant="destructive"
						onClick={clearCart}
						className="w-full sm:hidden">
						<Trash2 className="h-4 w-4 mr-2" />
						Svuota carrello
					</Button>
				</div>

				{/* Order Summary */}
				<div className="lg:col-span-1">
					<Card className="sticky top-4">
						<CardHeader>
							<CardTitle>Riepilogo ordine</CardTitle>
						</CardHeader>
						<CardContent className="space-y-4">
							<div className="space-y-2">
								<div className="flex justify-between">
									<span>Subtotale ({cart.totalItems} prodotti)</span>
									<span>{formatPrice(cart.totalPrice)}</span>
								</div>
								<div className="flex justify-between">
									<span>Spedizione</span>
									<span className="text-green-600">Gratuita</span>
								</div>
								<Separator />
								<div className="flex justify-between text-lg font-bold">
									<span>Totale</span>
									<span>{formatPrice(cart.totalPrice)}</span>
								</div>
							</div>

							<div className="space-y-2">
								<Button asChild className="w-full" size="lg">
									<Link href="/checkout">Procedi al checkout</Link>
								</Button>
								<Button asChild variant="outline" className="w-full">
									<Link href="/products" className="flex items-center gap-2">
										Continua a comprare
									</Link>
								</Button>
							</div>

							{/* Trust Signals */}
							<div className="text-center space-y-2 pt-4 text-sm text-muted-foreground">
								<p>✓ Spedizione gratuita sopra i €50</p>
								<p>✓ Reso gratuito entro 30 giorni</p>
								<p>✓ Pagamento sicuro al 100%</p>
							</div>
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	);
}
