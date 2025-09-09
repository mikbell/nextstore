"use server";

import { prisma } from "./prisma";

export const getProductBySlug = async (slug: string) => {
	const product = await prisma.product.findUnique({
		where: { slug },
		include: { category: true },
	});

	if (!product) return null;

	return product;
};
