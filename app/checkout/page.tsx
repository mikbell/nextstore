"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ShoppingBag, CreditCard, Truck, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/utils";

export default function CheckoutPage() {
  const { cart } = useCart();

  if (cart.totalItems === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-4">
        <ShoppingBag className="h-24 w-24 text-muted-foreground" />
        <div className="space-y-2">
          <h1 className="text-2xl font-bold">Il tuo carrello è vuoto</h1>
          <p className="text-muted-foreground">
            Aggiungi alcuni prodotti prima di procedere al checkout.
          </p>
        </div>
        <Button asChild>
          <Link href="/products">Inizia a comprare</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <Button asChild variant="ghost" className="mb-4">
          <Link href="/cart">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Torna al carrello
          </Link>
        </Button>
        <h1 className="text-3xl font-bold">Checkout</h1>
      </div>

      {/* Coming Soon Notice */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border-blue-200 dark:border-blue-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-700 dark:text-blue-300">
            <CreditCard className="h-5 w-5" />
            Funzionalità in Sviluppo
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-blue-600 dark:text-blue-400">
            Il sistema di checkout è attualmente in fase di sviluppo e sarà disponibile presto!
          </p>
          
          <div className="grid sm:grid-cols-3 gap-4 mt-6">
            <div className="flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg">
              <Shield className="h-6 w-6 text-green-500" />
              <div>
                <p className="font-medium text-sm">Pagamenti Sicuri</p>
                <p className="text-xs text-muted-foreground">SSL e crittografia</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg">
              <Truck className="h-6 w-6 text-blue-500" />
              <div>
                <p className="font-medium text-sm">Spedizione Veloce</p>
                <p className="text-xs text-muted-foreground">2-3 giorni lavorativi</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg">
              <CreditCard className="h-6 w-6 text-purple-500" />
              <div>
                <p className="font-medium text-sm">Metodi di Pagamento</p>
                <p className="text-xs text-muted-foreground">Carte e PayPal</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Order Summary */}
      <div className="grid lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Riepilogo Ordine</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {cart.items.map((item) => (
                <div key={item.id} className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">{item.product.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatPrice(item.price)} × {item.quantity}
                    </p>
                  </div>
                  <p className="font-medium">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>
            
            <div className="border-t pt-4 space-y-2">
              <div className="flex justify-between">
                <span>Subtotale</span>
                <span>{formatPrice(cart.totalPrice)}</span>
              </div>
              <div className="flex justify-between">
                <span>Spedizione</span>
                <span className="text-green-600">Gratuita</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-2 border-t">
                <span>Totale</span>
                <span>{formatPrice(cart.totalPrice)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Prossimi Passi</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-primary/10 text-primary text-sm font-bold flex items-center justify-center">
                  1
                </div>
                <span>Informazioni di spedizione</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-muted text-muted-foreground text-sm font-bold flex items-center justify-center">
                  2
                </div>
                <span>Metodo di pagamento</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-muted text-muted-foreground text-sm font-bold flex items-center justify-center">
                  3
                </div>
                <span>Conferma ordine</span>
              </div>
            </div>
            
            <div className="pt-4">
              <Button asChild variant="outline" className="w-full">
                <Link href="/cart">
                  Torna al carrello per ora
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
