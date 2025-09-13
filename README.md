# MyStore - E-commerce Moderno con Next.js

> Un'applicazione e-commerce full-stack costruita con Next.js 15, TypeScript, Prisma, e Tailwind CSS

[![Next.js](https://img.shields.io/badge/Next.js-15-black.svg)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue.svg)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-6-2D3748.svg)](https://www.prisma.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC.svg)](https://tailwindcss.com/)

## ✨ Caratteristiche Principali

### 🛒 **Funzionalità E-commerce**
- **Catalogo Prodotti**: Visualizzazione responsive dei prodotti con immagini ottimizzate
- **Gestione Carrello**: Sistema completo di carrello con persistenza localStorage
- **Categorie**: Navigazione per categorie con filtri avanzati
- **Ricerca**: Ricerca full-text dei prodotti
- **Responsive Design**: Ottimizzato per desktop, tablet e mobile

### 🎨 **UI/UX Moderna**
- **Design System**: Componenti riutilizzabili con Radix UI
- **Dark/Light Mode**: Supporto per temi chiari e scuri
- **Animazioni Fluide**: Transizioni e animazioni con Tailwind CSS
- **Stati di Caricamento**: Loading states per migliorare l'UX
- **Error Boundary**: Gestione errori robusta

### ⚡ **Performance Ottimizzate**
- **SSG/SSR**: Generazione statica e rendering server-side
- **Image Optimization**: Ottimizzazione automatica delle immagini
- **Tree Shaking**: Bundle ottimizzati per le performance
- **Caching**: Strategegie di cache avanzate

### 🔍 **SEO Ready**
- **Metadata Dinamici**: Meta tags ottimizzati per ogni pagina
- **Sitemap Automatico**: Generazione dinamica della sitemap
- **Robots.txt**: Configurazione per i crawler
- **Schema Markup**: Structured data per i motori di ricerca

## 🏗️ Architettura del Progetto

```
ecommerce/
├── app/                    # App Router (Next.js 13+)
│   ├── (routes)/          # Route groups
│   ├── globals.css        # Stili globali
│   ├── layout.tsx         # Layout root
│   ├── page.tsx           # Homepage
│   ├── sitemap.ts         # Sitemap dinamico
│   └── robots.ts          # Robots.txt
├── components/            # Componenti React
│   ├── ui/               # Componenti UI base
│   └── [feature]/        # Componenti specifici
├── hooks/                # Custom React hooks
├── lib/                  # Utilities e configurazioni
├── prisma/              # Database schema e migrations
├── types/               # Definizioni TypeScript
└── public/              # Asset statici
```

## 🚀 Installazione e Setup

### Prerequisiti
- **Node.js**: v18 o superiore
- **npm/yarn/pnpm**: Package manager
- **Database**: MySQL/PostgreSQL

### 1. Clona il Repository
```bash
git clone <repository-url>
cd nextjs-ecommerce
```

### 2. Installa le Dipendenze
```bash
npm install
# oppure
yarn install
# oppure
pnpm install
```

### 3. Configura l'Ambiente
Crea un file `.env` nella root del progetto:

```env
# Database
DATABASE_URL="mysql://username:password@localhost:3306/ecommerce"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 4. Setup Database
```bash
# Genera il client Prisma
npm run prisma:generate

# Applica le migrations
npm run migrate

# Popola il database con dati di esempio
npm run seed
```

### 5. Avvia l'Applicazione
```bash
npm run dev
```

Apri [http://localhost:3000](http://localhost:3000) nel tuo browser.

## 📜 Script Disponibili

| Script | Descrizione |
|--------|-------------|
| `npm run dev` | Avvia il server di sviluppo |
| `npm run build` | Build per la produzione |
| `npm run start` | Avvia il server di produzione |
| `npm run lint` | Linting del codice |
| `npm run migrate` | Applica le migrations del database |
| `npm run seed` | Popola il database con dati di esempio |

## 🛠️ Tecnologie Utilizzate

### Core
- **[Next.js 15](https://nextjs.org/)**: Framework React con App Router
- **[TypeScript](https://www.typescriptlang.org/)**: Type safety e developer experience
- **[React 19](https://reactjs.org/)**: Libreria UI

### Database & Backend
- **[Prisma](https://www.prisma.io/)**: ORM type-safe
- **[MySQL](https://www.mysql.com/)**: Database relazionale

### UI & Styling
- **[Tailwind CSS](https://tailwindcss.com/)**: Framework CSS utility-first
- **[Radix UI](https://www.radix-ui.com/)**: Componenti accessible
- **[Lucide React](https://lucide.dev/)**: Icone moderne
- **[next-themes](https://github.com/pacocoursey/next-themes)**: Supporto temi

### State Management & Forms
- **React Context**: State management globale
- **[React Hook Form](https://react-hook-form.com/)**: Gestione form
- **[Zod](https://zod.dev/)**: Validazione schema

### Development
- **[ESLint](https://eslint.org/)**: Linting del codice
- **[Prettier](https://prettier.io/)**: Formattazione del codice

## 🔧 Configurazione Avanzata

### Variabili d'Ambiente

```env
# Database
DATABASE_URL="mysql://username:password@localhost:3306/ecommerce"

# App Configuration
NEXT_PUBLIC_APP_URL="https://yourdomain.com"
NEXT_PUBLIC_APP_NAME="MyStore"

# Image Optimization
NEXT_PUBLIC_IMAGE_DOMAINS="images.unsplash.com,res.cloudinary.com"

# Analytics (opzionale)
NEXT_PUBLIC_GA_ID="GA_MEASUREMENT_ID"
```

### Personalizzazione Temi

Modifica `app/globals.css` per personalizzare i colori e i temi:

```css
:root {
  --primary: 220 90% 56%;
  --primary-foreground: 220 100% 98%;
  /* ... altri colori */
}
```

## 📁 Struttura Database

### Modelli Principali

```prisma
model Product {
  id          String    @id @default(cuid())
  name        String
  description String
  price       Float
  image       String
  slug        String    @unique
  inventory   Int       @default(0)
  category    Category? @relation(fields: [categoryId], references: [id])
  categoryId  String?
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
}

model Category {
  id        String    @id @default(cuid())
  name      String
  slug      String    @unique
  products  Product[]
  createdAt DateTime  @default(now())
  updatedAt DateTime  @updatedAt
}
```

## 🚀 Deployment

### Vercel (Raccomandato)

1. Collega il repository a Vercel
2. Configura le variabili d'ambiente
3. Deploy automatico ad ogni push

### Docker

```dockerfile
# Dockerfile disponibile per deployment containerizzato
FROM node:18-alpine
# ... configurazione Docker
```

## 🤝 Contribuire

1. Fork del progetto
2. Crea un feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit delle modifiche (`git commit -m 'Add some AmazingFeature'`)
4. Push al branch (`git push origin feature/AmazingFeature`)
5. Apri una Pull Request

## 📋 Roadmap

- [ ] **Sistema di Autenticazione**: NextAuth.js integration
- [ ] **Pagamenti**: Stripe/PayPal integration
- [ ] **Admin Dashboard**: Pannello di amministrazione
- [ ] **Multi-language**: Supporto i18n
- [ ] **PWA**: Progressive Web App capabilities
- [ ] **Analytics**: Google Analytics integration
- [ ] **Testing**: Unit e integration tests
- [ ] **API Routes**: Endpoint RESTful

## 📄 Licenza

Questo progetto è rilasciato sotto la licenza MIT. Vedi il file `LICENSE` per i dettagli.

## 🙏 Acknowledgments

- [Next.js Team](https://nextjs.org/)
- [Vercel](https://vercel.com/)
- [Tailwind Labs](https://tailwindlabs.com/)
- [Radix UI](https://www.radix-ui.com/)

---

**Sviluppato con ❤️ usando Next.js e TypeScript**
