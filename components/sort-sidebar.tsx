"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { FilterIcon } from "lucide-react";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

interface SortSidebarProps {
	query?: string | undefined;
	category?: string | undefined;
	categoryName?: string | undefined;
	sort: string;
	sortDisplayNames: { [key: string]: string };
	currentPage?: number;
}

const SortSidebar = ({
	query,
	category,
	categoryName,
	sort,
	sortDisplayNames,
	currentPage = 1,
}: SortSidebarProps) => {
	const [open, setOpen] = useState(false);
	const router = useRouter();

	const handleSortChange = (value: string) => {
		setOpen(false); // Chiudi il pannello

		// Build URL preserving all current parameters
		const params = new URLSearchParams();
		params.set("sort", value);

		if (query) {
			params.set("query", query);
		}
		if (category) {
			params.set("category", category);
		}

		// Reset to page 1 when sorting changes
		if (currentPage > 1) {
			params.set("page", "1");
		}

		router.push(`/search?${params.toString()}`);
	};

	// Build dynamic title
	let title = "";
	if (query && categoryName) {
		title = `${categoryName} - "${query}"`;
	} else if (query) {
		title = `Risultati per "${query}"`;
	} else if (categoryName) {
		title = categoryName;
	} else {
		title = "Ricerca";
	}

	return (
		<div className="mb-8 flex items-center justify-between gap-4">
			<h1 className="text-xl font-bold">{title}</h1>
			<Sheet open={open} onOpenChange={setOpen}>
				<SheetTrigger asChild>
					<Button variant="outline" size="sm">
						<span className="flex items-center gap-2">
							<span>{sortDisplayNames[sort]}</span>
							<FilterIcon className="h-4 w-4" />
						</span>
					</Button>
				</SheetTrigger>
				<SheetContent side="right" className="p-4">
					<SheetHeader>
						<SheetTitle>Opzioni di ordinamento</SheetTitle>
						<SheetDescription>
							Seleziona come ordinare i prodotti.
						</SheetDescription>
					</SheetHeader>
					<RadioGroup
						value={sort}
						onValueChange={handleSortChange}
						className="py-4">
						{Object.keys(sortDisplayNames).map((key) => (
							<div key={key} className="flex items-center space-x-2">
								<RadioGroupItem value={key} id={`sort-${key}`} />
								<Label htmlFor={`sort-${key}`}>{sortDisplayNames[key]}</Label>
							</div>
						))}
					</RadioGroup>
				</SheetContent>
			</Sheet>
		</div>
	);
};

export default SortSidebar;
