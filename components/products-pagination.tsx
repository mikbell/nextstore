"use client"; // Questo componente usa hook e interattività

import {
	Pagination,
	PaginationContent,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
	PaginationEllipsis,
} from "@/components/ui/pagination";
import { useMemo } from "react";

interface Props {
	page: number;
	pageUri: string;
	totalPages: number;
	hasNextPage: boolean;
	hasPrevPage: boolean;
	searchParams?: Record<string, string | undefined>;
}

// Funzione helper per generare i numeri di pagina da mostrare
const generatePagination = (currentPage: number, totalPages: number) => {
	if (totalPages <= 7) {
		return Array.from({ length: totalPages }, (_, i) => i + 1);
	}

	if (currentPage <= 3) {
		return [1, 2, 3, 4, "...", totalPages - 1, totalPages];
	}

	if (currentPage >= totalPages - 2) {
		return [
			1,
			2,
			"...",
			totalPages - 3,
			totalPages - 2,
			totalPages - 1,
			totalPages,
		];
	}

	return [
		1,
		"...",
		currentPage - 1,
		currentPage,
		currentPage + 1,
		"...",
		totalPages,
	];
};

// Helper function to build URL with preserved search parameters
const buildUrl = (baseUri: string, pageNum: number, searchParams?: Record<string, string | undefined>) => {
	if (!searchParams) {
		return `${baseUri}/?page=${pageNum}`;
	}
	
	const params = new URLSearchParams();
	params.set("page", pageNum.toString());
	
	// Add other search parameters while preserving them
	Object.entries(searchParams).forEach(([key, value]) => {
		if (value && key !== "page") {
			params.set(key, value);
		}
	});
	
	return `${baseUri}?${params.toString()}`;
};

export default function ProductsPagination({
	page,
	pageUri,
	totalPages,
	hasNextPage,
	hasPrevPage,
	searchParams,
}: Props) {
	const paginationRange = useMemo(
		() => generatePagination(page, totalPages),
		[page, totalPages]
	);

	return (
		<Pagination className="mt-8">
			<PaginationContent>
				{/* Pulsante Previous */}
				<PaginationItem>
					{hasPrevPage ? (
						<PaginationPrevious href={buildUrl(pageUri, page - 1, searchParams)} />
					) : (
						<PaginationPrevious
                            href={buildUrl(pageUri, page - 1, searchParams)}
							className="pointer-events-none text-muted-foreground"
							aria-disabled
                            aria-label="Go to previous page"
						/>
					)}
				</PaginationItem>

				{/* Numeri di pagina */}
				{paginationRange.map((pageNumber, index) =>
					typeof pageNumber === "string" ? (
						<PaginationItem key={`${pageNumber}-${index}`}>
							<PaginationEllipsis />
						</PaginationItem>
					) : (
						<PaginationItem key={pageNumber}>
							<PaginationLink
								href={buildUrl(pageUri, pageNumber, searchParams)}
								isActive={page === pageNumber}>
								{pageNumber}
							</PaginationLink>
						</PaginationItem>
					)
				)}

				{/* Pulsante Next */}
				<PaginationItem>
					{hasNextPage ? (
						<PaginationNext href={buildUrl(pageUri, page + 1, searchParams)} />
					) : (
						<PaginationNext
                            href={buildUrl(pageUri, page + 1, searchParams)}
							className="pointer-events-none text-muted-foreground"
							aria-disabled
						/>
					)}
				</PaginationItem>
			</PaginationContent>
		</Pagination>
	);
}
