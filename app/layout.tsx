// app/layout.tsx
import { Inter as FontSans } from "next/font/google";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";
import { CartProvider } from "@/hooks/use-cart";
import { Toaster } from "@/components/ui/sonner";
import { prisma } from "@/lib/prisma";

const fontSans = FontSans({
	subsets: ["latin"],
	variable: "--font-sans",
});

export const metadata: Metadata = {
	title: {
		default: "MyStore - Il tuo negozio online",
		template: "%s | MyStore",
	},
	description: "Scopri i migliori prodotti nel nostro e-commerce. Consegna veloce e prezzi competitivi.",
	keywords: ["e-commerce", "negozio online", "prodotti", "shopping"],
	authors: [{ name: "MyStore Team" }],
	creator: "MyStore",
	metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
	openGraph: {
		type: "website",
		locale: "it_IT",
		title: "MyStore - Il tuo negozio online",
		description: "Scopri i migliori prodotti nel nostro e-commerce",
		siteName: "MyStore",
	},
	twitter: {
		card: "summary_large_image",
		title: "MyStore - Il tuo negozio online",
		description: "Scopri i migliori prodotti nel nostro e-commerce",
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-video-preview': -1,
			'max-image-preview': 'large',
			'max-snippet': -1,
		},
	},
};

export const viewport: Viewport = {
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "white" },
		{ media: "(prefers-color-scheme: dark)", color: "black" },
	],
	width: "device-width",
	initialScale: 1,
};

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const categories = await prisma.category.findMany({
		orderBy: { name: "asc" },
	});

	return (
		<html lang="it" suppressHydrationWarning>
			<body
				className={cn(
					"min-h-screen bg-background font-sans antialiased",
					fontSans.variable
				)}>
				<ThemeProvider attribute="class" defaultTheme="system" enableSystem>
					<CartProvider>
						<Navbar categories={categories} />
						<main className="container flex-1 py-10 mx-auto">{children}</main>
						<Footer />
						<Toaster richColors position="top-center" />
					</CartProvider>
				</ThemeProvider>
			</body>
		</html>
	);
}
