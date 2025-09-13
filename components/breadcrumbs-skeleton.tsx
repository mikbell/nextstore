import { Skeleton } from "./ui/skeleton";


const BreadcrumbsSkeleton = () => {
	return (
		<div className="mb-6 flex items-center gap-2">
            <Skeleton className="w-6 h-6" />
            <Skeleton className="w-16 h-6" />
            <Skeleton className="w-24 h-6" />
        </div>
	);
};

export default BreadcrumbsSkeleton;
