import BreadcrumbsSkeleton from "@/components/breadcrumbs-skeleton";
import ProductsSkeleton from "@/components/products-skeleton";

const Loading = async () => {
	return (
		<main className="container mx-auto p-4">
			<BreadcrumbsSkeleton />
			<ProductsSkeleton />
		</main>
	);
};

export default Loading;
