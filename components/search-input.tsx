"use client";
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";

const SearchInput = () => {
	const router = useRouter();
	const searchParams = useSearchParams();
	const initialQuery = searchParams.get("query") || "";
	const [query, setQuery] = useState(initialQuery);

	useEffect(() => {
		setQuery(initialQuery);
	}, [initialQuery]);

	const handleSearch = (e: React.FormEvent) => {
		e.preventDefault();
		const trimmedQuery = query.trim();
		const params = new URLSearchParams(window.location.search);
		if (trimmedQuery) {
			params.set("query", trimmedQuery);
            router.push(`/search?${params.toString()}`);
		} else {
			router.push("/search");
		}
	};

	return (
		<form onSubmit={handleSearch} className="w-full relative">
			<label className="sr-only">Cerca</label>
			<Button
				type="submit"
				className="absolute right-0 top-0 rounded-l-none h-full cursor-pointer"
				variant="ghost">
				<Search className="w-4 h-4" />
			</Button>
			<Input
				placeholder="Cerca..."
				value={query}
				onChange={(e) => setQuery(e.target.value)}
				className="w-[32rem]"
			/>
		</form>
	);
};

export default SearchInput;
