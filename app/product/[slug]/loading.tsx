import { Skeleton } from "@/components/ui/skeleton";
import {
	Card,
	CardTitle,
	CardContent,
	CardHeader,
	CardFooter,
} from "@/components/ui/card";
import BreadcrumbsSkeleton from "@/components/breadcrumbs-skeleton";

const Loading = async () => {
	return (
		<div className="container mx-auto px-4 py-8">
			<BreadcrumbsSkeleton />
			<Card className="flex flex-col justify-start p-6 shadow-lg">
				<div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
					<Skeleton className="w-full h-64 md:h-80 lg:h-96 rounded-xl shadow-lg border border-muted" />

					<div className="flex flex-col justify-between">
						<CardHeader>
							<CardTitle>
								<Skeleton className="h-8 w-3/4 mb-2" />
							</CardTitle>
							<Skeleton className="h-6 w-1/4" />
						</CardHeader>

						<CardContent className="mt-4">
							<Skeleton className="h-10 w-1/2 mb-6" />
							<div className="mt-6 border-t border-b border-muted py-6">
								<Skeleton className="h-6 w-1/3 mb-4" />
								<Skeleton className="h-6 w-1/3 mb-4" />
								<Skeleton className="h-6 w-1/3 mb-4" />
							</div>
						</CardContent>

						<CardFooter className="mt-8">
							<Skeleton className="h-12 w-full" />
						</CardFooter>
					</div>
				</div>
			</Card>
		</div>
	);
};

export default Loading;
