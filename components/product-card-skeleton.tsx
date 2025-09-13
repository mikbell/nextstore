import {
	Card,
	CardHeader,
	CardFooter,
	CardContent,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const ProductCardSkeleton = () => {
	return (
		<Card className="min-h-[400px]">
			<Skeleton className="h-48 w-full rounded-t-xl" />

			<CardContent>
				<CardHeader>
					<Skeleton className="h-6 w-3/4" />
					<Skeleton className="mt-2 h-4 w-full" />
				</CardHeader>

				<CardFooter className="flex items-center justify-between">
					<Skeleton className="h-7 w-20" />
					<Skeleton className="h-10 w-36 rounded-md" />
				</CardFooter>
			</CardContent>
		</Card>
	);
};

export default ProductCardSkeleton;
