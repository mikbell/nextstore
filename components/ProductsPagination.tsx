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
	totalPages: number;
	hasNextPage: boolean;
	hasPrevPage: boolean;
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

export default function ProductsPagination({
	page,
	totalPages,
	hasNextPage,
	hasPrevPage,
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
						<PaginationPrevious href={`/?page=${page - 1}`} />
					) : (
						<PaginationPrevious
                            href={`/?page=${page - 1}`}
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
								href={`/?page=${pageNumber}`}
								isActive={page === pageNumber}>
								{pageNumber}
							</PaginationLink>
						</PaginationItem>
					)
				)}

				{/* Pulsante Next */}
				<PaginationItem>
					{hasNextPage ? (
						<PaginationNext href={`/?page=${page + 1}`} />
					) : (
						<PaginationNext
                            href={`/?page=${page + 1}`}
							className="pointer-events-none text-muted-foreground"
							aria-disabled
						/>
					)}
				</PaginationItem>
			</PaginationContent>
		</Pagination>
	);
}
