import Link from "next/link";

const NotFound = () => {
	return (
		<div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
			<h1 className="text-4xl font-bold mb-4">404 - Prodotto non trovato</h1>
			<p className="text-lg text-gray-600">
				Il prodotto che stai cercando non esiste o è stato rimosso.
			</p>
			<Link href="/" className="mt-6 px-4 py-2 hover:underline">
				Torna alla home
			</Link>
		</div>
	);
};

export default NotFound;
