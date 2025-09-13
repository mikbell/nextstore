import type { Metadata } from "next";
import CartPage from "./cart-page";

export const metadata: Metadata = {
  title: "Carrello",
  description: "Visualizza e gestisci i prodotti nel tuo carrello",
};

export default function Cart() {
  return <CartPage />;
}
