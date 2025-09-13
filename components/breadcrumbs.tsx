import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Link from "next/link"; // Importa il componente Link di Next.js
import { Fragment } from "react"; // Importa Fragment per evitare div extra

interface BreadcrumbsProps {
	items: { label: string; href?: string }[];
}

const Breadcrumbs = ({ items }: BreadcrumbsProps) => {
	// Aggiungo un controllo per verificare se ci sono elementi da renderizzare
	if (!items || items.length === 0) {
		return null;
	}

	return (
		<Breadcrumb className="mb-6">
			<BreadcrumbList>
				{items.map((item, index) => (
					// L'uso di Fragment è una best practice per raggruppare gli elementi
					// senza introdurre nodi DOM non necessari.
					<Fragment key={index}>
						{index > 0 && <BreadcrumbSeparator />}
						<BreadcrumbItem>
							{/* Uso del componente <Link> di Next.js per la navigazione client-side */}
							{item.href ? (
								<BreadcrumbLink asChild>
									<Link href={item.href}>{item.label}</Link>
								</BreadcrumbLink>
							) : (
								// Utilizzo di un elemento span per l'ultimo elemento attivo,
								// con attributo aria-current per l'accessibilità
								<span aria-current="page">{item.label}</span>
							)}
						</BreadcrumbItem>
					</Fragment>
				))}
			</BreadcrumbList>
		</Breadcrumb>
	);
};

export default Breadcrumbs;
