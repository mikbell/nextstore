import { PrismaClient, Prisma } from "@/app/generated/prisma/client";

const prisma = new PrismaClient();

// Funzione per convertire una stringa in kebab-case
const createSlug = (name: string): string => {
	return name
		.toLowerCase()
		.replace(/ /g, "-")
		.replace(/[^\w-]+/g, "");
};

async function main() {
	// Delete all existing products and categories
	await prisma.product.deleteMany();
	await prisma.category.deleteMany(); // Create categories and store them in variables to get their IDs

	const elettronica = await prisma.category.create({
		data: { name: "Elettronica", slug: "elettronica" },
	});
	const abbigliamento = await prisma.category.create({
		data: { name: "Abbigliamento", slug: "abbigliamento" },
	});
	const casaECucina = await prisma.category.create({
		data: { name: "Casa e cucina", slug: "casa-e-cucina" },
	});
	const sportEOutdoor = await prisma.category.create({
		data: { name: "Sport e Outdoor", slug: "sport-e-outdoor" },
	}); // Define product data

	const productsData: Omit<Prisma.ProductCreateInput, "slug">[] = [
		{
			name: "Monopattino Elettrico Pro 2000",
			description:
				"Monopattino ad alta potenza con telaio in lega leggera, perfetto per la città e le lunghe distanze. Dotato di ammortizzatori per una guida confortevole.",
			price: 450,
			image: "/images/monopattino-elettrico-pro-2000.jpg",
			category: { connect: { id: elettronica.id } },
			inventory: 82,
		},
		{
			name: "Monopattino Elettrico Green 3000",
			description:
				"Monopattino piegole compatto, ideale per il trasporto e il pendolarismo quotidiano. Batteria a lunga durata e luci di sicurezza integrate.",
			price: 320,
			image: "/images/monopattino-elettrico-green-3000.jpg",
			category: { connect: { id: elettronica.id } },
			inventory: 75,
		},
		{
			name: "Skateboard Speed Rush 3",
			description:
				"Skateboard professionale con ruote ad alta scorrevolezza e cuscinetti ABEC-7. Design resistente e leggero, perfetto per trick e manovre.",
			price: 120,
			image: "/images/skateboard-speed-rush-3.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 3,
		},
		{
			name: "Skateboard Super Board",
			description:
				"Tavola da skateboard in acero canadese a 7 strati. Offre un'ottima flessibilità e resistenza, ideale per ogni tipo di rider.",
			price: 95,
			image: "/images/skateboard-super-board.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 52,
		},
		{
			name: "Snowboard Freeride Pro",
			description:
				"Snowboard versatile e reattivo, progettato per affrontare ogni tipo di terreno. Ottimo galleggiamento in neve fresca e stabilità ad alta velocità.",
			price: 350,
			image: "/images/snowboard-freeride-pro.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 97,
		},
		{
			name: "Tavola da Surf Shortboard",
			description:
				"Shortboard performante, ideale per surfisti di livello intermedio e avanzato. Shape agile e rocker pronunciato per manovre veloci sulle onde.",
			price: 420,
			image: "/images/tavola-da-surf-shortboard.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 37,
		},
		{
			name: "Berretto da Sci in Lana",
			description:
				"Berretto caldo e confortevole, perfetto per le giornate fredde in montagna o in città. Realizzato in lana di alta qualità, con design classico a coste.",
			price: 25,
			image: "/images/berretto-da-sci-in-lana.jpg",
			category: { connect: { id: abbigliamento.id } },
			inventory: 32,
		},
		{
			name: "Guanti da Neve Imbottiti",
			description:
				"Guanti impermeabili e traspiranti, con imbottitura in pile per massimizzare il calore. Palmo rinforzato per una presa sicura.",
			price: 35,
			image: "/images/guanti-da-neve-imbottiti.jpg",
			category: { connect: { id: abbigliamento.id } },
			inventory: 74,
		},
		{
			name: "Stivali da Trekking Impermeabili",
			description:
				"Stivali resistenti e impermeabili, ideali per escursioni e trekking su sentieri rocciosi. Suola antiscivolo e supporto per la caviglia.",
			price: 180,
			image: "/images/stivali-da-trekking-impermeabili.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 28,
		},
		{
			name: "Scarpe da Corsa Leggere",
			description:
				"Scarpe da corsa ultra leggere con ammortizzazione reattiva. Tomaia in mesh traspirante per una ventilazione ottimale durante la corsa.",
			price: 85,
			image: "/images/scarpe-da-corsa-leggere.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 112,
		},
		{
			name: "Zaino da Viaggio 40L",
			description:
				"Zaino capiente e funzionale, perfetto per viaggi e avventure di più giorni. Scomparto per laptop, tasche multiple e spallacci imbottiti.",
			price: 75,
			image: "/images/zaino-da-viaggio-40l.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 48,
		},
		{
			name: "Tenda da Campeggio 2 Posti",
			description:
				"Tenda leggera e facile da montare, ideale per il campeggio estivo. Struttura in fibra di vetro e telo impermeabile per proteggerti dalla pioggia.",
			price: 60,
			image: "/images/tenda-da-campeggio-2-posti.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 23,
		},
		{
			name: "Set Attrezzi Multiuso",
			description:
				"Set compatto con cacciavite, pinze, coltellino e apribottiglie. Strumento essenziale per piccole riparazioni e attività all'aria aperta.",
			price: 30,
			image: "/images/set-attrezzi-multiuso.jpg",
			category: { connect: { id: casaECucina.id } },
			inventory: 89,
		},
		{
			name: "Set Yoga Essenziale",
			description:
				"Set completo per la pratica dello yoga, include un tappetino antiscivolo, due blocchi di supporto in schiuma ad alta densità e una cinghia elastica per gli allungamenti.",
			price: 50,
			image: "/images/set-yoga-essenziale.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 60,
		},
		{
			name: "Borraccia Termica Acciaio Inox",
			description:
				"Borraccia isolata sottovuoto che mantiene le bevande calde per 12 ore e fredde per 24 ore. Realizzata in acciaio inossidabile resistente, perfetta per lo sport e la vita di tutti i giorni.",
			price: 25,
			image: "/images/borraccia-termica-acciaio-inox.jpg",
			category: { connect: { id: casaECucina.id } },
			inventory: 150,
		},
		{
			name: "Set Manubri Regolabili",
			description:
				"Manubri compatti e regolabili, ideali per l'allenamento a casa. Permettono di cambiare il peso rapidamente con un semplice meccanismo a rotazione, sostituendo più manubri in un unico set.",
			price: 220,
			image: "/images/set-manubri-regolabili.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 15,
		},
		{
			name: "Smartwatch Sportivo",
			description:
				"Orologio intelligente con GPS integrato, monitoraggio della frequenza cardiaca, e analisi del sonno. Ideale per atleti e appassionati di fitness che desiderano tenere traccia delle loro prestazioni.",
			price: 180,
			image: "/images/smartwatch-sportivo.jpg",
			category: { connect: { id: elettronica.id } },
			inventory: 45,
		},
		{
			name: "Lenzuolo Copriletto in Cotone",
			description:
				"Lenzuolo copriletto in 100% cotone, morbido e traspirante. Aggiunge un tocco di eleganza alla camera da letto ed è disponibile in diverse colorazioni.",
			price: 45,
			image: "/images/lenzuolo-copriletto-in-cotone.jpg",
			category: { connect: { id: casaECucina.id } },
			inventory: 90,
		},
		{
			name: "Set di Asciugamani in Spugna",
			description:
				"Set di asciugamani in spugna ultra assorbente, composto da un telo doccia, un asciugamano viso e uno per le mani. Morbidi, resistenti e perfetti per l'uso quotidiano.",
			price: 35,
			image: "/images/set-di-asciugamani-in-spugna.jpg",
			category: { connect: { id: casaECucina.id } },
			inventory: 200,
		},
		{
			name: "Lampada da Tavolo a LED",
			description:
				"Lampada da scrivania a LED con braccio flessibile e tre livelli di luminosità. Design moderno e minimalista, ideale per l'ufficio o lo studio.",
			price: 60,
			image: "/images/lampada-da-tavolo-a-led.jpg",
			category: { connect: { id: casaECucina.id } },
			inventory: 55,
		},
		{
			name: "Vaso Decorativo in Ceramica",
			description:
				"Elegante vaso in ceramica smaltata, perfetto per aggiungere un tocco di colore e stile a qualsiasi ambiente. Ideale per fiori freschi o artificiali.",
			price: 28,
			image: "/images/vaso-decorativo-in-ceramica.jpg",
			category: { connect: { id: casaECucina.id } },
			inventory: 70,
		},
		{
			name: "Cuffie Wireless Noise Cancelling",
			description:
				"Cuffie Bluetooth con cancellazione attiva del rumore, autonomia fino a 30 ore e ricarica rapida. Audio di alta qualità per musica e chiamate.",
			price: 150,
			image: "/images/cuffie-wireless-noise-cancelling.jpg",
			category: { connect: { id: elettronica.id } },
			inventory: 65,
		},
		{
			name: "Giacca Impermeabile da Montagna",
			description:
				"Giacca tecnica antivento e impermeabile, con cuciture termosaldate e cappuccio regolabile. Perfetta per trekking e alpinismo.",
			price: 130,
			image: "/images/giacca-impermeabile-da-montagna.jpg",
			category: { connect: { id: abbigliamento.id } },
			inventory: 40,
		},
		{
			name: "Pallone da Calcio Professionale",
			description:
				"Pallone realizzato in materiali resistenti con cuciture termosaldate per una maggiore durata e performance. Perfetto per partite su erba naturale e sintetica.",
			price: 45,
			image: "/images/pallone-da-calcio-professionale.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 120,
		},
		{
			name: "Occhiali da Sole Polarizzati",
			description:
				"Occhiali con lenti polarizzate anti-riflesso, protezione UV400 e montatura leggera in policarbonato. Ideali per sport e tempo libero.",
			price: 70,
			image: "/images/occhiali-da-sole-polarizzati.jpg",
			category: { connect: { id: abbigliamento.id } },
			inventory: 95,
		},
		{
			name: "Tappetino da Campeggio Gonfiabile",
			description:
				"Materassino ultraleggero gonfiabile, compatto e isolante, perfetto per campeggio e trekking. Include sacca di compressione.",
			price: 55,
			image: "/images/tappetino-da-campeggio-gonfiabile.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 80,
		},
		{
			name: "Frullatore Portatile USB",
			description:
				"Frullatore ricaricabile con porta USB, ideale per smoothie e bevande proteiche ovunque. Lame in acciaio inox e batteria a lunga durata.",
			price: 40,
			image: "/images/frullatore-portatile-usb.jpg",
			category: { connect: { id: casaECucina.id } },
			inventory: 110,
		},
		{
			name: "Casco da Bicicletta con Luce LED",
			description:
				"Casco regolabile con sistema di ventilazione e luce LED posteriore per maggiore sicurezza. Certificazione CE.",
			price: 65,
			image: "/images/casco-da-bicicletta-con-luce-led.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 58,
		},
		{
			name: "Caricatore Solare Portatile",
			description:
				"Power bank solare impermeabile da 20.000 mAh con due porte USB. Ideale per campeggio e viaggi outdoor.",
			price: 50,
			image: "/images/caricatore-solare-portatile.jpg",
			category: { connect: { id: elettronica.id } },
			inventory: 90,
		},
		{
			name: "Macchina per Caffè Espresso",
			description:
				"Macchina compatta per caffè espresso, con serbatoio rimovibile e funzione di spegnimento automatico. Compatibile con cialde e polvere.",
			price: 180,
			image: "/images/macchina-per-caffe-espresso.jpg",
			category: { connect: { id: casaECucina.id } },
			inventory: 32,
		},
		{
			name: "Panca Pieghevole per Allenamento",
			description:
				"Panca multifunzione regolabile per allenamenti di forza, pieghevole per un facile stoccaggio. Struttura in acciaio robusta.",
			price: 130,
			image: "/images/panca-pieghevole-per-allenamento.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 27,
		},
		{
			name: "Bici da Corsa Leggera",
			description:
				"Bicicletta da corsa con telaio in alluminio leggero e cambio a 21 velocità. Perfetta per lunghe percorrenze e allenamenti su strada.",
			price: 600,
			image: "/images/bici-da-corsa-leggere.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 25,
		},
		{
			name: "Tavola da Paddle Surf Gonfiabile",
			description:
				"Tavola da SUP gonfiabile, resistente e leggera, con pagaia regolabile e borsa per il trasporto. Adatta a principianti e intermedi.",
			price: 350,
			image: "/images/tavola-da-paddle-surf-gonfiabile.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 30,
		},
		{
			name: "Orologio da Parete Moderno",
			description:
				"Orologio elegante da parete con numeri grandi e movimento silenzioso. Design minimalista per ufficio o casa.",
			price: 45,
			image: "/images/orologio-da-parete-moderno.jpg",
			category: { connect: { id: casaECucina.id } },
			inventory: 80,
		},
		{
			name: "Cintura Fitness con Tasca Porta Smartphone",
			description:
				"Cintura regolabile per attività sportive, con tasca per smartphone e chiusura sicura. Materiale traspirante e confortevole.",
			price: 25,
			image: "/images/cintura-fitness-con-tasca-porta-smartphone.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 110,
		},
		{
			name: "Zaino Termico Porta Pranzo",
			description:
				"Zaino compatto e isolante per trasportare cibi e bevande, con scomparti separati e facile da pulire.",
			price: 40,
			image: "/images/zaino-termico-porta-pranzo.jpg",
			category: { connect: { id: casaECucina.id } },
			inventory: 65,
		},
		{
			name: "Cuscino Ortopedico da Viaggio",
			description:
				"Cuscino memory foam ergonomico, ideale per viaggi in aereo, treno o auto. Supporto cervicale ottimale e rivestimento lavabile.",
			price: 30,
			image: "/images/cuscino-ortopedico-da-viaggio.jpg",
			category: { connect: { id: casaECucina.id } },
			inventory: 95,
		},
		{
			name: "Pala da Neve in Alluminio",
			description:
				"Pala leggera e resistente, con manico ergonomico e lama in alluminio rinforzato. Perfetta per rimuovere neve e ghiaccio.",
			price: 35,
			image: "/images/pala-da-neve-in-alluminio.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 50,
		},
		{
			name: "Corda per Saltare Regolabile",
			description:
				"Corda fitness regolabile in lunghezza, con maniglie antiscivolo e cuscinetti a sfera per rotazione fluida. Ideale per allenamenti cardio.",
			price: 15,
			image: "/images/corda-per-saltare-regolabile.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 120,
		},
		{
			name: "Lampada Solare da Giardino",
			description:
				"Lampada da esterno alimentata a energia solare, con sensore di movimento e luce LED calda. Impermeabile e resistente agli agenti atmosferici.",
			price: 35,
			image: "/images/lampada-solare-da-giardino.jpg",
			category: { connect: { id: casaECucina.id } },
			inventory: 85,
		},
		{
			name: "Bilancia Digitale da Cucina",
			description:
				"Bilancia elettronica precisa fino a 1g, con funzione tara e display LCD. Ideale per cucina e pasticceria.",
			price: 20,
			image: "/images/bilancia-digitale-da-cucina.jpg",
			category: { connect: { id: casaECucina.id } },
			inventory: 140,
		},
		{
			name: "Sedia da Campeggio Pieghevole",
			description:
				"Sedia leggera e compatta, facile da trasportare e perfetta per il campeggio, la pesca o gli eventi all'aria aperta. Struttura in acciaio e tessuto resistente.",
			price: 28,
			image: "/images/sedia-da-campeggio-pieghevole.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 130,
		},
		{
			name: "Altoparlante Bluetooth Portatile",
			description:
				"Altoparlante wireless resistente all'acqua (IPX7) con bassi potenti e 12 ore di autonomia. Ideale per feste, piscina e avventure all'aria aperta.",
			price: 55,
			image: "/images/altoparlante-bluetooth-portatile.jpg",
			category: { connect: { id: elettronica.id } },
			inventory: 98,
		},
		{
			name: "Foam Roller per Massaggio Muscolare",
			description:
				"Rullo in schiuma ad alta densità per il recupero muscolare, lo stretching e il rilascio miofasciale. Leggero e resistente.",
			price: 22,
			image: "/images/foam-roller-per-massaggio-muscolare.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 78,
		},
		{
			name: "Maglietta Tecnica da Corsa",
			description:
				"Maglietta a maniche corte in tessuto tecnico traspirante che allontana il sudore. Dettagli riflettenti per una maggiore visibilità.",
			price: 30,
			image: "/images/maglietta-tecnica-da-corsa.jpg",
			category: { connect: { id: abbigliamento.id } },
			inventory: 150,
		},
		{
			name: "Lucchetto per Bicicletta a U",
			description:
				"Lucchetto a U in acciaio temprato con cavo flessibile per una sicurezza extra. Include due chiavi e un supporto per il montaggio sul telaio.",
			price: 40,
			image: "/images/lucchetto-per-bicicletta-a-u.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 60,
		},
		{
			name: "Fornello da Campeggio Portatile",
			description:
				"Fornello a gas compatto e leggero con accensione piezoelettrica. Potente e facile da usare, ideale per preparare pasti caldi durante le escursioni.",
			price: 38,
			image: "/images/fornello-da-campeggio-portatile.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 72,
		},
		{
			name: "Tastiera Meccanica da Gaming",
			description:
				"Tastiera da gaming retroilluminata RGB con switch meccanici reattivi. Layout italiano, anti-ghosting completo e design ergonomico.",
			price: 90,
			image: "/images/tastiera-meccanica-da-gaming.jpg",
			category: { connect: { id: elettronica.id } },
			inventory: 45,
		},
		{
			name: "Coperta da Picnic Impermeabile",
			description:
				"Ampia coperta da 200x200 cm con base impermeabile e strato superiore in morbido pile. Si ripiega in una comoda borsa da trasporto.",
			price: 32,
			image: "/images/coperta-da-picnic-impermeabile.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 88,
		},
		{
			name: "Asciugacapelli Professionale",
			description:
				"Asciugacapelli con motore AC da 2200W, tecnologia a ioni per ridurre l'effetto crespo e due concentratori d'aria per uno styling preciso.",
			price: 49,
			image: "/images/asciugacapelli-professionale.jpg",
			category: { connect: { id: casaECucina.id } },
			inventory: 63,
		},
		{
			name: "Set di Elastici di Resistenza",
			description:
				"Set di 5 fasce elastiche di resistenza con diversi livelli di intensità. Ideali per riabilitazione, potenziamento muscolare e yoga.",
			price: 18,
			image: "/images/set-di-elastici-di-resistenza.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 180,
		},
		{
			name: "Giacca da Neve Summit",
			description:
				"Giacca tecnica da neve con imbottitura termica e membrana impermeabile. Cappuccio compatibile con casco e gonnella antineve per la massima protezione.",
			price: 280,
			image: "/images/giacca-da-neve-summit.jpg",
			category: { connect: { id: abbigliamento.id } },
			inventory: 55,
		},
		{
			name: "Casco da Città con Visiera",
			description:
				"Casco moderno per l'uso urbano, ideale per monopattini e bici. Leggero, con visiera protettiva rimovibile e sistema di regolazione micrometrica.",
			price: 75,
			image: "/images/casco-da-citta-con-visiera.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 90,
		},
		{
			name: "Muta Estiva WaveFlex",
			description:
				"Muta da surf a maniche corte (shorty) da 2mm in neoprene ultra-flessibile. Protezione solare UPF 50+ e cerniera posteriore per una facile vestizione.",
			price: 110,
			image: "/images/muta-estiva-waveflex.jpg",
			category: { connect: { id: abbigliamento.id } },
			inventory: 68,
		},
		{
			name: "Bastoncini da Trekking in Carbonio",
			description:
				"Coppia di bastoncini da trekking telescopici in fibra di carbonio. Leggerissimi, con impugnatura ergonomica in sughero e punte intercambiabili.",
			price: 85,
			image: "/images/bastoncini-da-trekking-in-carbonio.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 40,
		},
		{
			name: "Sacco a Pelo Comfort 10",
			description:
				"Sacco a pelo a mummia per temperature miti (comfort 10°C). Imbottitura sintetica, leggero e compatto, con sacca di compressione inclusa.",
			price: 65,
			image: "/images/sacco-a-pelo-comfort-10.jpg",
			category: { connect: { id: sportEOutdoor.id } },
			inventory: 50,
		},
		{
			name: "Striscia LED Smart RGB",
			description:
				"Striscia LED adesiva da 5 metri, controllabile tramite app e assistenti vocali. Milioni di colori per creare l'atmosfera perfetta in ogni stanza.",
			price: 40,
			image: "/images/striscia-led-smart-rgb.jpg",
			category: { connect: { id: elettronica.id } },
			inventory: 115,
		},
		{
			name: "Cornice per Foto in Legno Naturale",
			description:
				"Set di 3 cornici per foto in legno di faggio. Design minimalista, adatte a foto 10x15 cm. Possono essere appese o appoggiate.",
			price: 22,
			image: "/images/cornice-per-foto-in-legno-naturale.jpg",
			category: { connect: { id: casaECucina.id } },
			inventory: 130,
		},
		{
			name: "Macinacaffè Elettrico",
			description:
				"Macinacaffè con lame in acciaio inox e diversi gradi di macinatura, dal caffè filtro all'espresso. Compatto e facile da pulire.",
			price: 55,
			image: "/images/macinacaffe-elettrico.jpg",
			category: { connect: { id: casaECucina.id } },
			inventory: 75,
		},
		{
			name: "Pantaloncini da Corsa 2-in-1",
			description:
				"Pantaloncini leggeri con tight interno a compressione per un supporto ottimale. Tasca posteriore con zip per chiavi o gel energetici.",
			price: 45,
			image: "/images/pantaloncini-da-corsa-2-in-1.jpg",
			category: { connect: { id: abbigliamento.id } },
			inventory: 95,
		},
	];

	for (const productData of productsData) {
		const slug = createSlug(productData.name);
		const product = { ...productData, slug };

		await prisma.product.create({
			data: product,
		});
	}

	console.log("Seeding completed successfully! 🚀");
}

main()
	.then(async () => {
		await prisma.$disconnect();
	})
	.catch(async (e) => {
		console.error("Seeding failed: 😢", e);
		await prisma.$disconnect();
		process.exit(1);
	});
