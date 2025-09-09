import { PrismaClient, Prisma } from "@/app/generated/prisma/client";

const prisma = new PrismaClient();

async function main() {
	// Delete all existing products and categories
	await prisma.product.deleteMany();
	await prisma.category.deleteMany();

	// Create categories and store them in variables to get their IDs
	const elettronica = await prisma.category.create({
		data: { name: "Elettronica", slug: "elettronica" },
	});
	const abbigliamento = await prisma.category.create({
		data: { name: "Abbigliamento", slug: "abbigliamento" },
	});
	const casaECucina = await prisma.category.create({
		data: { name: "Casa e cucina", slug: "casa-e-cucina" },
	});
	const libri = await prisma.category.create({
		data: { name: "Libri", slug: "libri" },
	});
	const giocattoli = await prisma.category.create({
		data: { name: "Giocattoli", slug: "giocattoli" },
	});

	// Define product data, including the 'slug' field and mapping the rating to the new fields
	const products: Prisma.ProductCreateInput[] = [
		{
			name: "Cuffie wireless",
			description: "Cuffie wireless con cancellazione del rumore",
			price: 299.99,
			image:
				"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
			slug: "cuffie-wireless",
			category: { connect: { id: elettronica.id } },
			inventory: 15
		},
		{
			name: "Smartwatch",
			description: "Smartwatch di ultima generazione",
			price: 149.99,
			image:
				"https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
			slug: "smartwatch",
			category: { connect: { id: elettronica.id } },
			inventory: 30
		},
		{
			name: "Zaino da trekking",
			description: "Zaino da trekking con portatile",
			price: 49.99,
			image:
				"https://images.unsplash.com/photo-1509762774605-f07235a08f1f?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
			slug: "zaino-da-trekking",
			category: { connect: { id: abbigliamento.id } },
			inventory: 0
		},
		{
			name: "Occhiali da sole",
			description: "Occhiali da sole con protezione UV",
			price: 89.99,
			image:
				"https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1760&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
			slug: "occhiali-da-sole",
			category: { connect: { id: abbigliamento.id } },
			inventory: 1
		},
		{
			name: "Fotocamera digitale",
			description: "Fotocamera digitale con alta risoluzione",
			price: 499.99,
			image:
				"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1364&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
			slug: "fotocamera-digitale",
			category: { connect: { id: elettronica.id } },
			inventory: 12
		},
	];

	// Create products using the defined data
	for (const product of products) {
		await prisma.product.create({
			data: product,
		});
	}

	console.log("Seeding completed successfully! 🚀");
}

main()
	.then(async () => {
		await prisma.$disconnect();
	})
	.catch(async (e) => {
		console.error("Seeding failed: 😢", e);
		await prisma.$disconnect();
		process.exit(1);
	});
