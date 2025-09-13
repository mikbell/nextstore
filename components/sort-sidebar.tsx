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

type SortSidebarProps = {
	category: { name: string };
	sort: string;
	sortDisplayNames: { [key: string]: string };
	slug: string;
};

const SortSidebar = ({
	category,
	sort,
	sortDisplayNames,
	slug,
}: SortSidebarProps) => {
	const [open, setOpen] = useState(false);
	const router = useRouter();

	const handleSortChange = (value: string) => {
		setOpen(false); // Chiudi il pannello
		router.push(`/search/${slug}?sort=${value}`);
	};

	return (
		<div className="mb-8 flex items-center justify-between gap-4">
			<h1 className="text-xl font-bold">{category.name}</h1>
			<Sheet open={open} onOpenChange={setOpen}>
				<SheetTrigger asChild>
					<Button variant="outline" className="ml-auto flex items-center gap-2">
						<span>Ordina per</span>
						<FilterIcon className="ml-2 h-4 w-4" />
					</Button>
				</SheetTrigger>
				<SheetContent>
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
