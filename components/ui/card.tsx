import * as React from "react";
import { cn } from "@/lib/utils";

// CARD: Ora gestisce tutto il padding interno (p-6) e lo spazio tra le sezioni (gap-4).
const Card = React.forwardRef<
	HTMLDivElement,
	React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
	<div
		ref={ref}
		className={cn(
			"flex flex-col gap-4 rounded-xl border bg-card text-card-foreground shadow-sm",
			className
		)}
		{...props}
	/>
));
Card.displayName = "Card";

// CARD HEADER: Layout semplificato con Flexbox. Niente più padding ridondante.
const CardHeader = React.forwardRef<
	HTMLDivElement,
	React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
	<div
		ref={ref}
		className={cn("flex flex-col space-y-1.5", className)}
		{...props}
	/>
));
CardHeader.displayName = "CardHeader";

// CARD TITLE: Usa un tag <h3> per una migliore semantica HTML.
const CardTitle = React.forwardRef<
	HTMLParagraphElement,
	React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
	<h3
		ref={ref}
		className={cn(
			"text-lg font-semibold leading-none tracking-tight",
			className
		)}
		{...props}
	/>
));
CardTitle.displayName = "CardTitle";

// CARD DESCRIPTION: Usa un tag <p> per una migliore semantica.
const CardDescription = React.forwardRef<
	HTMLParagraphElement,
	React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
	<p
		ref={ref}
		className={cn("text-sm text-muted-foreground", className)}
		{...props}
	/>
));
CardDescription.displayName = "CardDescription";

// CARD CONTENT: Semplificato, non ha più bisogno di gestire il padding.
const CardContent = React.forwardRef<
	HTMLDivElement,
	React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
	<div
		ref={ref}
		className={cn("p-4 flex flex-col gap-6", className)}
		{...props}
	/>
));
CardContent.displayName = "CardContent";

// CARD FOOTER: Layout Flexbox per allineare facilmente gli elementi.
const CardFooter = React.forwardRef<
	HTMLDivElement,
	React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
	<div
		ref={ref}
		className={cn("flex items-center justify-between", className)}
		{...props}
	/>
));
CardFooter.displayName = "CardFooter";

export {
	Card,
	CardHeader,
	CardTitle,
	CardDescription,
	CardContent,
	CardFooter,
};
