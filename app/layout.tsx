import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "NextShop",
	description: "Ecommerce built with Next.js, Prisma, and Tailwind CSS",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="it">
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
				<header className="flex items-center justify-between p-4 border-b">
					<Link href="/">
						<h1 className="text-3xl font-bold hover:shadow-xl transition-all duration-300 p-1 rounded-xl hover:text-neutral-700">
							NextShop
						</h1>
					</Link>
					<nav>
						<Link href="/" className="mr-4 hover:underline">
							Home
						</Link>
						<Link href="/products" className="hover:underline">
							Prodotti
						</Link>
					</nav>
				</header>
				<main className="min-h-screen bg-background">{children}</main>
			</body>
		</html>
	);
}
